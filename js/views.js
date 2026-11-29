import {$, $$, esc, dstr, dayNum, numStr, weekStartNum} from './util.js';
import {RANKS, rankOf, levelOf, STAT_KEYS, STAT_N, TYPE_N, WPM, STALL, ANCHORS, PATTERNS, BREATH_GOALS, BREATH_ALL, MISSIONS, TITLES, CONTEXTS, MOD_DRILLS, paceLabel} from './content.js';
import {app, updateSync} from './state.js';
import {practicedThisWeek, rollDay, questProgress, generalizationPlan} from './rules.js';
import {toast, bar, emblem, ICON, sheetOpen} from './ui.js';
import {missionStats, recommendedMission} from './drills.js';
import {customDesc} from './breath.js';
import {storageStats, fmtBytes, getClip, playerHtml, wirePlayer, measuresHtml} from './recorder.js';

const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const titleBar = (t, extra) => '<header class="lt"><h1 tabindex="-1">' + esc(t) + '</h1>' + (extra || '') + '</header>';
const gh = (t, id) => '<h2 class="gh"' + (id ? ' id="' + id + '"' : '') + '>' + esc(t) + '</h2>';
const rowBtn = (act, v, name, desc, label) => '<button type="button" class="li" data-act="' + act + '"' + (v ? ' data-v="' + esc(v) + '"' : '') + ' aria-label="' + esc(label || 'Open ' + name) + '"><span class="grow"><span class="tt">' + esc(name) + '</span>' + (desc ? '<span class="ds">' + esc(desc) + '</span>' : '') + '</span>' + ICON.chev + '</button>';

/* ---------- Home ---------- */
export function weekHtml() {
  const w = weekStartNum(dayNum(dstr())), today = dayNum(dstr()), L = ['M', 'T', 'W', 'T', 'F', 'S', 'S'], F = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const chk = '<svg class="wd-ic" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5 6.5 11.5 12.5 4.5"/></svg>';
  const half = '<svg class="wd-ic" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3a5 5 0 0 1 0 10z" fill="currentColor" stroke="none"/></svg>';
  const dot = '<svg class="wd-ic" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="2.2" fill="currentColor" stroke="none"/></svg>';
  let h = '';
  for (let i = 0; i < 7; i++) {
    const d = numStr(w + i), rec = app.S.days[d], n = rec ? Math.min(2, rec.n) : 0, isToday = w + i === today;
    const icon = n === 2 ? chk : n === 1 ? half : dot;
    h += '<li class="wd' + (n ? ' n' + n : '') + (isToday ? ' today' : '') + '"><span class="trk" aria-hidden="true"><i></i>' + icon + '</span><span class="dl" aria-hidden="true">' + L[i] + '</span><span class="sr">' + F[i] + (isToday ? ', today' : '') + ': ' + (n === 2 ? 'both items done' : n === 1 ? 'one item done' : 'no practice') + '</span></li>';
  }
  return '<ul class="week" aria-label="This week">' + h + '</ul>';
}
export function isReminderDue(now) {
  const r = app.S.reminder;
  if (!r || !r.on) return false;
  if (questProgress().done >= 2) return false;
  const d = now || new Date();
  const monIdx = (d.getDay() + 6) % 7; // 0=Mon..6=Sun
  if ((r.days || []).indexOf(monIdx) < 0) return false;
  const minsNow = d.getHours() * 60 + d.getMinutes();
  return minsNow >= (r.hour * 60 + r.min);
}
const ART_SRC = {
  hero:'assets/art-home-daily.webp',
  calm:'assets/art-calm-sigh.webp',
  speak:'assets/art-speak-warm.webp',
  focus:'assets/art-focus-box.webp',
  wind:'assets/art-wind-down.webp',
  studio:'assets/art-speak-studio.webp'
};
let _uid = 0;
export function resolveSkyMood(now) {
  const m = app.S.skyMood;
  if (m === 'dawn' || m === 'day' || m === 'sunset') return m;
  const h = (now || new Date()).getHours();
  if (h >= 5 && h <= 9) return 'dawn';
  if (h >= 17 && h <= 21) return 'sunset';
  return 'day';
}
const FX_BUILD = {
  hero() {
    const u = ++_uid, sky = resolveSkyMood();
    const skyWash = sky === 'dawn'
      ? '<linearGradient id="sw-' + u + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3E6676" stop-opacity=".32"/><stop offset="100%" stop-color="#3E6676" stop-opacity="0"/></linearGradient><rect x="0" y="0" width="1376" height="352" fill="url(#sw-' + u + ')"/>'
      : sky === 'sunset'
      ? '<linearGradient id="sw-' + u + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#8A3E36" stop-opacity=".36"/><stop offset="100%" stop-color="#C96F4B" stop-opacity=".09"/></linearGradient><rect x="0" y="0" width="1376" height="352" fill="url(#sw-' + u + ')"/>'
      : '';
    const sunShift = sky === 'dawn' ? 18 : sky === 'sunset' ? 42 : 0;
    return '<svg class="card-fx" viewBox="0 0 1376 768" preserveAspectRatio="xMaxYMid slice" shape-rendering="geometricPrecision" aria-hidden="true">'
      + '<defs>'
      + '<radialGradient id="sg-' + u + '"><stop offset="0%" stop-color="#F2E7CA" stop-opacity=".30"/><stop offset="65%" stop-color="#F2E7CA" stop-opacity=".09"/><stop offset="100%" stop-color="#F2E7CA" stop-opacity="0"/></radialGradient>'
      + '<clipPath id="hc-' + u + '"><rect x="0" y="0" width="1376" height="346"/></clipPath>'
      + '<symbol id="cb-' + u + '" viewBox="0 0 260 36"><path d="M10 26 C56 24, 88 9, 134 14 C172 18, 200 7, 252 24 C190 29, 76 29, 10 26 Z" fill="#EAF0EB"/></symbol>'
      + '<symbol id="bd-' + u + '" viewBox="0 0 36 18"><path d="M2 13 C8 3, 14 3, 18 9 C22 3, 28 3, 34 13 C28 7, 22 7, 18 11 C14 7, 8 7, 2 13 Z" fill="#EFE6CC"/></symbol>'
      + '</defs>'
      + '<g clip-path="url(#hc-' + u + ')">'
      + skyWash
      + '<g transform="translate(1103,' + (136 + sunShift) + ')"><circle class="hx-sun" r="145" fill="url(#sg-' + u + ')"/></g>'
      + '<g class="hx-cloud-a"><use href="#cb-' + u + '" x="740" y="42" width="290" height="40"/></g>'
      + '<g class="hx-cloud-b"><use href="#cb-' + u + '" x="830" y="96" width="230" height="32"/></g>'
      + '<g transform="translate(760,118)"><g class="hx-bird-a"><g class="hx-wing"><use href="#bd-' + u + '" x="-18" y="-9" width="36" height="18"/></g></g></g>'
      + '<g transform="translate(830,158)"><g class="hx-bird-b"><g class="hx-wing w2"><use href="#bd-' + u + '" x="-14" y="-7" width="28" height="14"/></g></g></g>'
      + '<g transform="translate(720,186)"><g class="hx-bird-c"><g class="hx-wing w3"><use href="#bd-' + u + '" x="-11" y="-6" width="22" height="11"/></g></g></g>'
      + '</g>'
      + '<g class="hx-water-a">'
      + '<path d="M936 364 Q1120 361 1320 364 Q1120 367 936 364 Z" fill="#F2E7CA" opacity=".58"/>'
      + '<path d="M998 394 Q1112 391 1228 394 Q1112 397 998 394 Z" fill="#8CC0B0" opacity=".52"/>'
      + '<path d="M1076 438 Q1142 436 1204 438 Q1142 440 1076 438 Z" fill="#F2E7CA" opacity=".46"/>'
      + '</g>'
      + '<g class="hx-water-b">'
      + '<path d="M970 378 Q1135 375 1290 378 Q1135 381 970 378 Z" fill="#F2E7CA" opacity=".52"/>'
      + '<path d="M1044 416 Q1165 413 1306 416 Q1165 419 1044 416 Z" fill="#8CC0B0" opacity=".48"/>'
      + '</g>'
      + '</svg>';
  },
  speak() {
    return '<svg class="card-fx" viewBox="0 0 1376 768" preserveAspectRatio="xMaxYMid slice" shape-rendering="geometricPrecision" aria-hidden="true">'
      + '<g transform="translate(1044,180)">'
      + '<circle class="hx-pulse-a" r="122" fill="none" stroke="#EFE5CF" stroke-width="2.6"/>'
      + '<circle class="hx-pulse-b" r="122" fill="none" stroke="#CE8942" stroke-width="2.4"/>'
      + '</g></svg>';
  },
  calm() {
    const glints = [
      [230,136,2.2,''],[268,122,2.8,' sp2'],[306,120,2.4,''],[348,132,2.6,' sp2'],
      [602,216,2.5,''],[644,194,3.1,' sp2'],[686,178,2.6,''],[728,166,3.2,' sp2'],[772,158,2.8,''],
      [818,160,3.4,' sp2'],[864,172,2.6,''],[906,192,3.0,' sp2'],[946,214,2.4,''],
      [754,284,2.6,''],[806,274,3.1,' sp2'],[858,278,2.5,''],[908,292,2.9,' sp2'],[950,312,2.3,'']
    ].map(([cx, cy, r, cls]) => '<circle class="hx-spray' + cls + '" cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#EFE4C9"/>').join('');
    return '<svg class="card-fx" viewBox="0 0 1024 1024" preserveAspectRatio="xMaxYMid slice" shape-rendering="geometricPrecision" aria-hidden="true">'
      + '<g class="hx-shimmer"><path d="M510 385 C630 375, 760 295, 975 345" fill="none" stroke="#EFE4C9" stroke-width="3.2" opacity=".32" stroke-linecap="round"/></g>'
      + glints + '</svg>';
  },
  focus() {
    return '<svg class="card-fx" viewBox="0 0 830 830" preserveAspectRatio="xMaxYMid slice" shape-rendering="geometricPrecision" aria-hidden="true">'
      + '<g class="hx-bar"><rect x="240" y="294" width="520" height="12" fill="#FFFFFF" opacity=".24"/></g>'
      + '<g transform="translate(562,338)"><rect class="hx-box" x="-148" y="-176" width="296" height="352" rx="44" fill="none" stroke="#FFFFFF" stroke-width="2.2"/></g>'
      + '</svg>';
  },
  wind() {
    const u = ++_uid;
    const stars = [
      [284,48,2.2,''],[348,92,1.8,' st2'],[422,56,2.4,' st3'],[494,116,2.0,''],
      [554,68,2.1,' st2'],[588,128,1.7,' st3'],[762,58,2.3,''],[814,96,1.9,' st2'],[792,154,2.0,' st3']
    ].map(([x, y, r, c]) => '<g transform="translate(' + x + ',' + y + ')"><circle class="hx-star' + c + '" r="' + r + '" fill="#F2E9CC"/></g>').join('');
    return '<svg class="card-fx" viewBox="0 0 860 860" preserveAspectRatio="xMaxYMid slice" shape-rendering="geometricPrecision" aria-hidden="true">'
      + '<defs><radialGradient id="mg-' + u + '"><stop offset="0%" stop-color="#F2E9CC" stop-opacity=".26"/><stop offset="60%" stop-color="#F2E9CC" stop-opacity=".08"/><stop offset="100%" stop-color="#F2E9CC" stop-opacity="0"/></radialGradient></defs>'
      + '<g transform="translate(699,152)"><circle class="hx-sun" r="135" fill="url(#mg-' + u + ')"/></g>'
      + stars
      + '<g class="hx-mist"><path d="M210 278 Q440 236 650 282 T920 264 L920 330 L210 330 Z" fill="#C9C3D8" opacity=".16"/></g>'
      + '<g transform="translate(520,392)"><circle class="hx-fly-a" r="2.8" fill="#F2E9CC"/></g>'
      + '<g transform="translate(658,418)"><circle class="hx-fly-b" r="2.5" fill="#F2E9CC"/></g>'
      + '<g transform="translate(758,368)"><circle class="hx-fly-a" r="2.4" fill="#F2E9CC"/></g>'
      + '</svg>';
  },
  studio() {
    return '<svg class="card-fx" viewBox="0 0 1376 768" preserveAspectRatio="xMaxYMid slice" shape-rendering="geometricPrecision" aria-hidden="true">'
      + '<g class="hx-shimmer"><path d="M510 185 C670 305, 815 470, 1140 505" fill="none" stroke="#EFE5CC" stroke-width="3" opacity=".32" stroke-linecap="round"/></g>'
      + '<g transform="translate(1310,48)">'
      + '<circle class="hx-pulse-a" r="165" fill="none" stroke="#9CD8D0" stroke-width="2.4"/>'
      + '<circle class="hx-pulse-b" r="165" fill="none" stroke="#CCA75E" stroke-width="2.2"/>'
      + '</g></svg>';
  }
};
const cardMedia = key => '<img class="card-img" src="' + (ART_SRC[key] || ART_SRC.hero) + '" alt="" aria-hidden="true">' + (FX_BUILD[key] ? FX_BUILD[key]() : '');

export function viewHome() {
  const qp = questProgress();
  const due = isReminderDue();
  const hint = qp.done === 2 ? 'Both done today.' : qp.items[0].ok ? '1 speaking drill left today.' : qp.items[1].ok ? '1 breath left today.' : (due ? 'Time for today’s 5-min practice.' : '1 min breath + 1 speaking drill.');
  const words = (app.S.fearedWords || []).slice(0, 2);
  return '<div class="home">'
    + '<div>' + titleBar('Today', '<button type="button" class="icb" data-act="settings" aria-label="Settings">' + ICON.gear + '</button>')
    + '<p class="home-lead">Steady breath and speech practice before calls and daily speaking.</p></div>'
    + '<section class="tide-inline" aria-label="Weekly goal"><p class="nums">Weekly goal: ' + practicedThisWeek() + ' of 5 days' + (app.S.best > 0 ? ' · Best run ' + app.S.best : '') + '</p>' + weekHtml() + '</section>'
    + '<section class="pcard relief-card mesh-speak" aria-label="Pre-call reset">'
    + cardMedia('speak')
    + '<span class="pc-pill">90 seconds · Before a call</span>'
    + '<p class="pc-sub">3 sighs + your opening line aloud.</p>'
    + '<button type="button" class="pc-cta ghost" data-act="speak">I’m about to speak · 90s</button>'
    + '</section>'
    + '<section class="pcard hero-card mesh-hero" aria-label="Daily practice">'
    + cardMedia('hero')
    + '<span class="pc-pill' + (due ? ' mint' : '') + '">' + (due ? 'Due today · ' : '') + 'Today ' + qp.done + ' of ' + qp.total + ' · 5 min</span>'
    + '<h2 class="pc-title">Daily 5-min practice</h2>'
    + '<p class="pc-sub">' + hint + '</p>'
    + (words.length ? '<span class="tailor-tag">Includes your words: ' + esc(words.join(', ')) + '</span>' : '')
    + '<div class="goal-bar" aria-hidden="true"><i class="' + (qp.done >= 1 ? 'on' : '') + '"></i><i class="' + (qp.done >= 2 ? 'on' : '') + '"></i></div>'
    + '<button type="button" class="pc-cta" data-act="session">Start daily practice · 5 min</button>'
    + '</section>'
    + '<div class="home-chips">'
    + '<button type="button" class="chip-card" data-act="short">Short on time? 2-min reset</button>'
    + (!app.S.proofDone ? '<button type="button" class="chip-card accent" data-act="proof">Before &amp; after check (3 min)</button>' : '')
    + '</div></div>';
}

/* ---------- Breathe (State-Mapped Editorial Art + Mesh 2x2 Goal Cards) ---------- */
const GOAL_MEDIA = {
  calm:{cls:'mesh-calm', art:'calm', tag:'2 inhales, long exhale', sub:'Settle nerves fast'},
  speak:{cls:'mesh-speak', art:'speak', tag:'Voice on exhale', sub:'Ease into your first words'},
  focus:{cls:'mesh-focus', art:'focus', tag:'4 · 4 · 4 · 4', sub:'Steady box rhythm'},
  wind:{cls:'mesh-wind', art:'wind', tag:'4 in, 8 out', sub:'Slow exhale before rest'}
};
export function viewBreathe() {
  const mins = app.S.breathMins || 3;
  const chips = '<div class="seg b-len" role="group" aria-label="Session length">' + [1, 3, 5].map(m => '<button type="button" class="segb" data-act="bmins" data-v="' + m + '" aria-pressed="' + (m === mins) + '"><b>' + m + ' min</b></button>').join('') + '</div>';
  const goals = BREATH_GOALS.map(g => {
    const med = GOAL_MEDIA[g.id] || GOAL_MEDIA.calm;
    return '<button type="button" class="pcard goal-card ' + med.cls + '" data-act="goal" data-v="' + esc(g.pat) + '" aria-label="Start ' + esc(g.n) + ': ' + esc(PATTERNS[g.pat].n) + '">'
      + cardMedia(med.art)
      + '<span class="pc-pill">' + esc(med.tag) + '</span>'
      + '<span class="gc-name">' + esc(g.n) + '</span>'
      + '<span class="gc-sub">' + esc(med.sub) + '</span>'
      + '</button>';
  }).join('');
  const all = BREATH_ALL.map(k => {
    const P = PATTERNS[k];
    return '<button type="button" class="li" data-act="breath" data-v="' + k + '" aria-label="Open ' + esc(P.n) + '"><span class="grow"><span class="tt">' + esc(P.n) + '</span><span class="ds">' + esc(P.d) + '</span>' + (P.ev ? '<span class="ev">' + esc(P.ev) + '</span>' : '') + '</span>' + ICON.chev + '</button>';
  }).join('') + rowBtn('breath', 'custom', 'Custom pattern', customDesc(app.S.customBreath) + ' seconds', 'Open Custom pattern');
  return titleBar('Breathe')
    + chips
    + '<div class="goal-grid" role="group" aria-label="Start by goal">' + goals + '</div>'
    + '<details class="clean-disc"><summary>All techniques &amp; custom</summary><div class="group" role="group" aria-label="All techniques">' + all + '</div></details>';
}

/* ---------- Speak (Visual Studio Hero + 2-Col Drill Cards + Stuck-word recovery + Stepping Stones) ---------- */
export function courseHtml() {
  const rec = recommendedMission();
  return '<ol class="course">' + MISSIONS.map((m, i) => {
    const st = missionStats(m.id), done = st.n > 0, next = m.id === rec;
    return '<li class="' + (done ? 'done' : '') + (next ? ' next' : '') + '"><span class="buoy" aria-hidden="true"></span><span class="grow"><span class="tt">' + esc(m.t) + '</span><span class="ds">' + (next ? 'Suggested next' + (done ? ' · done ' + st.n + (st.n > 1 ? ' times' : ' time') : '') : done ? 'Done ' + st.n + (st.n > 1 ? ' times' : ' time') : 'Step ' + (i + 1)) + '</span></span></li>';
  }).join('') + '</ol>';
}
export function viewGates() {
  const challenge = rankOf(app.S.xp) >= 1;
  const doneSteps = MISSIONS.filter(m => missionStats(m.id).n > 0).length;
  const recId = recommendedMission(), recM = MISSIONS.find(m => m.id === recId) || MISSIONS[0];
  const curWpm = WPM[app.S.rung];
  const modDone = app.S.modDone || {};
  const firstWord = (app.S.fearedWords || [])[0];
  return titleBar('Speak')
    + '<div class="speak-grid" role="group" aria-label="Drills">'
    + '<button type="button" class="pcard drill-hero mesh-studio" data-act="read" aria-label="Open Read aloud">'
    + cardMedia('studio')
    + '<span class="pc-pill">' + paceLabel(curWpm) + ' (' + curWpm + ' wpm) · 2 min</span>'
    + '<span class="pc-title">Read aloud</span>'
    + '<span class="pc-sub">Hear a 10s demo, then practise gentle starts</span>'
    + '<span class="wave-mini wave-live" aria-hidden="true">' + [28,54,82,46,96,68,40,88,62,94,48,72,34].map(h => '<i style="height:' + h + '%"></i>').join('') + '</span>'
    + '</button>'
    + '<div class="drill-pair">'
    + '<button type="button" class="dcard" data-act="raid" aria-label="Open Word warm-up"><span class="dmeta warm">45 s · Flow</span><span class="tt">Word warm-up</span><span class="ds">Say words on the out-breath' + (app.S.hard ? ' (' + esc(app.S.hard.slice(0, 3).split('').join(' & ')) + ')' : '') + '</span></button>'
    + '<button type="button" class="dcard" data-act="cold" aria-label="Open Practice questions"><span class="dmeta cool">60 s · Live</span><span class="tt">Practice questions</span><span class="ds">' + (firstWord ? 'Includes “' + esc(firstWord) + '”' : 'Answer on the spot') + '</span></button>'
    + '</div>'
    + (challenge ? '<button type="button" class="dcard full" data-act="boss" aria-label="Open Challenge round"><span class="grow"><span class="dmeta dusk">5 questions · 5 min</span><span class="tt" style="display:block;margin-top:2px">Challenge round</span></span>' + ICON.chev + '</button>' : '')
    + '</div>'
    + gh('Stuck-word recovery')
    + '<div class="group" role="group" aria-label="Stuck-word recovery">'
    + MOD_DRILLS.map(m => rowBtn('mod', m.id, m.title + (modDone[m.id] ? ' · Done' : ''), m.sub, 'Open ' + m.title)).join('')
    + '</div>'
    + '<div class="step-summary">'
    + '<div class="ss-head"><span class="cap">Real-world steps · ' + doneSteps + ' of ' + MISSIONS.length + '</span><span class="cap">Optional</span></div>'
    + '<strong class="tt">Next: ' + esc(recM.t) + '</strong>'
    + bar(doneSteps / MISSIONS.length * 100)
    + '<button type="button" class="btn btn-p btn-sm" data-act="field" aria-label="Open Real-world steps">Choose a real-world step</button>'
    + '</div>'
    + '<details class="clean-disc"><summary>All ' + MISSIONS.length + ' real-world steps</summary><div class="group">' + courseHtml() + '</div></details>';
}

/* ---------- Progress ---------- */
export function mosaicHtml() {
  const keys = Object.keys(app.S.days).sort(), total = keys.length;
  const start = total > 0 ? Math.floor((total - 1) / 66) * 66 : 0;
  const cells = keys.slice(start, start + 66);
  let h = '';
  for (let i = 0; i < 66; i++) { const n = cells[i] ? Math.min(2, app.S.days[cells[i]].n) : 0; h += '<div class="mc' + (n ? ' n' + n : '') + '"><b>' + (start + i + 1) + '</b><i></i></div>'; }
  return '<div class="mosaic" role="img" aria-label="Practice mosaic: ' + (total - start) + ' of 66 cells filled">' + h + '</div><div class="legend" aria-hidden="true"><span><i class="n1"></i>One item</span><span><i class="n2"></i>Both items</span></div>';
}
export function roughPatch() {
  const recent = app.S.log.filter(e => e.score != null).slice(-3);
  if (recent.length < 3) return false;
  return recent.every(e => e.score <= 2 && Date.now() - e.t < 10 * 86400000);
}
export function viewProgress() {
  const ri = rankOf(app.S.xp), R = RANKS[ri], N = RANKS[ri + 1], lvl = levelOf(app.S.xp), into = app.S.xp - (lvl - 1) * 150;
  const days = Object.keys(app.S.days).length;
  const wkDays = practicedThisWeek();
  const curWpm = WPM[app.S.rung];
  const titles = TITLES.filter(t => app.S.titles.indexOf(t.id) >= 0);
  const field = app.S.log.filter(e => e.type === 'field' && e.pred != null).slice(-10);
  const items = app.S.log.slice(-12).reverse();
  const doneSteps = MISSIONS.filter(m => missionStats(m.id).n > 0).length;

  let h = titleBar('Progress');
  if (roughPatch()) h += '<p class="gf" style="margin-top:12px">Your last three ratings were low. That happens to everyone. Slow your pace, keep sessions short, and if you have a speech therapist, this is a good time to check in.</p>';

  /* 1. Calm adult consistency lead */
  h += '<div class="milestone-card" style="margin-top:12px">'
    + '<div><span class="cap">Consistency</span>'
    + '<h2 class="h-t" style="margin-top:2px">' + days + ' practice day' + (days === 1 ? '' : 's') + '</h2>'
    + '<p class="ds">Weekly goal: ' + wkDays + ' of 5 days · Pace target: ' + paceLabel(curWpm) + ' (' + curWpm + ' wpm)</p></div>'
    + '<span class="w-badge ' + (wkDays >= 3 ? 'steady' : 'watch') + '">' + (wkDays >= 3 ? 'Steady' : 'Building') + '</span>'
    + '</div>';

  /* 2. Voice progress sparklines from recorded DSP logs */
  const dspLogs = app.S.log.filter(e => e.dsp && (e.dsp.wpm != null || e.dsp.easyOnsetPct != null)).slice(-6);
  const softVals = dspLogs.map(e => e.dsp.easyOnsetPct).filter(v => v != null);
  const wpmVals = dspLogs.map(e => e.dsp.wpm).filter(v => v != null);
  const lastSoft = softVals.length ? softVals[softVals.length - 1] : null;
  const softDelta = softVals.length >= 2 ? (lastSoft - softVals[0]) : null;
  const lastWpm = wpmVals.length ? wpmVals[wpmVals.length - 1] : null;
  h += gh('Voice progress' + (dspLogs.length ? ' (Last ' + dspLogs.length + ' recorded)' : ''));
  h += '<div class="trend-grid">'
    + '<div class="trend-box"><div class="trend-head"><span class="cap">Gentle starts</span>'
    + (softDelta != null ? '<span class="w-badge ' + (softDelta >= 0 ? 'steady' : 'watch') + '">' + (softDelta >= 0 ? '+' : '') + softDelta + '%</span>' : '')
    + '</div><b class="trend-val num">' + (lastSoft != null ? lastSoft + '%' : '-') + '</b>'
    + (softVals.length ? '<div class="spark" aria-hidden="true">' + softVals.map((v, i) => '<i class="' + (i === softVals.length - 1 ? 'last' : '') + '" style="height:' + Math.max(6, Math.round(v * 0.36)) + 'px"></i>').join('') + '</div>' : '<p class="cap">Record a Read aloud take to see gentle-start trends.</p>')
    + '</div>'
    + '<div class="trend-box"><div class="trend-head"><span class="cap">Speaking pace</span>'
    + (lastWpm != null ? '<span class="w-badge steady">' + esc(paceLabel(lastWpm)) + '</span>' : '')
    + '</div><b class="trend-val num">' + (lastWpm != null ? lastWpm + ' wpm' : '-') + '</b>'
    + (wpmVals.length ? '<div class="spark" aria-hidden="true">' + wpmVals.map((v, i) => '<i class="' + (i === wpmVals.length - 1 ? 'last' : '') + '" style="height:' + Math.max(6, Math.round((Math.min(180, v) / 160) * 36)) + 'px"></i>').join('') + '</div>' : '<p class="cap">Your pace from recorded reads shows here.</p>')
    + '</div></div>'
    + '<p class="gf">Measured privately on this device. Calm pauses are never penalized.</p>';

  /* 3. Your tough words tracker */
  const words = app.S.fearedWords || [];
  const ws = app.S.wordStats || {};
  h += gh('Your tough words');
  h += '<div class="group">'
    + (words.length ? words.slice(0, 8).map(w => {
      const st = ws[w.toLowerCase()] || {reps:0, smooth:0};
      const badgeCls = st.smooth >= 2 ? 'steady' : st.reps > 0 ? 'watch' : '';
      const badgeTxt = st.smooth >= 2 ? 'Getting easier' : st.reps > 0 ? 'Practising' : 'New';
      return '<div class="li"><span class="grow"><span class="tt">' + esc(w) + '</span><span class="ds">Practised ' + st.reps + ' ' + (st.reps === 1 ? 'time' : 'times') + (st.smooth ? ' · ' + st.smooth + ' smooth' : '') + '</span></span><span class="w-badge ' + badgeCls + '">' + badgeTxt + '</span></div>';
    }).join('') : '<div class="li"><span class="ds">Add words you tend to avoid so drills weave them in calmly.</span></div>')
    + '<div class="field"><label for="newToughWord">Add a word you avoid</label><div class="row"><input type="text" id="newToughWord" maxlength="32" placeholder="e.g. schedule, budget" autocomplete="off"><button type="button" class="btn btn-s btn-sm" data-act="addToughWord">Add</button></div></div>'
    + '</div>';

  /* 4. Monthly speaking ease check-in */
  const cks = (app.S.checkins || []).slice(-6);
  const lastCk = cks.length ? cks[cks.length - 1] : {avoid:3, tens:3};
  h += gh('Monthly speaking ease check-in');
  h += '<div class="group"><div class="sumbox">'
    + '<div class="sc-head"><span class="sc-title">How speaking feels over time</span><span class="cap">Lower bar = easier</span></div>'
    + (cks.length ? '<div class="checkin-bars">' + cks.map((c, idx) => '<div class="cb-col' + (idx === cks.length - 1 ? ' now' : '') + '"><i style="height:' + Math.max(6, Math.round(c.avoid * 9)) + 'px"></i><span>' + esc(c.label) + '</span></div>').join('') + '</div>' : '<p class="ds">Save your first check-in below to track speaking ease month by month.</p>')
    + '<label class="lab" for="ckAvoid">Avoiding words (1 rarely to 5 often): <span id="ckAvoidV" class="num">' + lastCk.avoid + '</span></label><input type="range" id="ckAvoid" min="1" max="5" step="1" value="' + lastCk.avoid + '">'
    + '<label class="lab" for="ckTens">Speaking tension (1 relaxed to 5 tight): <span id="ckTensV" class="num">' + lastCk.tens + '</span></label><input type="range" id="ckTens" min="1" max="5" step="1" value="' + lastCk.tens + '">'
    + '<button type="button" class="btn btn-s btn-sm" data-act="saveCheckin">Save check-in</button>'
    + '</div></div>';

  /* 5. Collapsible secondary sections (keeps all existing data, RPG layer & therapist summary accessible without clutter) */
  const daysSinceReeval = app.S.lastReeval ? dayNum(dstr()) - dayNum(app.S.lastReeval) : 99;
  let proofBody = '';
  if (app.S.proofDone && (app.S.proofColdRate != null || app.S.reevalRate != null)) {
    const latestMeta = app.S.reevalMeta || app.S.proofPacedMeta;
    const latestRate = app.S.reevalRate != null ? app.S.reevalRate : app.S.proofPacedRate;
    proofBody += '<p class="ds">Then and now · Baseline cold read: fluency ' + (app.S.proofColdRate != null ? app.S.proofColdRate + ' of 5' : '-') + ' · Latest: ' + (latestRate != null ? latestRate + ' of 5' : '-') + '.</p>'
      + '<div id="proofPlayers"></div>'
      + (latestMeta ? measuresHtml(latestMeta) : '')
      + '<button type="button" class="btn btn-s" data-act="reeval">' + (daysSinceReeval >= 7 ? 'Weekly re-record due (+50 XP)' : 'Record a fresh comparison') + '</button>';
  } else {
    proofBody += '<p class="ds">Record a 20-second baseline, breathe for 2 minutes, and hear the shift on your own phone.</p><button type="button" class="btn btn-s" data-act="proof">Before &amp; after check (3 min)</button>';
  }
  h += '<details class="clean-disc"><summary>Before &amp; after voice check</summary><div class="group"><div class="sumbox" id="proofBox">' + proofBody + '</div></div></details>';

  h += '<details class="clean-disc"><summary>66-day practice calendar (' + days + ' ' + (days === 1 ? 'day' : 'days') + ')</summary><div class="group">' + mosaicHtml() + '<p class="gf" style="padding:0 16px 12px;margin:0">One cell per practice day, so a gap leaves no hole. ' + days + ' practice day' + (days === 1 ? '' : 's') + ' so far. In one UCL study a new routine took 66 days on average to feel automatic, and a missed day did not derail it.</p></div></details>';

  const plan = generalizationPlan(app.S);
  let detailStats = '<div class="group rank-banner" style="margin-top:0"><div class="rankcard">' + emblem(R.r) + '<div class="grow"><span class="tt">Level ' + lvl + '</span>' + bar(into / 150 * 100) + '<span class="ds num">' + into + ' of 150 XP to level ' + (lvl + 1) + '</span><span class="ds num">' + (N ? (N.xp - app.S.xp).toLocaleString() + ' XP to Rank ' + N.r : 'Top rank') + ' · ' + app.S.xp.toLocaleString() + ' XP in all</span></div></div></div>';
  detailStats += '<div class="journey-card"><div class="j-head"><span class="insight-k">Adaptive journey</span><span class="j-trend">' + esc(plan.trend) + '</span></div><ol class="j-ladder" aria-label="Generalization ladder">' + plan.stages.map((st, idx) => '<li class="' + (idx < plan.stage ? 'done' : idx === plan.stage ? 'now' : '') + '"><i>' + (idx + 1) + '</i><span>' + esc(st) + '</span></li>').join('') + '</ol><p class="ds">' + esc(plan.summary) + '</p><button type="button" class="btn btn-s btn-sm" data-act="nextStep" data-v="' + esc(plan.next.act + ':' + (plan.next.val || '')) + '">' + esc(plan.next.label) + '</button></div>';
  detailStats += '<div class="kpi-grid"><div class="kpi-card"><span class="cap">Practice days</span><b class="kpi-val num">' + days + '</b></div><div class="kpi-card"><span class="cap">Real steps</span><b class="kpi-val num">' + doneSteps + ' of ' + MISSIONS.length + '</b></div></div>';
  detailStats += gh('Weekly activity') + '<div class="group"><div class="sumbox">' + weekHtml() + '</div></div>';
  detailStats += gh('Titles') + '<div class="group">' + (titles.length ? titles.map(t => '<div class="li"><span class="tt">' + esc(t.n) + '</span></div>').join('') : '<div class="li"><span class="ds">Titles arrive at milestones, such as your first real-world step and your seventh practice day.</span></div>') + '</div>';
  detailStats += gh('Stats') + '<div class="group">' + STAT_KEYS.map(k => { const p = app.S.stats[k] || 0; return '<div class="li stat"><span>' + STAT_N[k] + '</span>' + bar(p % 100) + '<span class="vl">Lv ' + (1 + Math.floor(p / 100)) + '</span></div>'; }).join('') + '<div class="li"><span class="grow">Reading pace target</span><span class="vl">' + WPM[app.S.rung] + ' wpm</span></div></div>';
  if (field.length) {
    const pa = field.reduce((s, e) => s + e.pred, 0) / field.length, aa = field.reduce((s, e) => s + e.act, 0) / field.length, badN = field.filter(e => e.bad >= 1).length;
    detailStats += gh('Predictions and reality') + '<div class="group"><div class="li"><span class="grow">Expected anxiety, average</span><span class="vl">' + pa.toFixed(1) + ' of 10</span></div><div class="li"><span class="grow">Actual anxiety, average</span><span class="vl">' + aa.toFixed(1) + ' of 10</span></div><div class="li"><span class="grow">Went badly, partly or fully</span><span class="vl">' + badN + ' of ' + field.length + '</span></div></div><p class="gf">' + (pa - aa >= 1.5 ? 'Real conversations have been easier than you predicted. That gap is a reason to move up a step.' : (aa - pa >= 1.5 ? 'Real conversations have run harder than predicted. Spend longer on the current step.' : 'Your predictions track reality well.')) + '</p>';
  }
  detailStats += gh('Recent sessions') + '<div class="group log">' + (items.length ? items.map(e => '<div class="li"><span class="grow"><span class="tt">' + esc(TYPE_N[e.type] || e.type) + (e.score != null ? ' · fluency ' + e.score : '') + '</span><span class="ds">' + esc(new Date(e.t).toLocaleString([], {day:'numeric', month:'short', hour:'2-digit', minute:'2-digit'})) + (e.meta ? ' · ' + esc(e.meta) : '') + '</span></span><span class="vl">+' + e.xp + '</span></div>').join('') : '<div class="li"><span class="ds">Nothing logged yet. Finish a drill and it appears here.</span></div>') + '</div>';
  h += '<details class="clean-disc"><summary>Milestones, stats &amp; recent sessions</summary><div style="padding-top:12px">' + detailStats + '</div></details>';

  h += '<details class="clean-disc"><summary>Summary for your speech therapist</summary><div class="group"><div class="sumbox"><p class="ds">A plain summary of the last 14 days to bring to a session.</p><textarea id="sum" readonly aria-label="Summary for your speech therapist"></textarea><button type="button" class="btn btn-s" data-act="copysum">Copy summary</button><p class="ds" id="summsg" role="status"></p></div></div></details>';
  return h;
}
export function summaryText() {
  const since = Date.now() - 14 * 86400000, L = app.S.log.filter(e => e.t >= since), sess = L.filter(e => e.type !== 'debrief');
  const days = Object.keys(app.S.days).filter(d => dayNum(d) >= dayNum(dstr()) - 13).length;
  const lines = ['Finetune: last 14 days', 'Practice days: ' + days + ' of 14. Sessions: ' + sess.length + '.'];
  const sc = L.filter(e => e.score != null);
  lines.push('Self-rated fluency out of 5: ' + (sc.length ? (sc.reduce((s, e) => s + e.score, 0) / sc.length).toFixed(1) + ' average, n=' + sc.length : 'not enough data') + '.');
  lines.push('Reading pace target: ' + WPM[app.S.rung] + ' wpm. Hard sounds set by me: ' + (app.S.hard || 'none') + '. Letters needing repeats: ' + (Object.keys(app.S.weak).join(', ') || 'none') + '.');
  const f = L.filter(e => e.type === 'field' && e.pred != null);
  lines.push('Real-world steps: ' + f.length + (f.length ? '. Predicted anxiety ' + (f.reduce((s, e) => s + e.pred, 0) / f.length).toFixed(1) + ', actual ' + (f.reduce((s, e) => s + e.act, 0) / f.length).toFixed(1) + ' (out of 10). Went badly in ' + f.filter(e => e.bad >= 1).length + '.' : '.'));
  const notes = L.filter(e => e.type === 'debrief' && e.meta).slice(-5).map(e => '- ' + e.meta);
  if (notes.length) lines.push('Debrief notes:', ...notes);
  return lines.join('\n');
}

/* ---------- Settings sheet (absorbs the old Guide + Step 6 Reminders & Help Accordions) ---------- */
const toggle = (id, label, on) => '<label class="li tg"><span class="grow">' + esc(label) + '</span><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + '></label>';
function fmtRemTime(r) {
  const h12 = (r.hour % 12) || 12, ap = r.hour < 12 ? 'AM' : 'PM';
  return {hm: String(h12).padStart(2, '0') + ' : ' + String(r.min).padStart(2, '0'), ap};
}
export function settingsHtml() {
  const r = app.S.reminder || {on:false, hour:8, min:30, days:[0,1,2,3,4]};
  const tm = fmtRemTime(r), dL = ['M', 'T', 'W', 'T', 'F', 'S', 'S'], dF = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const remCard = '<div class="group">'
    + toggle('remOn', 'Daily practice reminder', r.on)
    + '<div class="field rem-box">'
    + '<div class="rem-time">'
    + '<button type="button" class="rem-step" data-act="remStep" data-v="-15" aria-label="15 minutes earlier">−</button>'
    + '<span class="rem-val num">' + tm.hm + '</span>'
    + '<button type="button" class="rem-step" data-act="remStep" data-v="15" aria-label="15 minutes later">+</button>'
    + '<div class="rem-ap"><button type="button" data-act="remAp" data-v="AM" aria-pressed="' + (tm.ap === 'AM') + '">AM</button><button type="button" data-act="remAp" data-v="PM" aria-pressed="' + (tm.ap === 'PM') + '">PM</button></div>'
    + '</div>'
    + '<div class="rem-presets" role="group" aria-label="Quick time presets">'
    + '<button type="button" class="rem-pre" data-act="remPre" data-v="8:0">Morning 8:00</button>'
    + '<button type="button" class="rem-pre" data-act="remPre" data-v="13:0">Midday 1:00</button>'
    + '<button type="button" class="rem-pre" data-act="remPre" data-v="20:30">Evening 8:30</button>'
    + '</div>'
    + '<div class="rem-days" role="group" aria-label="Repeat days">'
    + dL.map((l, i) => '<button type="button" class="rem-day" data-act="remDay" data-v="' + i + '" aria-pressed="' + (r.days.indexOf(i) >= 0) + '" aria-label="' + dF[i] + '">' + l + '</button>').join('')
    + '</div>'
    + '<button type="button" class="btn btn-p btn-sm" data-act="ics">Add to calendar</button>'
    + '</div></div>'
    + '<p class="gf">iOS web apps cannot schedule their own alarm yet. Add to Calendar gives you an offline alert, and Home shows a gentle due nudge.</p>';

  return '<div class="rhythm-banner mesh-hero">' + cardMedia('calm') + '<span class="rb-k">Consistency</span><strong class="rb-t">Small steps, every day.</strong></div>'
    + gh('Daily reminder') + remCard
    + gh('Practice time', 'ptH') + '<div class="group" role="group" aria-labelledby="ptH">' + ANCHORS.map(a => '<button type="button" class="li" data-act="plan" data-v="' + esc(a) + '" aria-pressed="' + (app.S.plan.anchor === a) + '"><span class="grow tt">' + esc(cap(a)) + '</span><svg class="ic ck" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></button>').join('') + '</div><p class="gf">Tie practice to something you already do each day.</p>'
    + gh('Situations') + '<div class="group">' + CONTEXTS.map(c => toggle('ctx-' + c.id, c.n, (app.S.contexts || []).indexOf(c.id) >= 0)).join('') + '</div>'
    + gh('Your words') + '<div class="group">'
    + '<div class="field"><label for="uname">Your name (optional)</label><input type="text" id="uname" maxlength="40" placeholder="Used in phone &amp; intro prompts" value="' + esc(app.S.userName || '') + '" autocomplete="off"></div>'
    + '<div class="field"><label for="hard">Sounds you find hard (letters)</label><input type="text" id="hard" maxlength="12" placeholder="For example B P S T M" value="' + esc(app.S.hard) + '" autocomplete="off"></div>'
    + '<div class="field"><label for="feared">Words you avoid (up to 30)</label><textarea id="feared" placeholder="Comma or line separated, e.g. schedule, budget, Tuesday">' + esc((app.S.fearedWords || []).join(', ')) + '</textarea></div>'
    + '<div class="field"><label for="opener">Your opening line</label><textarea id="opener" maxlength="200">' + esc(app.S.opener) + '</textarea></div>'
    + '</div><p class="gf">Woven into roughly 1 in 3 drills. Commas, spaces or new lines all work.</p>'
    + '<details class="clean-disc"><summary>Custom passages &amp; questions (' + ((app.S.customPassages || []).length + (app.S.customQuestions || []).length) + ')</summary><div class="group">'
    + '<div class="field"><label for="newQ">Add a practice question</label><div class="row"><input type="text" id="newQ" maxlength="200" placeholder="e.g. Walk me through our launch timeline."><button type="button" class="btn btn-s btn-sm" data-act="addQ">Add</button></div></div>'
    + ((app.S.customQuestions || []).map((q, i) => '<div class="li"><span class="grow ds">' + esc(q.t) + '</span><button type="button" class="lnk" data-act="delQ" data-v="' + i + '">Remove</button></div>').join(''))
    + '<div class="field"><label for="newPT">Add a reading passage</label><input type="text" id="newPT" maxlength="80" placeholder="Passage title"><textarea id="newPX" maxlength="800" placeholder="Paste or write your passage…"></textarea><button type="button" class="btn btn-s btn-sm" data-act="addP">Add passage</button></div>'
    + ((app.S.customPassages || []).map((p, i) => '<div class="li"><span class="grow ds">' + esc(p.t) + '</span><button type="button" class="lnk" data-act="delP" data-v="' + i + '">Remove</button></div>').join(''))
    + '</div></details>'
    + gh('Practice options') + '<div class="group">' + toggle('skel', 'Show the answer outline in practice questions', app.S.showSkeleton) + toggle('hclk', 'Hide countdown numbers', app.S.hideClock) + toggle('snds', 'Sound cues for breathing and timers', app.S.sound) + toggle('amb', 'Ambient rain during breathing', app.S.ambient) + toggle('voice', 'Voice guide for breathing', app.S.voice) + toggle('pmot', 'Pause ambient card motion', app.S.pauseMotion)
    + '<div class="field"><span class="lab" id="skyLbl">Daily card sky</span><div class="seg-compact" role="group" aria-labelledby="skyLbl">' + [{id:'auto',n:'Auto'},{id:'dawn',n:'Dawn'},{id:'day',n:'Day'},{id:'sunset',n:'Sunset'}].map(o => '<button type="button" data-act="skyMood" data-v="' + o.id + '" aria-pressed="' + String((app.S.skyMood || 'auto') === o.id) + '">' + o.n + '</button>').join('') + '</div></div>'
    + '<div class="field"><div class="row" style="align-items:center"><button type="button" class="btn btn-s btn-sm" data-act="testSound">Test sound cues</button><span class="cap" id="sndStat" role="status"></span></div></div></div>'
    + gh('Recordings') + '<div class="group"><div class="field"><p class="ds" id="recStat" role="status">Checking on-device clips…</p><button type="button" class="btn btn-s btn-sm" data-act="delClips">Delete all recordings</button></div></div><p class="gf">Clips stay on this device only. Drill clips clear after 14 days; baseline proof clips stay until deleted.</p>'
    + gh('Backup') + '<div class="group"><div class="field"><p class="ds" id="sync" role="status"></p><div class="row"><button type="button" class="btn btn-s btn-sm" data-act="export">Export backup</button><button type="button" class="btn btn-s btn-sm" data-act="importFile">Import backup</button></div><input type="file" id="bkfile" accept="application/json,.json" hidden><p class="ds" id="bkmsg" role="status"></p></div><details class="bk-raw"><summary>Paste or copy backup text</summary><div class="field"><label for="bk">Backup text</label><textarea id="bk"></textarea><div class="row"><button type="button" class="btn btn-s btn-sm" data-act="copy">Copy text</button><button type="button" class="btn btn-s btn-sm" data-act="import">Load pasted backup</button></div></div></details></div><p class="gf">Export a file to move your progress to another device.</p>'
    + '<div class="group" style="margin-top:16px"><button type="button" class="li" data-act="reset" id="rst"><span class="grow tt" style="color:var(--tint)">Reset progress</span></button></div>'
    + gh('Help') + '<div class="help-stack">'
    + '<details class="help-acc" open><summary>About Finetune · Practice, not therapy</summary><p class="ds">Finetune is calm breathing and daily speech practice for adults who stammer or freeze under pressure. It does not treat stammering or anxiety, and it cannot promise your stammer will go away. A speech therapist can assess you and tell you which techniques fit you.</p></details>'
    + '<details class="help-acc"><summary>Finding a speech therapist</summary><p class="ds">Ask your doctor for a referral to a speech and language therapist (in the US, a speech-language pathologist). Directories and support groups: STAMMA in the UK (<a href="https://stamma.org" target="_blank" rel="noopener">stamma.org</a>), the National Stuttering Association (<a href="https://westutter.org" target="_blank" rel="noopener">westutter.org</a>), ASHA ProFind (<a href="https://www.asha.org/profind/" target="_blank" rel="noopener">asha.org/profind</a>) in the US, and The Indian Stammering Association in India.</p></details>'
    + '<details class="help-acc"><summary>Techniques in short</summary><p class="ds">Speak on a breath: breathe in quietly and begin as you breathe out. Easy onset: start the first sound softly, like a sigh turning into a word. Slow rate: stretch syllables a little. Phrase and pause: speak in short chunks. Pause, do not dodge: a silent pause is fine. To buy a moment: ' + STALL.slice(0, 3).map(s => '“' + esc(s) + '”').join(', ') + '.</p></details>'
    + '<details class="help-acc"><summary>Known limits &amp; privacy</summary><p class="ds">Everything stays on this device and works offline. Pace and pause measures are indicators of change, not a diagnosis. iOS web apps do not support native alarms or haptics yet; use Add to calendar for offline reminders.</p></details>'
    + '</div>';
}
export function renderSheet() {
  $('#sheetBody').innerHTML = settingsHtml();
  $('#bk').value = JSON.stringify(app.S);
  updateSync();
  storageStats().then(st => {
    const el = $('#recStat');
    if (el) el.textContent = st.count + ' recording' + (st.count === 1 ? '' : 's') + ' on this device (' + fmtBytes(st.bytes) + ')';
  }).catch(() => {});
}

async function hydrateProofPlayers() {
  const host = $('#proofPlayers');
  if (!host) return;
  const cold = app.S.proofColdId ? await getClip(app.S.proofColdId) : null;
  const nowId = app.S.reevalId || app.S.proofPacedId;
  const latest = nowId ? await getClip(nowId) : null;
  let html = '';
  if (cold) html += playerHtml('prCold', 'Then · baseline', (app.S.proofColdMeta && app.S.proofColdMeta.durationSec) || 20);
  if (latest) html += playerHtml('prNow', app.S.reevalId ? 'Now · weekly check' : 'After breathing', ((app.S.reevalMeta || app.S.proofPacedMeta) && (app.S.reevalMeta || app.S.proofPacedMeta).durationSec) || 20);
  host.innerHTML = html;
  if (cold) wirePlayer(host, 'prCold', cold);
  if (latest) wirePlayer(host, 'prNow', latest);
}

let cardObs = null;
function wireCardMotion() {
  if (cardObs) cardObs.disconnect();
  if (typeof IntersectionObserver !== 'function') return;
  cardObs = new IntersectionObserver(entries => {
    entries.forEach(en => en.target.classList.toggle('offscreen-pause', !en.isIntersecting));
  }, {threshold: 0.05});
  $$('.pcard, .rhythm-banner').forEach(el => cardObs.observe(el));
}

const VIEWS = {home:viewHome, breathe:viewBreathe, gates:viewGates, progress:viewProgress};
export function renderAll() {
  try {
    rollDay();
    if (!VIEWS[app.tab]) app.tab = 'home';
    $('#view').innerHTML = VIEWS[app.tab]();
    $$('#tabs button').forEach(b => { if (b.getAttribute('data-v') === app.tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    const sm = $('#sum'); if (sm) sm.value = summaryText();
    if (app.tab === 'progress') hydrateProofPlayers();
    if (sheetOpen()) renderSheet();
    wireCardMotion();
    updateSync();
  } catch (e) { toast('Something went wrong drawing this screen. Your progress is saved.'); }
}
