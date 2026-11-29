# Blind Naive-User UX Critique: Live App (`v22`) & Proposed Upgrade (`v23`)

> [!NOTE]
> **Test Method & Isolation:** This critique was executed on November 29, 2026 by a dedicated `pro` model subagent (`naive-user-critic`) configured with **zero prior context** about Fluency Rank, Stamurai, `PRODUCT.md`, or `DESIGN.md`, and strictly forbidden from reading any workspace files or clicking `Diff notes`. It interacted purely through Playwright on an iPhone viewport (`390x844`) as a hurried 32-year-old adult 3 minutes before a stressful work call.

---

## Executive Summary

### What This Document Is
An unfiltered usability audit of both your live app (`http://localhost:4173/`, `v22`) and the `v23` upgrade prototype (`http://localhost:4173/docs/next-steps-mockup-demo.html`) from the eyes of an impatient, non-specialist mobile user, paired with a concrete engineering triage matrix.

### Why It Matters
Technical founders and competitive benchmarks optimize for *feature completeness* (clinical techniques, audio DSP, roadmaps). A first-time user opening the app 3 minutes before a tense call optimizes for **one thing: "Do I instantly know what this is, and does it help me right now?"** Testing blind caught severe clarity gaps, mismatched prompt templates, iPhone `390x844` layout clipping, and developer/clinician jargon leakage that internal unit tests never catch.

### Key Verdict
- **Live App (`v22`) Scores:** **Clarity 3/10 | Instant Value 4/10.** The visual craft is calm, **but** a cold visitor would close the tab within 20 seconds because screen 1 never explains what the app does (`Today` / `THIS WEEK 0 OF 5` / `3-min voice proof`), `I'm about to speak` forgets to display the opening line while trapping the user in an unskippable countdown, and `Daily session` mismatches corporate meeting outlines onto delivery-rescheduling prompts.
- **Proposed `v23` Prototype Verdict:** **Fixed 4 huge UX pain points, but added severe developer/clinical bloat.** Showing the opening line on screen, adding a `Next` skip button, adding the **10-second Easy Onset audio demo**, adding live `-10/+10` speed buttons, and reassuring users that `"Calm pauses are never penalized"` all scored big wins. However, developer strings (`log[].dsp`, `AVAudioEngine`, `CoreHaptics (iOS)`, `Clean-room S24`, `Capacitor iOS`) and dense clinical terms (`Pull-out`, `Cancellation`, `Voluntary stutter`) made the prototype feel like an internal engineering build.

### Next Steps
1. Fix the **7 live `v22` bugs & clarity gaps** first (zero new features needed: 1-line app purpose on Home, display the opener inside `I'm about to speak` + `Next` skip, fix `390x844` button clipping & `Settings` clock wrap, fix corporate outline on phone prompts, remove duplicate `Led with a clear position` check, unify `"Before & after check"` naming).
2. Port **only the proven `v23` wins** (10s audio demo, live `-10/+10` pace dock, plain-English Scorecard + Voice Trend, subtle `"Includes: schedule"` highlight) while **stripping 100% of developer/clinician jargon** and keeping `Start reading (no mic)` available.

---

## Part 1: Unfiltered Zero-Context User Critique (`pro` Subagent)

### 1. First 15 Seconds Verdict (Stay or Bounce?)

**Verdict: I would close the tab within 20 seconds.**

When I opened `http://localhost:4173/` cold on an iPhone screen 3 minutes before a stressful work call, there was no welcome screen, no app name on screen (only `Finetune` in the browser tab), and zero explanation of what this app actually does. All I saw was `Today`, `THIS WEEK 0 OF 5`, `Daily voice session (1 min breath + 1 drill)`, `90 SECONDS · PRE-CALL`, and two weird buttons at the bottom (`Low energy? Short version` and `3-min voice proof`).

Is this for singing warmups? Public speaking? Pitching investors? Meditation? Anxiety? I did not find out this app is for stuttering and blocking on words until I dug into the 3rd step of a daily session (`Rate your fluency` / `1 Blocked often`) or scrolled to the very bottom of `Settings` (`Help`: `Practice, not therapy`).

If I am stressed before a call, I need instant clarity and immediate help, not a mystery box with gamified XP and cryptic labels.

- **Clarity Score: 3/10** (looks clean on the surface, but never tells a new user what problem it solves or what half the buttons mean).
- **Instant-Value Score: 4/10** (the `I'm about to speak` card is the right idea, and the breathing orb works, but it traps you in a countdown with no skip button and then asks you to say an opening line it forgot to show you).

---

### 2. Step-by-Step Friction & Confusion Log (Live App `v22`)

1. **Cold Boot / Home (`Today`)**
   - **What I saw:** `Today` heading, gear icon, `THIS WEEK 0 OF 5` with 7 circles (`M T W T F S S`), `TODAY 0 OF 2 · 5 MIN / Daily voice session / 1 min breath + 1 drill. / Start daily session · 5 min`, `90 SECONDS · PRE-CALL / 3 sighs + say your opening line aloud. / I'm about to speak`, plus `Low energy? Short version` and `3-min voice proof`.
   - **What confused/slowed me down:**
     - Why `0 OF 5` when there are 7 day dots? No label says "weekly goal."
     - What does `TODAY 0 OF 2` mean, and why does `1 min breath + 1 drill` take `5 min`?
     - Visual contrast bug on the pre-call card: the word `aloud.` runs directly over the bright tan concentric circle artwork, making it annoying to read.
     - `3-min voice proof` sounds like a security voiceprint or verification test. No clue what "proof" means here.
   - **Friction:** High. Too many unexplained phrases on screen 1.

2. **`I'm about to speak` (Pre-call reset)**
   - **What I saw:** Immediately drops into `Three slow sighs` (`Breath 1 of 3`, `0:22 left`) with the countdown (`Out, slowly 6`) already running before I finished reading `Two breaths in through the nose, then a long breath out through the mouth.` Also shows `Rain on` and `Orb view` pills.
   - **What confused/slowed me down:**
     - There is no `Skip` or `Next` button if I already took a breath or only have 45 seconds left before Zoom connects. Only `End`.
     - What does `Orb view` mean until I tap it? (Tapping switches to `Tide view`, which is dark horizontal bars with a subtle wave.)
   - **Step 2 (`Say your first sentence`):** Says `Breathe in, then start softly as you breathe out. Say, out loud, the first thing you will say on the call or in the meeting.` Huge empty dark green middle, `I said it`, and `End`. Wait: what does "start softly" mean? How do I do that?
   - **Step 3 (Completion):** Says `You are ready to speak. Go in with your opening line. A pause is fine. You can change the opening line in Settings.` Plus a developer-looking box `[LOGGED] I'M ABOUT TO SPEAK · +20 XP` and a half-filled Sunday dot.
   - **Mental-model break:** It told me I can change "the opening line" in Settings, even though it never showed me an opening line on the previous screen! (When I checked Settings later, a default line `"Hi everyone, thanks for joining. Let me start with the headline."` was sitting in a text box there.)

3. **`Start daily session · 5 min`**
   - **What I saw:** Card on Home said `Today 0 of 2` and `1 min breath + 1 drill`. After tapping, the screen header says `Daily session · 1 of 3` with 3 steps: `1 Breathe`, `2 Practice question`, `3 Practice question`.
   - **What confused/slowed me down:**
     - Counting mismatch (`0 of 2` on card vs `1 of 3` inside), plus steps 2 and 3 have the exact same name (`Practice question`).
     - Step 1 (`Gentle breathing`, `0:58 left`) has no `Skip` button, so you are forced to sit for 60 seconds just to see what a drill looks like.
     - Step 2 (`Practice question`) gave the prompt: `"You are calling to reschedule a delivery. Give your order date and preferred window."` Right below that, the `Answer outline` said: `"Position. My recommendation is... / Because. One or two reasons, one number if you have it. / Change. I would revisit if..."` and `Phrases that buy a moment` said `"My instinct is... and I would validate it against..."`, `"What decision does this feed?"`.
     - **Total mismatch:** Nobody calling FedEx to reschedule a delivery says "My recommendation is" or "What decision does this feed?" That looks like corporate executive meeting advice pasted blindly onto a customer-service prompt.
     - Also on Step 2: `Breathe 3` countdown started immediately while I was still trying to read the prompt, and the bottom had `Done`, `+15 s`, and `End` stacked right on top of each other (confusing difference between `Done` and `End`).
   - **Rating screen (`How did that go?`):**
     - `Rate your fluency, not the quality of your answer.` (`1 Blocked often` to `5 Smooth`).
     - Has two toggle switches: `I led with a clear position` and `I stayed calm when I got stuck`.
     - Right underneath that, under `Am I doing it right?`, are three pill buttons: `Paused to breathe before answering`, `Led with a clear position` (exact duplicate of the toggle switch two inches above!), and `Paused instead of dodging a word`.
     - `Log it` is greyed out with no hint that picking 1 to 5 is required while the switches/pills are optional.
     - Completion shows `[Logged] Practice question · +30 XP` and `[Quest complete] Daily Quest · +40 XP`.

4. **`Low energy? Short version` & `3-min voice proof`**
   - **`Short version`:** Opens `1 Breathe` (same 1-minute unskippable breathing timer) + `2 Word warm-up`. Clicking `End` asks `End now? Less than a minute so far, so nothing is logged.`
   - **`3-min voice proof`:** Clicking it changes the name completely to `Before & after check` (`1 Cold`, `2 Breathe`, `3 Paced`). Inside the reading card sits an unexplained meter labeled `Easy onset` / `Ready`. Worse, on a `390x844` iPhone viewport, the primary mint-green `Record (~20 s)` button is cut off below the bottom edge behind the `End` footer with a desktop-style scrollbar on the right.

5. **`Breathe` tab**
   - Cleanest screen in the app (`1 min / 3 min / 5 min`, 4 cards). Minor issue: the pill and subtitle repeat the same label (`CYCLIC SIGH` / `Calm now` / `Cyclic sighing`; `BOX 4·4·4·4` / `Focus` / `Box breathing`), and `VOICE EXHALE` (`Before speaking / Breathe and speak`) does not explain what a "voice exhale" is.

6. **`Speak` tab & Drills**
   - Top card `Read aloud`: `90 WPM · 2 MIN`, `Soft starts + live recording`. What is "90 wpm" to an everyday person, and what is a "soft start"?
   - Opening `Read aloud` shows a long list of 8 passages (`Team standup update` to `A quiet morning`), which shoves the `Pace: 90 wpm` slider and the `Record & read` / `Start reading (no mic)` buttons completely off the bottom of the screen! There is also an unwanted horizontal scrollbar at the bottom on 390px width.
   - Inside `Read aloud` (`Start reading (no mic)`): Displays `"Good morning,▾ everyone.▾ Let me start with the headline.▾ ..."`. Why is there a `▾` mark after literally every single word at the start (`Good morning,▾ everyone.▾`)? And `▾` looks like a dropdown arrow, not a breath pause! There is also no Pause button, no speed control, and no Done button while reading (only `End`).
   - Opening `Word warm-up`: Shows big circle `P`, `Words that start with P: cities`, `"Say each word aloud and tap +1 as you go"`, and a box titled **`BILABIAL STOP · LIGHT LIP TOUCH`**. Wait: I have to invent P-cities like a party game while trying to learn a "bilabial stop"?

7. **`Progress` tab & `Settings`**
   - **`Progress`:** Giant hexagon `Rank E` (`Level 1`, `110 of 150 XP to level 2`, `1,090 XP to Rank D`). Below that: `ADAPTIVE JOURNEY / Building baseline` (`1 Breath · 2 Words · 3 Sentences · 4 Live`), `Stats` (`Breath Lv 1`, `Pace Lv 1`, `Word flow Lv 1`, `Composure Lv 1`, `Courage Lv 1`), a 66-cell `Practice mosaic` citing a UCL study, `Then and now` (`Start 3-min before/after check`, yet another name for `3-min voice proof`), and `For your speech therapist` copy box.
   - **`Settings`:** Noticeable visual wrap bug on the reminder time picker (`08 :` sits on top of `30` on two lines). Plain underlined `Done` link at top right. Massive wall of settings, with the actual plain-English explanation of what the app is for buried inside `Help` (`Practice, not therapy`).

---

### 3. Jargon & Mental-Model Audit

Everyday people do not talk like speech pathologists, iOS engineers, or RPG gamers. All of these appeared directly on screen:

- **Speech Clinician Jargon:**
  - `Bilabial stop` (Word warm-up)
  - `Easy onset` / `Soft starts` (without hearing an example in the live app)
  - `Adaptive journey` / `Building baseline` / `Generalization ladder` (Progress)
  - `Stuttering modification`, `Pull-out`, `Cancellation`, `Voluntary stutter` (`v23` Speak tab: "Cancellation" sounds like cancelling a meeting or subscription; "Voluntary stutter" sounds counterintuitive to someone trying not to stutter on a call; "Pull-out" sounds awkward out of context)
  - `DAF/FAF (iOS)`, `Enable Delayed Feedback (DAF)`, `Delay: 65 ms (50-70ms conversational)`, `Pitch shift (FAF): 0 semitones` (`v23` Read aloud)
  - `Word avoidance`, `Physical tension`, `Feared-word mastery (Spaced repeats)` (`v23` Progress)

- **Developer / Spec / Code Leakage:**
  - `[LOGGED] I'M ABOUT TO SPEAK · +20 XP` and `[Quest complete] Daily Quest · +40 XP` (looks like terminal debug logs)
  - `CoreHaptics (iOS)` button in `v23` pre-call breathing
  - `Native DAF & FAF (Capacitor iOS)` and `"Runs on Apple AVAudioEngine for sub-15ms wired headphone latency without cloud uploads."` in `v23` Read aloud
  - `Saved locally to log[].dsp.` and `Tracked per clip from log[].dsp.` in `v23` Scorecard and Progress (literal JavaScript array/property syntax!)
  - `(Offline)` on the `v23` Curveball screen (`2ND TURN · UNEXPECTED FOLLOW-UP (OFFLINE)`)
  - `(Clean-room S24)` on `v23` `Monthly speaking ease check-in (Clean-room S24)`
  - `Capacitor iOS native previews (Step 7)` on `v23` Progress tab
  - `(New)` / `(New in v23)` labels (`Vocal energy (New)`, `Stuttering modification (New in v23)`)

- **Gamer / Video-Game Talk (jarring before a stressful work call):**
  - `Rank E`, `Rank D`, `Level 1`, `+20 XP`, `+40 XP`, `Daily Quest`, `Best run 1`, `Titles`
  - RPG character stats: `Composure Lv 1`, `Courage Lv 1`, `Word flow Lv 1`
  - `(2 turns)` on `Prep work call (2 turns)` (sounds like a board game or AI chat prompt)

- **Inconsistent Names for the Same Feature:**
  - `3-min voice proof` (Home) vs `Before & after check` (modal title) vs `3-min before/after check` (Progress).
  - `90 wpm` (nobody knows whether 90 words per minute is slow, normal, or fast).

---

### 4. Proposed Upgrade (`v23` Mockup) Reality Check (Helped vs. Made Worse)

Honestly, **`v23` is a mixed bag that fixes a few huge pain points while dumping way more jargon and clutter on top.** For a hurried everyday user, `v23` feels **heavier and more technical**, not lighter.

**What genuinely helped:**
1. **Showing the actual opening line on Home & inside the Pre-call flow:** Seeing `"Hi everyone, thanks for joining..."` right on the Home card and in the `Opener` step fixes the broken mental model in the live app, and `"start the first word like a soft sigh"` is much clearer than `"start softly"`.
2. **Adding `Next: Opening line` skip button in Pre-call:** Essential for someone 90 seconds away from a meeting who cannot sit locked in a breath timer.
3. **10-second Audio Demo in `Read aloud` (`What good sounds like · Easy Onset (0:10)`):** Letting me actually *hear* what a gentle breath-led start sounds like instead of guessing from text is a massive upgrade.
4. **Live `-10` / `+10` speed buttons & underlining target words (`schedule`) in `Read aloud`:** Fixes getting trapped at a bad speed and makes practice feel tailored.
5. **Voice Scorecard & Trend (`Soft starts 82%`, `Pace 90 wpm`, `Pauses > 1s: Calm`):** Turning raw recording into plain-English reassurance ("Calm pauses are never penalized") is genuinely encouraging, and `Voice trend` on Progress feels real and motivating compared to fake RPG levels.

**What made it worse (heavier, scarier, or more confusing):**
1. **Unbelievable amount of engineering/code/roadmap leakage:** `CoreHaptics (iOS)`, `DAF/FAF (iOS)`, `Native DAF & FAF (Capacitor iOS)`, `Apple AVAudioEngine`, `sub-15ms wired headphone latency`, `log[].dsp`, `(Clean-room S24)`, `(Offline)`, and `Capacitor iOS native previews (Step 7)`. If a casual user taps `DAF/FAF (iOS)` or sees `log[].dsp` on screen, they will think they opened a developer test build by mistake.
2. **Clinical overload on `Speak`:** Adding `Stuttering modification` (`Pull-out`, `Cancellation`, `Voluntary stutter`) right in the middle of `Speak` adds three intimidating clinical terms. Opening `Pull-out` only gives a 4-second cue and 3 text instructions referring to `"the target phrase"`, with no phrase displayed and no actual interactive practice.
3. **Removed `Start reading (no mic)` in `Read aloud`:** Only showing `Record & read (with scorecard)` creates friction if I am in an office or train and just want paced reading without recording.
4. **Even denser `Home` and `Progress` screens:** Adding `Work / Phone / Pushback` pills + quote box inside the Pre-call card pushes the bottom buttons right onto the nav bar. `Progress` now stacks Rank/XP + Adaptive Journey + 4 metric boxes + Voice trend + Monthly check-in + Feared-word mastery + Capacitor previews + RPG Stats. It is overwhelming to scroll.
5. **Visual/UX glitches still present:** `Read aloud` card subtitle still overlaps bright background pattern lines; `▾` pause mark still sits mid-phrase (`update the schedule▾ by Thursday.▾`); `Curveball` starter phrases (`Good question. Two reasons.`) look like tappable buttons even though they are static text; and `Save & finish (+25 XP)` sits stacked directly above `End`.

---

### 5. Top 5 Must-Fix Changes (Ordered by Biggest Impact on a Hurried First-Time User)

1. **State what the app is in 5 plain words on the first screen, and cut the pre-call clutter.**
   Add a clear one-line identity at the top of `Today` (for example: *"Calm breathing and steady speech practice before calls and daily speaking."*). Make the Pre-call button immediate and unmistakable (`I'm about to speak · 90s`), keep the `Next` skip button from `v23`, and show the opening line right on the speaking step without burying the Home card under 3 sub-tabs.

2. **Purge 100% of developer, internal-spec, and clinical jargon from user-facing labels.**
   Remove or rename: `CoreHaptics (iOS)` to `Vibrate on`, `DAF/FAF (iOS)` / `AVAudioEngine` / `Capacitor iOS` to `Voice echo aid (Headphones)` with plain descriptions, `log[].dsp` removed completely, `(Clean-room S24)` removed, `(Offline)` removed, `[LOGGED]` brackets removed, `Bilabial stop` to `Light lip touch`, `90 wpm` to `Slow / Conversational / Brisk (90 wpm)`, and put plain-English names ahead of clinical terms (`Pause & restart` instead of `Cancellation`; `Ease out of a stuck word` instead of `Pull-out`).

3. **Tone down or hide the anime/RPG game layer (`Rank E`, `XP`, `Quests`, `Courage Lv 1`).**
   Seeing `[Quest complete] +40 XP` and `Rank E` makes a 32-year-old adult preparing for a tense work call feel like they are playing a mobile game or being graded `E` (failing). Keep the weekly streak dots, practice days, and real voice feedback (`Soft starts`, `Pace`, `Tough words practiced`), and drop or minimize `XP`, `Rank E`, and `Courage Lv 1`.

4. **Fix broken layouts, dead-end flows, and mismatched content.**
   - Fix the bottom-clipped `Record (~20 s)` button in `3-min voice proof` / `Before & after check`, the horizontal overflow in `Read aloud`, and the two-line `08 : 30` clock wrap in `Settings`.
   - Fix the `Daily session` mismatch (`Today 0 of 2` vs `1 of 3`), stop matching corporate `"My recommendation is..."` templates to casual delivery-rescheduling prompts, and remove the duplicate `Led with a clear position` question on the rating screen.
   - Keep `Start reading (no mic)` available alongside `Record & read`, fix `▾` breath marks so they appear at natural commas/periods instead of mid-clause (`update the schedule▾`), and give `Pull-out` / `Cancellation` an actual sample sentence to say aloud.

5. **Unify names and keep only one primary action per flow.**
   Pick one name for the 3-minute check (`Before & after check` makes instant sense; drop `3-min voice proof`). On modal footers, do not stack `Done` / `Save & finish` directly above `End` when both close the screen; put an `X` or `Close` in the top corner and keep one clear green primary button at the bottom.

---

## Part 2: Co-Founder Triage Matrix (Keep / Fix / Cut Before Coding `v23`)

| Finding from Blind Test | Root Cause in Codebase / Mockup | Decision | Exact Fix |
| :--- | :--- | :--- | :--- |
| **No 1st-screen identity (`3/10` clarity)** | `viewHome()` in `js/views.js` jumps straight into `Today` with zero subtitle or app name | **Fix Immediately (Live)** | Add a crisp 1-line descriptor directly under `Today` (e.g., *"Pre-call calm and daily speaking practice."*) and rename `<title>` cleanly if needed. |
| **Home `I'm about to speak` contrast & `v23` Home density** | `.relief-card::after` stops too early in `css/app.css`; `v23` mockup put 3 context pills + quote box onto Home card | **Keep Fix / Simplify Pills** | Keep the wider `.relief-card::after` dark scrim fix, but move the `Work / Phone / Pushback` switcher *inside* Step 2 of `runRitual()` so Home stays clean and single-screen. |
| **`I'm about to speak` missing opener & no Skip** | `runRitual()` in `js/drills.js` passes `app.S.opener` to Step 2 pacer, then hides it on Step 3 (`Say your first sentence`), and locks Step 1 timer | **Fix Immediately (Live)** | Display the user's `opener` visibly on Step 3 (`Say your first sentence`), add a subtle `Skip to opener` link on Step 1, and drop `"You can change it in Settings"` confusion. |
| **Daily session count mismatch + corporate outline on phone prompts** | `viewHome()` says `1 min breath + 1 drill`, `SESSION()` in `js/drills.js` runs 3 items (`breath`, `sessionDrill()`, `cold`); `runCold()` shows corporate `outline` and `STALL` even when `q.ctx === 'phone'` | **Fix Immediately (Live)** | Align Home copy (`1 min breath + 2 short drills · ~5 min`), add context-aware outlines (`Who / Need / Detail` for `phone` vs `Position / Reason / Change` for `work`), and filter `STALL` by `ctx`. |
| **Duplicate `Led with a clear position` on rating screen** | `runCold` in `js/drills.js` renders `#lead` toggle AND `techCheckHtml('cold')` (`TECH_CHECKS.cold` includes `'Led with a clear position'`) | **Fix Immediately (Live)** | Remove the `#lead` / `#calm` toggle duplicates from `runCold` (or remove `'Led with a clear position'` from `TECH_CHECKS.cold` in `js/content.js`). |
| **`390x844` layout clipping & `Settings` clock wrap** | `recordBaselineStep` (`runProof`), `runRead` setup, and `.rem-time` in `css/app.css` overflow or wrap at 390px | **Fix Immediately (Live)** | Keep primary action visible above `#runFoot` (compact passage selector or sticky bottom button), fix horizontal overflow on `Read aloud`, and add `white-space: nowrap` to `.rem-val`. |
| **`▾` breath marks on non-pause words & `Bilabial stop` jargon** | `read` splits `words` and adds `.s` on `.` at end of every sentence and `feared` words; `phoneticCue()` in `js/personal.js` leads with `Bilabial stop` | **Fix Immediately (Live)** | Use a gentle vertical bar `|` or comma spacing only at natural phrase breaks instead of `▾` dropdown triangles; hide `Bilabial stop` behind plain `"Light lip touch (B, P)"`. |
| **Naming split (`3-min voice proof` vs `Before & after check`)** | `views.js` uses `3-min voice proof` on Home and `Start 3-min before/after check` in Progress, while `runProof()` header says `Before & after check` | **Fix Immediately (Live)** | Standardize everywhere to **Before & after check (3 min)**. |
| **Developer & clinical jargon in `v23` mockup** | `next-steps-mockup-demo.html` copied internal spec phrases (`log[].dsp`, `AVAudioEngine`, `CoreHaptics`, `Clean-room S24`, `Capacitor iOS`) straight into UI | **Cut & Rewrite Before Porting** | Keep the underlying features (`10s audio demo`, `Voice trend`, `Monthly ease check-in`, `Plain-English Scorecard`), but strip 100% of code/roadmap labels and put plain names first (`Pause & retry` instead of `Cancellation`; `Ease out gently` instead of `Pull-out` with an actual sample phrase). |
| **RPG layer (`Rank E`, `+40 XP`, `[Quest complete]`)** | Core `PRODUCT.md` / `content.js` Solo Leveling framing clashes with stressed adult pre-call mindset (`Rank E` reads like an F/E failing grade) | **Founder Decision Needed** | Decide whether to keep a subtle milestone layer (e.g., `Stage 1` or `Days practiced`) vs retaining `Rank E -> S` (`Solo Leveling` aesthetic from `PRODUCT.md`). |

---

## Plain-Language Legend

- **Zero-Context Blind Test:** Letting someone use the app cold without telling them what it is for, who built it, or what any button means, just like a real stranger downloading it from the App Store.
- **Mental-Model Break:** When an app tells a user one thing (`"Today 0 of 2"` or `"Say your opening line"`) and then does something else (`"1 of 3"`, or hides the opening line in Settings).
- **Code / Spec Leakage:** Internal engineering words (`log[].dsp`, `AVAudioEngine`, `Clean-room S24`, `Capacitor`) accidentally showing up on user-facing buttons or captions.
- **Triage Matrix:** A simple sort list separating urgent bug fixes in the live app from prototype upgrades that need plain-English rewriting before you build them.
