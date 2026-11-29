import {app} from './state.js';

/* Studio-grade 100% offline Web Audio engine:
   - Physically modeled Tibetan singing-bowl modal partials + felt mallet attack
   - Warm marimba/kalimba organic micro-cues routed through stereo hall reverb
   - Gentle filtered noise breath swells synchronized to inhale/exhale pacing
   - Decorrelated stereo rain & micro-droplet ambient bed
   - Breath-to-vocal-formant Soft Start demo synthesizer
   - Real Delayed Auditory Feedback (DAF) Echo aid with headphone safety warning
   - Optional drop-in .mp3 override slots via assets/audio/manifest.json */

let ac = null, master = null, warmth = null, dryBus = null, wetSend = null, analyser = null;
let manifestLoaded = false, customMap = {}, customBufs = {};
let ambNode = null, ambGain = null, ambLfo = null, ambRunning = false, ambStopId = 0;
let echoStream = null, echoSrc = null, echoDelay = null, echoFilt = null, echoGain = null, echoRunning = false;
let irBuf = null, noiseBuf = null, rainBuf = null;
let cuesPlayed = 0, lastCue = '', recentPeakLinear = 0, recentPeakTs = 0;

const clampNum = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function createNoiseBuffer(ctx, secs) {
  const sr = ctx.sampleRate || 44100;
  const len = Math.max(1024, Math.floor(sr * (secs || 2)));
  const buf = ctx.createBuffer(1, len, sr);
  const out = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1;
    last = (last + 0.08 * w) / 1.08;
    out[i] = w * 0.6 + last * 0.8;
  }
  return buf;
}

function getNoiseBuffer(ctx) {
  if (noiseBuf && noiseBuf.sampleRate === ctx.sampleRate) return noiseBuf;
  noiseBuf = createNoiseBuffer(ctx, 2.5);
  return noiseBuf;
}

/* 2.4-second warm exponentially decaying stereo hall impulse response */
function getRoomImpulse(ctx) {
  if (irBuf && irBuf.sampleRate === ctx.sampleRate) return irBuf;
  const sr = ctx.sampleRate || 44100;
  const len = Math.max(2048, Math.floor(sr * 2.4));
  const buf = ctx.createBuffer(2, len, sr);
  for (let ch = 0; ch < 2; ch++) {
    const out = buf.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const t = i / len;
      const env = Math.pow(1 - t, 2.6) * (1 - Math.exp(-i / (sr * 0.018)));
      const raw = (Math.random() * 2 - 1) * env;
      lp = lp * 0.62 + raw * 0.38;
      out[i] = lp * 0.72;
    }
  }
  irBuf = buf;
  return buf;
}

function makePan(ctx, pan) {
  if (!pan || !ctx.createStereoPanner) return null;
  try {
    const p = ctx.createStereoPanner();
    p.pan.value = clampNum(pan, -1, 1);
    return p;
  } catch (e) { return null; }
}

function connectPanned(ctx, node, pan) {
  const p = makePan(ctx, pan);
  if (p) {
    node.connect(p);
    p.connect(dryBus);
    if (wetSend) p.connect(wetSend);
  } else {
    node.connect(dryBus);
    if (wetSend) node.connect(wetSend);
  }
}

function ensureContext() {
  if (!ac) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    ac = new Ctx();

    warmth = ac.createBiquadFilter();
    warmth.type = 'lowpass';
    warmth.frequency.value = 2500;
    warmth.Q.value = 0.55;

    let stage = warmth;
    if (ac.createBiquadFilter) {
      const lowShelf = ac.createBiquadFilter();
      lowShelf.type = 'lowshelf';
      lowShelf.frequency.value = 180;
      lowShelf.gain.value = 2.0;

      const highShelf = ac.createBiquadFilter();
      highShelf.type = 'highshelf';
      highShelf.frequency.value = 4200;
      highShelf.gain.value = -2.5;

      stage.connect(lowShelf);
      lowShelf.connect(highShelf);
      stage = highShelf;
    }

    if (ac.createDynamicsCompressor) {
      try {
        const comp = ac.createDynamicsCompressor();
        comp.threshold.value = -12;
        comp.knee.value = 18;
        comp.ratio.value = 3;
        comp.attack.value = 0.008;
        comp.release.value = 0.22;
        stage.connect(comp);
        stage = comp;
      } catch (e) { /* optional */ }
    }

    master = ac.createGain();
    master.gain.value = 0.92;
    stage.connect(master);

    if (ac.createAnalyser) {
      try {
        analyser = ac.createAnalyser();
        analyser.fftSize = 256;
        master.connect(analyser);
        analyser.connect(ac.destination);
      } catch (e) {
        analyser = null;
        master.connect(ac.destination);
      }
    } else {
      master.connect(ac.destination);
    }

    dryBus = ac.createGain();
    dryBus.gain.value = 0.88;
    dryBus.connect(warmth);

    if (ac.createConvolver) {
      try {
        const conv = ac.createConvolver();
        conv.buffer = getRoomImpulse(ac);
        wetSend = ac.createGain();
        wetSend.gain.value = 0.30;
        wetSend.connect(conv);
        conv.connect(warmth);
      } catch (e) { wetSend = dryBus; }
    } else {
      wetSend = null;
    }
  }
  return ac;
}

function withCtx(fn) {
  try {
    const ctx = ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
      const p = ctx.resume();
      if (p && typeof p.then === 'function') {
        p.then(() => { try { fn(ctx); } catch (e) { /* ignore */ } }).catch(() => {});
        return;
      }
    }
    fn(ctx);
  } catch (e) { /* audio is optional */ }
}

function loadCustomManifest() {
  if (manifestLoaded || typeof fetch !== 'function') return;
  manifestLoaded = true;
  fetch('assets/audio/manifest.json')
    .then(r => r.ok ? r.json() : {})
    .then(m => {
      if (!m || typeof m !== 'object') return;
      customMap = m;
      Object.keys(m).forEach(k => {
        const file = m[k];
        if (!file || typeof file !== 'string') return;
        fetch('assets/audio/' + file)
          .then(r => r.ok ? r.arrayBuffer() : null)
          .then(ab => ab && ac && ac.decodeAudioData ? ac.decodeAudioData(ab) : null)
          .then(buf => { if (buf) customBufs[k] = buf; })
          .catch(() => {});
      });
    })
    .catch(() => {});
}

export function unlockAudio() {
  try {
    const ctx = ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
      try { ctx.resume().catch(() => {}); } catch (e) { /* ignore */ }
    }
    /* iOS Safari silent buffer kick to guarantee hardware unlock inside user gesture */
    if (ctx.createBuffer && ctx.createBufferSource) {
      const b = ctx.createBuffer(1, 1, ctx.sampleRate || 44100);
      const s = ctx.createBufferSource();
      s.buffer = b;
      s.connect(ctx.destination);
      s.start(0);
    }
    loadCustomManifest();
  } catch (e) { /* ignore */ }
}

export function primeAudio() {
  if (!app.S.sound) return;
  try {
    const ctx = ensureContext();
    if (ctx && ctx.state === 'suspended' && typeof ctx.resume === 'function') {
      try { ctx.resume().catch(() => {}); } catch (e) { /* ignore */ }
    }
    loadCustomManifest();
  } catch (e) { ac = null; }
}

/* Physically modeled Tibetan singing bowl: bronze modal partials + acoustic beating twin + soft felt strike */
function bowlNote(ctx, freq, startT, dur, peak, pan) {
  if (!dryBus) return;
  const partials = [
    {ratio: 1.0, gain: 0.90, dec: dur},
    {ratio: 1.0 + 1.1 / Math.max(freq, 80), gain: 0.35, dec: dur * 0.95},
    {ratio: 2.756, gain: 0.24, dec: dur * 0.56},
    {ratio: 5.404, gain: 0.08, dec: dur * 0.32}
  ];
  partials.forEach(p => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(freq * p.ratio, startT);
    const amp = Math.max(0.0003, peak * p.gain);
    g.gain.setValueAtTime(0.0001, startT);
    g.gain.linearRampToValueAtTime(amp, startT + 0.032);
    g.gain.exponentialRampToValueAtTime(0.0001, startT + p.dec);
    o.connect(g);
    connectPanned(ctx, g, pan || 0);
    o.start(startT);
    o.stop(startT + p.dec + 0.05);
  });

  /* Subtle 18ms soft felt mallet strike transient */
  if (ctx.createBufferSource && ctx.createBiquadFilter) {
    try {
      const n = ctx.createBufferSource();
      n.buffer = getNoiseBuffer(ctx);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(Math.min(1800, freq * 2.5), startT);
      bp.Q.value = 1.8;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.0001, startT);
      ng.gain.linearRampToValueAtTime(peak * 0.28, startT + 0.006);
      ng.gain.exponentialRampToValueAtTime(0.0001, startT + 0.035);
      n.connect(bp); bp.connect(ng);
      connectPanned(ctx, ng, pan || 0);
      n.start(startT); n.stop(startT + 0.045);
    } catch (e) { /* optional */ }
  }
}

/* Warm marimba/kalimba organic micro-feedback tone (blends seamlessly with singing bowls) */
function woodNote(ctx, freq, startT, dur, peak, pan) {
  if (!dryBus) return;
  [{ratio: 1, gain: 1.0, dec: dur}, {ratio: 3.98, gain: 0.14, dec: dur * 0.35}].forEach(p => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(freq * p.ratio, startT);
    g.gain.setValueAtTime(0.0001, startT);
    g.gain.linearRampToValueAtTime(Math.max(0.0002, peak * p.gain), startT + 0.011);
    g.gain.exponentialRampToValueAtTime(0.0001, startT + p.dec);
    o.connect(g);
    connectPanned(ctx, g, pan || 0);
    o.start(startT);
    o.stop(startT + p.dec + 0.04);
  });
}

function playBuffer(buf, gainVal, loop) {
  if (!ac || !master || !buf) return null;
  const src = ac.createBufferSource();
  const g = ac.createGain();
  src.buffer = buf;
  src.loop = !!loop;
  g.gain.setValueAtTime(gainVal, ac.currentTime);
  src.connect(g);
  g.connect(master);
  src.start();
  return {src, gain: g};
}

export function cue(kind) {
  if (!app.S.sound) return;
  cuesPlayed++;
  lastCue = String(kind || 'go');
  withCtx(ctx => {
    if (customBufs[kind]) {
      playBuffer(customBufs[kind], kind === 'hold' ? 0.45 : 0.72, false);
      return;
    }
    const t = ctx.currentTime + 0.01;
    if (kind === 'in') {
      bowlNote(ctx, 146.83, t, 1.8, 0.042, 0.0);
      bowlNote(ctx, 293.66, t, 1.5, 0.24, -0.14);
      bowlNote(ctx, 440.0, t + 0.14, 1.4, 0.13, 0.14);
    } else if (kind === 'in2') {
      bowlNote(ctx, 440.0, t, 1.1, 0.19, 0.16);
      bowlNote(ctx, 659.25, t + 0.08, 0.95, 0.09, -0.12);
    } else if (kind === 'hold') {
      bowlNote(ctx, 659.25, t, 1.05, 0.11, 0.0);
    } else if (kind === 'out') {
      bowlNote(ctx, 146.83, t, 2.3, 0.042, 0.0);
      bowlNote(ctx, 220.0, t, 2.2, 0.28, 0.0);
      bowlNote(ctx, 329.63, t + 0.08, 1.7, 0.11, 0.18);
    } else if (kind === 'go') {
      bowlNote(ctx, 392.0, t, 1.25, 0.22, -0.1);
      bowlNote(ctx, 587.33, t + 0.09, 1.1, 0.10, 0.12);
    } else if (kind === 'end') {
      bowlNote(ctx, 261.63, t, 2.4, 0.22, -0.2);
      bowlNote(ctx, 329.63, t + 0.14, 2.3, 0.18, 0.0);
      bowlNote(ctx, 392.0, t + 0.28, 2.5, 0.16, 0.22);
    } else if (kind === 'success') {
      bowlNote(ctx, 293.66, t, 1.3, 0.18, -0.12);
      bowlNote(ctx, 440.0, t + 0.11, 1.5, 0.17, 0.12);
    } else if (kind === 'milestone') {
      bowlNote(ctx, 261.63, t, 2.2, 0.18, -0.22);
      bowlNote(ctx, 329.63, t + 0.12, 2.2, 0.16, -0.06);
      bowlNote(ctx, 392.0, t + 0.24, 2.2, 0.15, 0.08);
      bowlNote(ctx, 493.88, t + 0.36, 2.4, 0.14, 0.22);
    } else if (kind === 'tap') {
      woodNote(ctx, 440.0, t, 0.085, 0.10, 0.0);
    } else if (kind === 'nav') {
      woodNote(ctx, 293.66, t, 0.075, 0.08, 0.0);
    } else if (kind === 'tick') {
      woodNote(ctx, 587.33, t, 0.11, 0.11, 0.08);
    } else if (kind === 'soft') {
      woodNote(ctx, 196.0, t, 0.14, 0.11, -0.08);
    } else if (kind === 'recStart') {
      woodNote(ctx, 392.0, t, 0.12, 0.13, -0.1);
      woodNote(ctx, 493.88, t + 0.08, 0.16, 0.14, 0.1);
    } else if (kind === 'recStop') {
      woodNote(ctx, 493.88, t, 0.12, 0.13, 0.1);
      woodNote(ctx, 392.0, t + 0.08, 0.18, 0.14, -0.1);
    } else {
      bowlNote(ctx, 392.0, t, 1.1, 0.18, 0);
    }
  });
}

/* Soft filtered air swell synchronized with breathing inhale/exhale pacing */
export function breathSwell(kind, sec) {
  if (!app.S.sound || (kind !== 'in' && kind !== 'in2' && kind !== 'out')) return;
  const dur = clampNum(Number(sec) || 3, 0.8, 12);
  withCtx(ctx => {
    if (!ctx.createBufferSource || !ctx.createBiquadFilter || !dryBus) return;
    const t = ctx.currentTime + 0.02;
    const src = ctx.createBufferSource();
    src.buffer = getNoiseBuffer(ctx);
    src.loop = true;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 1.4;
    if (kind === 'in' || kind === 'in2') {
      bp.frequency.setValueAtTime(300, t);
      bp.frequency.linearRampToValueAtTime(640, t + dur * 0.85);
    } else {
      bp.frequency.setValueAtTime(520, t);
      bp.frequency.linearRampToValueAtTime(220, t + dur * 0.9);
    }

    const g = ctx.createGain();
    const peak = kind === 'in2' ? 0.045 : 0.06;
    const att = Math.min(0.55, dur * 0.28);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + att);
    g.gain.setValueAtTime(peak, t + Math.max(att, dur - 0.35));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    src.connect(bp); bp.connect(g);
    g.connect(dryBus);
    if (wetSend) g.connect(wetSend);
    src.start(t);
    src.stop(t + dur + 0.05);
  });
}

/* Generates an 8-second seamless decorrelated stereo rain + micro-droplet buffer */
function getRainBuffer(ctx) {
  if (rainBuf && rainBuf.sampleRate === ctx.sampleRate) return rainBuf;
  const sr = ctx.sampleRate || 44100;
  const len = Math.floor(sr * 8);
  const buf = ctx.createBuffer(2, len, sr);
  for (let ch = 0; ch < 2; ch++) {
    const out = buf.getChannelData(ch);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + w * 0.0555179;
      b1 = 0.99332 * b1 + w * 0.0750759;
      b2 = 0.96900 * b2 + w * 0.1538520;
      b3 = 0.86650 * b3 + w * 0.3104856;
      b4 = 0.55000 * b4 + w * 0.5329522;
      b5 = -0.7616 * b5 - w * 0.0168980;
      out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.21;
      b6 = w * 0.115926;
    }
    /* Sprinkle organic raindrop patters across the buffer */
    const dropCount = 140;
    for (let d = 0; d < dropCount; d++) {
      const pos = Math.floor(Math.random() * (len - 900));
      const f = 900 + Math.random() * 1400;
      const amp = 0.04 + Math.random() * 0.06;
      for (let j = 0; j < 700; j++) {
        out[pos + j] += Math.sin((j / sr) * Math.PI * 2 * f) * amp * Math.exp(-j / 140);
      }
    }
    const fade = Math.min(4800, Math.floor(len * 0.05));
    for (let i = 0; i < fade; i++) {
      const a = i / fade;
      out[i] = out[i] * a + out[len - fade + i] * (1 - a);
    }
  }
  rainBuf = buf;
  return buf;
}

export function startAmbient() {
  if (!app.S.sound || !app.S.ambient || ambRunning) return;
  ambRunning = true;
  clearTimeout(ambStopId);
  withCtx(ctx => {
    if (!ambRunning || !master) return;
    const t = ctx.currentTime;

    if (customBufs.ambient) {
      const src = ctx.createBufferSource();
      const g = ctx.createGain();
      src.buffer = customBufs.ambient;
      src.loop = true;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.32, t + 1.0);
      src.connect(g); g.connect(master);
      src.start(t);
      ambNode = src; ambGain = g;
      return;
    }

    const src = ctx.createBufferSource();
    src.buffer = getRainBuffer(ctx);
    src.loop = true;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(120, t);

    const filt = ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.setValueAtTime(950, t);
    filt.Q.value = 0.6;

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.08;
    lfoGain.gain.value = 280;
    lfo.connect(lfoGain);
    lfoGain.connect(filt.frequency);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.28, t + 1.1);

    src.connect(hp);
    hp.connect(filt);
    filt.connect(g);
    g.connect(master);

    src.start(t);
    lfo.start(t);
    ambNode = src; ambGain = g; ambLfo = lfo;
  });
}

export function stopAmbient() {
  if (!ambRunning && !ambNode) return;
  ambRunning = false;
  clearTimeout(ambStopId);
  const node = ambNode, g = ambGain, lfo = ambLfo;
  ambNode = null; ambGain = null; ambLfo = null;
  try {
    if (ac && g) {
      const t = ac.currentTime;
      g.gain.cancelScheduledValues(t);
      g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
      ambStopId = setTimeout(() => {
        try { if (node) node.stop(); } catch (e) {}
        try { if (lfo) lfo.stop(); } catch (e) {}
      }, 500);
    } else {
      if (node) node.stop();
      if (lfo) lfo.stop();
    }
  } catch (e) { /* ignore */ }
}

/* Organic breath-to-vocal-formant hum demo (air intake crossfading smoothly into warm vocal hum) */
export function playSoftStartDemo(seconds) {
  const dur = clampNum(Number(seconds) || 10, 2, 15);
  if (!app.S.sound) return {stop() {}};
  cuesPlayed++; lastCue = 'demo';
  const stops = [];
  withCtx(ctx => {
    if (!dryBus) return;
    const phrases = dur >= 8 ? [0, 4.4] : [0];
    phrases.forEach(offset => {
      const t = ctx.currentTime + 0.04 + offset;
      const len = Math.min(3.8, dur - offset);
      if (len <= 0.5) return;

      /* 1. Soft airflow onset before voicing (0 -> 0.55s) */
      if (ctx.createBufferSource && ctx.createBiquadFilter) {
        try {
          const air = ctx.createBufferSource();
          air.buffer = getNoiseBuffer(ctx);
          const abp = ctx.createBiquadFilter();
          abp.type = 'bandpass';
          abp.frequency.setValueAtTime(700, t);
          abp.Q.value = 1.6;
          const ag = ctx.createGain();
          ag.gain.setValueAtTime(0.0001, t);
          ag.gain.linearRampToValueAtTime(0.08, t + 0.22);
          ag.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);
          air.connect(abp); abp.connect(ag);
          ag.connect(dryBus);
          if (wetSend) ag.connect(wetSend);
          air.start(t); air.stop(t + 0.72);
          stops.push(air);
        } catch (e) { /* optional */ }
      }

      /* 2. Warm vocal-like sawtooth sculpted through 2 parallel formants (F1=480Hz, F2=1050Hz) */
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(185, t);
      osc.frequency.linearRampToValueAtTime(220, t + 1.1);

      const vib = ctx.createOscillator();
      const vibG = ctx.createGain();
      vib.frequency.value = 5.0;
      vibG.gain.value = 2.2;
      vib.connect(vibG); vibG.connect(osc.frequency);

      const vGain = ctx.createGain();
      vGain.gain.setValueAtTime(0.0001, t);
      vGain.gain.linearRampToValueAtTime(0.24, t + 0.62);
      vGain.gain.setValueAtTime(0.24, t + Math.max(0.7, len - 0.6));
      vGain.gain.exponentialRampToValueAtTime(0.0001, t + len);

      if (ctx.createBiquadFilter) {
        const f1 = ctx.createBiquadFilter();
        f1.type = 'bandpass'; f1.frequency.value = 480; f1.Q.value = 3.2;
        const f2 = ctx.createBiquadFilter();
        f2.type = 'bandpass'; f2.frequency.value = 1050; f2.Q.value = 4.0;
        const g1 = ctx.createGain(); g1.gain.value = 0.85;
        const g2 = ctx.createGain(); g2.gain.value = 0.35;
        osc.connect(f1); f1.connect(g1); g1.connect(vGain);
        osc.connect(f2); f2.connect(g2); g2.connect(vGain);
      } else {
        osc.connect(vGain);
      }

      vGain.connect(dryBus);
      if (wetSend) vGain.connect(wetSend);
      osc.start(t); osc.stop(t + len + 0.05);
      vib.start(t); vib.stop(t + len + 0.05);
      stops.push(osc, vib);
    });
  });
  return {stop() { stops.forEach(n => { try { n.stop(); } catch (e) {} }); }};
}

/* Real Delayed Auditory Feedback (DAF) Voice Echo Aid */
export async function startEchoAid(ms, pitchSteps) {
  stopEchoAid();
  if (typeof navigator === 'undefined' || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    return {ok:false, reason:'unsupported'};
  }
  const ctx = ensureContext();
  if (!ctx || !ctx.createDelay) return {ok:false, reason:'unsupported'};
  if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
    try { await ctx.resume(); } catch (e) { /* ignore */ }
  }
  try {
    echoStream = await navigator.mediaDevices.getUserMedia({
      audio: {echoCancellation:false, noiseSuppression:false, autoGainControl:false}
    });
  } catch (e) {
    return {ok:false, reason:'denied'};
  }
  try {
    echoSrc = ctx.createMediaStreamSource(echoStream);
    echoDelay = ctx.createDelay(0.5);
    echoDelay.delayTime.setValueAtTime(clampNum(Number(ms) || 65, 40, 200) / 1000, ctx.currentTime);
    echoFilt = ctx.createBiquadFilter();
    echoFilt.type = 'lowpass';
    const baseCut = 3200 + clampNum(Number(pitchSteps) || 0, -6, 6) * 220;
    echoFilt.frequency.setValueAtTime(baseCut, ctx.currentTime);
    echoGain = ctx.createGain();
    echoGain.gain.setValueAtTime(0.85, ctx.currentTime);
    echoSrc.connect(echoDelay);
    echoDelay.connect(echoFilt);
    echoFilt.connect(echoGain);
    echoGain.connect(ctx.destination);
    echoRunning = true;
    return {ok:true};
  } catch (e) {
    stopEchoAid();
    return {ok:false, reason:'unsupported'};
  }
}

export function updateEchoAid(ms, pitchSteps) {
  if (!echoRunning || !ac || !echoDelay) return;
  try {
    const sec = clampNum(Number(ms) || 65, 40, 200) / 1000;
    if (echoDelay.delayTime.setTargetAtTime) {
      echoDelay.delayTime.setTargetAtTime(sec, ac.currentTime, 0.03);
    } else {
      echoDelay.delayTime.value = sec;
    }
    if (echoFilt && pitchSteps != null) {
      const cut = 3200 + clampNum(Number(pitchSteps) || 0, -6, 6) * 220;
      echoFilt.frequency.setValueAtTime(cut, ac.currentTime);
    }
  } catch (e) { /* ignore */ }
}

export function stopEchoAid() {
  echoRunning = false;
  try { if (echoSrc) echoSrc.disconnect(); } catch (e) {}
  try { if (echoDelay) echoDelay.disconnect(); } catch (e) {}
  try { if (echoFilt) echoFilt.disconnect(); } catch (e) {}
  try { if (echoGain) echoGain.disconnect(); } catch (e) {}
  if (echoStream && echoStream.getTracks) {
    echoStream.getTracks().forEach(t => { try { t.stop(); } catch (e) {} });
  }
  echoStream = null; echoSrc = null; echoDelay = null; echoFilt = null; echoGain = null;
}

export function playTestSound() {
  unlockAudio();
  cue('in');
  setTimeout(() => { if (app.S.sound) cue('out'); }, 650);
}

export function getAudioDebug() {
  let rms = 0, peak = 0;
  if (analyser && analyser.getFloatTimeDomainData) {
    try {
      const buf = new Float32Array(analyser.fftSize || 256);
      analyser.getFloatTimeDomainData(buf);
      let s = 0;
      for (let i = 0; i < buf.length; i++) {
        const v = Math.abs(buf[i]);
        if (v > peak) peak = v;
        s += buf[i] * buf[i];
      }
      rms = Math.sqrt(s / buf.length);
      const now = Date.now();
      if (peak > recentPeakLinear || now - recentPeakTs > 3500) {
        recentPeakLinear = peak;
        recentPeakTs = now;
      }
    } catch (e) { /* ignore */ }
  }
  const toDb = x => x > 1e-5 ? +(20 * Math.log10(x)).toFixed(1) : -100;
  return {
    state: ac ? ac.state : 'uninitialized',
    rmsDb: toDb(rms),
    peakDb: toDb(peak),
    recentPeakDb: toDb(recentPeakLinear),
    cuesPlayed,
    lastCue,
    ambientRunning: ambRunning,
    echoRunning
  };
}
