# Competitive Teardown & Market Diff: Stamurai & 9 Category Leaders vs. Fluency Rank (Finetune)

> [!NOTE]
> **Compliance & Scope Boundary:** All findings on Stamurai and the 9 benchmarked competitors below come strictly from public sources (Apple iTunes Lookup API, US Apple App Store listings, IAP catalogs, App Privacy nutrition labels, public App Store screenshots, vendor websites and policies, and Reddit/YouTube user reports) plus black-box product review. No third-party App Store binary was downloaded, decrypted, or decompiled. All Fluency Rank facts are verified directly against the live codebase in `c:\Users\Anish\Downloads\fluency-rank` and live GitHub Pages deployment (`https://anishmrao-blr.github.io/fluency-rank/`, `sw.js` `v22`).

---

## Executive Summary

### What This Document Is
A source-cited competitive teardown and architecture diff comparing **Fluency Rank** (titled **Finetune** in [index.html](file:///c:/Users/Anish/Downloads/fluency-rank/index.html) and [manifest.webmanifest](file:///c:/Users/Anish/Downloads/fluency-rank/manifest.webmanifest)) against **Stamurai** (deep dive in Parts 1 to 3) and **9 additional market-leading direct and adjacent apps** (expanded benchmark in Part 4):
- **Ring 1 (5 Direct Stuttering Apps):** Stamurai, StopStutter, DAF Pro, Eloquent (Iyaso), and BeneTalk.
- **Ring 2 (5 Adjacent Speaking-Confidence & Voice Leaders):** Vocal Image, Speeko, Orai, Astound, and Yoodli.

### Why It Matters
Checking US iOS App Store demand across both rings reveals a sharp strategic signal: the 5 direct stuttering apps combined hold **1,103 US iOS ratings**, whereas just the 4 mobile speaking-confidence apps in Ring 2 hold **20,742 US iOS ratings** (nearly 19x larger), and Yoodli reports 1M+ web/enterprise learners. That directly validates your broader positioning in [PRODUCT.md](file:///c:/Users/Anish/Downloads/fluency-rank/PRODUCT.md) (`"Speak with confidence"` for adults who stammer or freeze on calls and meetings), while showing which clinical mechanics (DAF/FAF, live pacing/prosody indicators, short scenario practice) matter without copying the subscription traps and privacy flaws of the category leaders.

### How We Built This Diff
We combined US Apple iTunes Lookup API metadata across 9 iOS apps, US Apple App Store scrapes (exact IAP pricing, App Privacy nutrition labels, and user reviews), `stamurai.com` and `yoodli.ai` product/pricing pages, visual inspection of public App Store screenshots for Stamurai, StopStutter, Eloquent, Speeko, and Vocal Image, Reddit (`r/Stutter`, `r/PublicSpeaking`, `r/VoiceActing`) sentiment, a line-by-line audit of your live ES-module codebase, and a Playwright mobile viewport inspection (`390x844`) of your live `v22` deployment across all 4 tabs and the active Bloom pacer.

### Key Verdict
**Fluency Rank occupies an uncontested white space: calm, zero-account, offline-first daily speaking confidence plus acute 90-second pre-call calm, with honest non-cure framing and zero pause-penalizing AI.**
- **Against Ring 1 (Stuttering apps):** Stamurai leads in 30+ guided techniques, DAF, and live peer calls; StopStutter leads on review score (4.81 stars) via coaching/video libraries, though it relies on aggressive "EX-stutterer" cure framing; DAF Pro proves a \$5.99 one-time hardware-style utility wins lasting loyalty; Eloquent (Iyaso) packages gamified CBT well; BeneTalk (3.79 stars) shows how sudden subscription lock-in alienates users.
- **Against Ring 2 (Speaking-confidence leaders):** Speeko, Orai, Vocal Image, and Astound nail instant delivery scorecards, daily plans, and vocal warmups, **but** Speeko's live App Store screenshot explicitly flags `"Pausing: Not enough"` with red `!` warnings, Vocal Image and Orai declare **Data Used to Track You** on Apple App Privacy labels, and Yoodli trains on Starter/Pro user data unless upgraded to Advanced (\$20/mo annual). None combine **gentle breath regulation, pre-call ritual, easy-onset pacing, and zero-collection local privacy** like Fluency Rank.

| Dimension | Stamurai (Incumbent) | Fluency Rank / Finetune (Your App) | Strategic Takeaway |
| :--- | :--- | :--- | :--- |
| **Core Job** | Full digital speech-therapy curriculum + peer calls + live SLP upsell | 1-tap daily breath + speaking confidence + 90s pre-call reset | Keep your 1-tap adult wedge; do not become a 50-tool encyclopedia |
| **Pricing & Access** | Free trial (7 days), then \$19.99/wk, \$29.99/mo, or \$99.99/yr Gold; \$99.99/mo SLP; \$39.99/mo Accountability | 100% free core, zero paywalls, zero account required | Huge trust advantage; monetize later only on optional native pro/AI packs |
| **Privacy & Trust** | Account login required; collects Name, Email, Phone, User ID, Usage, Crash data; cloud media storage; GA + Facebook tracking on web | 100% local (`localStorage` + `IndexedDB`), offline PWA, zero tracking SDKs | Market "voice clips never leave your phone" aggressively |
| **Audio & Feedback** | Built-in DAF + voice recording + pitch/rate tools; no automated technique grading (users complain they don't know if they do exercises right) | On-device 50ms RMS DSP (`wpm`, `pauses >1s`, `easyOnsetPct` soft-start detector), 38-bar live waveform, same-session Cold vs Paced proof | You beat Stamurai on objective pace/soft-start feedback; add native DAF + real technique demo clips |
| **Clinical Curriculum** | 30+ techniques (Pull Outs, Cancellations, Preparatory Sets, Light Contacts, Easy Onsets, Voluntary Stuttering) + S24 attitude assessment | Strong breathing (6 patterns) + Read aloud + Word warm-up + Practice questions + 8 CBT real-world steps | Add concise technique demos (video/audio models) and Stuttering Modification drills |
| **Retention & Streaks** | Classic streak counter + daily reminders + iOS 15 widget; suffers from Month-1 drop-off and paywall/account bugs | No-guilt 7-day Tide strip, 66-day mosaic, shields, comeback bonuses, adaptive 4-stage generalization ladder | Your no-guilt design solves Breathwork/Stamurai churn; add native iOS widget + local push on Capacitor |

### Next Steps
1. **Close the #1 Stamurai-validated gap first:** Add short "What good sounds like" audio/micro-video demos for each core speaking technique (Stamurai reviews specifically complain about lacking live person demos, and your `TECH_DEMOS` in `js/content.js` are currently text-only).
2. **Make feared-word tailoring unmistakable:** Stamurai users complain that feared words they entered barely show up. Your `personal.js` already weaves feared words into 1 of 3 items, so surface a visible "Tailored to your word: [word]" chip during drills so users *see* the personalization working.
3. **Plan v4 schema & Capacitor native audio early:** Keep shipping PWA polish now, and use the clean-room v4 schema in Part 3 when wrapping in Capacitor for low-latency native DAF, `UNUserNotificationCenter` reminders, CoreHaptics, and iOS WidgetKit support.

---

## Part 1: Public Product, Pricing, Tooling Signals & Market Diff

### 1.1 App Store & Business Snapshot

| Metric / Fact | Stamurai (Observed) | Fluency Rank / Finetune (Observed in Repo) | Source |
| :--- | :--- | :--- | :--- |
| **Legal Entity / Publisher** | Demosthenes Technologies Private Limited (inc. Nov 8, 2019, New Delhi / Gurgaon, India) | Independent product (local PWA on GitHub Pages) | iTunes Lookup API; ZaubaCorp; `CLAUDE.md` |
| **Funding & Backing** | Seed funded (\$457K reported across 2 rounds: Feb 2020, Jun 2021); Google for Startups, Prosus, Accel, Titan Capital, Venture Highway, Social Alpha | Self-funded / indie | App Store description; Tracxn; Tavily Company DB |
| **iOS App Store ID & Version** | `id1488071175` · v2.7.0 (released Feb 18, 2020; last updated Aug 11, 2026) | Web PWA `v22` (`sw.js`), `package.json` v2.0.0 | iTunes Lookup API (`country=us`); `sw.js` |
| **iOS Rating & Size** | 4.67 / 5.0 (displayed 4.7) across 814 US ratings · 169.1 MB · iOS 15.0+ | ~1-2 MB precached PWA (`assets/`, `fonts/`, `js/`) | iTunes Lookup API; App Store US listing |
| **Android Traction** | 4.2 stars (6.92K reviews), 100K+ downloads | Not yet packaged for Play Store | Google Play Store (`com.stamurai.stamurai`) |
| **Pricing & IAP Catalog** | Free download + 7-day free trial.<br>US App Store IAPs:<br>• Gold Weekly: \$19.99<br>• Gold Monthly: \$29.99<br>• Gold Yearly: \$99.99<br>• Website 6-Month plan: \$84.99<br>• Accountability Partner: \$39.99/mo or \$299.99/yr<br>• Speech Therapy (1-on-1): \$29.99/wk or \$99.99/mo (India personal therapy: ₹6,000 for 8 sessions / 1 mo, ₹30,000 for 48 sessions / 3 mo) | Free core, no IAPs, no paywalls (`PRODUCT.md`) | App Store US listing; `stamurai.com/pricing`; `stamurai.com/personal-therapy` |
| **App Privacy Labels (iOS)** | **Linked to You:** Name, Email, Phone Number, User ID, Product Interaction, Crash Data.<br>**Not Linked:** Performance Data.<br>**Accessibility:** Not declared on App Store | No account, no analytics SDK, all audio & logs local (`localStorage` + `IndexedDB`); full WCAG 4.5:1 + `aria-live` + reduced motion | App Store US listing; `PRODUCT.md`; `css/app.css` |

---

### 1.2 Feature & Clinical Surface Diff (MECE Matrix)

Every feature bucket below is mutually exclusive across the full user experience.

| MECE Capability Bucket | Stamurai (`stamurai.com` + App Store + Screenshots) | Fluency Rank (`js/*.js` + `PRODUCT.md`) | Gap Assessment |
| :--- | :--- | :--- | :--- |
| **A. Breathing & Nervous System Prep** | Guided meditation ("coastal breathing"), diaphragmatic breathing, controlled exhalation while speaking, progressive muscle relaxation (PMR). | 6 clinical breath patterns (`sigh` cyclic sighing, `speak` breathe & speak, `box`, `slow` 4-8, `resonance` 6 bpm, `gentle`) + fully custom 4-phase builder; Bloom orb + layered SVG Tide pacer; Web Audio harmonic singing bowls + pink-noise ocean/rain ambient bed + optional `speechSynthesis` voice guide + Wake Lock. | **Fluency Rank leads on craft & sensory calm.** Missing only PMR (low priority). |
| **B. Speech Techniques & Curriculum** | 30+ exercises across **Fluency Shaping** (Easy Onsets, Light Articulatory Contacts, Flexible Rate, Pausing, Slides, Proprioception, Syllable Counting, Slowed Speech) and **Stuttering Modification** (Pull Outs, Preparatory Sets, Cancellations, Voluntary Stuttering), with instructional videos + automated daily plan. | 4 core speaking drills: **Read aloud** (paced word-by-word highlighter, adaptive WPM 70-145), **Word warm-up** (timed letter + category retrieval with spaced repeats), **Practice questions** (extemporaneous answers + answer outline + stall phrases), **Challenge round** (5-question rapid fire at Rank D+). Phonetic articulation cues (`phoneticCue`) for stops/fricatives/vowels. | **Stamurai leads on clinical breadth & instructional media.** Fluency Rank lacks Stuttering Modification drills (Pull Outs, Cancellations, Voluntary Stuttering) and lacks audio/video technique demonstrations. |
| **C. Audio Processing & Feedback** | **Delayed Auditory Feedback (DAF)** toggle right inside reading drills (`Speech Rate` + `DAF` bar visible in Screenshot 2), voice recording + waveform playback to observe disfluencies, and "AI Powered Speech Exercises" marketing tag. Users on App Store still report "no way to know if you are doing the exercises correctly." | Client-side `MediaRecorder` + `AudioContext` AnalyserNode; real-time 38-bar canvas waveform + **real-time Easy Onset meter**; offline 50ms RMS DSP computing `durationSec`, `speakingSec`, `pauses >= 1s`, `wpm`, and `easyOnsetPct` (volume-ramp soft-start detector); rule-based **Voice Scorecard** (`buildClipReview`) + next-drill recommender; multi-speed audio player (`0.85x`/`1.0x`/`1.2x`). **No DAF.** | **Mixed edge:** Fluency Rank's on-device DSP scorecard + live Easy Onset ramp meter are more actionable than passive playback, **but** Stamurai has real-time **DAF** (a proven mechanical fluency tool). |
| **D. Real-World Transfer & CBT** | Counseling/CBT tools added in v2.4.6-2.5.6; "Situation Practice" roleplay exercises; S24 communication-attitude assessment score tracked over time (Screenshot 6). | **I'm about to speak** (90s pre-call sighs + personalized opener), **8 Real-world steps** (`MISSIONS`) with pre-call anxiety prediction (`0-10` + `% chance it goes badly`) vs post-call reality delta, 2-line **Debrief** to stop rumination, 4-stage **Adaptive Generalization Ladder** (`Breath -> Words -> Sentences -> Live`). | **Fluency Rank leads on acute pre-call utility & CBT exposure tracking.** Stamurai leads on attitude scoring (S24). |
| **E. Personalization & Adaptation** | Onboarding quiz captures disorder profile, feared sounds/words, severity, and generates weekly/monthly training plan + estimated timeline. App Store review notes feared words often fail to appear in practice. | Settings customization: user name, up to 12 hard letters, up to 30 feared words (`parseFearedWords`), custom opening line, Work vs Phone contexts, custom passages (15) & custom questions (30). `personal.js` injects name/feared words into ~1/3 of drills; `drills.js` adapts `WPM` rung (`up`/`down` counters) and `weak` letter weights. | **Parity on engine, Stamurai leads on Day-1 onboarding.** Fluency Rank hides personalization inside Settings instead of a lightweight Day-1 setup, though its weaving engine is more reliable when configured. |
| **F. Community & Live SLP Coaching** | **Moderated Group Video Calls** multiple times daily (8:30 AM, 11:30 AM, 8:00 PM, 9:30 PM, Fri-Sat 9:30 PM, Tue Support Group) hosted via external **Google Meet** links; **1-on-1 Live SLP Therapy** + Account Manager (\$99.99/mo US or ₹6K-30K packages). | **Zero community or live marketplace** (intentional solo practice). Includes a **14-day plain-text SLP summary export** (`summaryText()`) to hand to an external therapist. | **Stamurai's largest structural moat.** Live group calls solve the "I don't stutter alone" problem. Fluency Rank intentionally avoids live ops/marketplace complexity. |
| **G. Retention, Gamification & Reminders** | Daily streak counter with flame icon (Screenshot 1), XP/points, locked sequential day modules (`05, 06, 07, 08, 09` with padlocks in Screenshot 3), push notifications, and **iOS 15 Home Screen Widget**. | No-guilt 7-day Tide strip (half/full bars, no red miss marks), 66-day practice mosaic, 2 Streak Shields, Comeback bonus (`+25 XP`), Solo Leveling Ranks (`E` to `S`), 5 stats, Milestone Titles, `[Quest complete]` System voice, `.ics` Calendar reminder export + Home "Due today" nudge. | **Fluency Rank leads on healthy adult motivation.** Stamurai relies on streak pressure and locked day gates; Stamurai leads on native iOS widget + real push alerts. |
| **H. Privacy, Offline & Monetization** | Account-gated (`api.stamurai.com`), sync errors reported after phone resets ("credentials associated with another user's account"), Apple IAP + Stripe web checkout, 7-day trial paywall locks most exercises. | 100% offline cache-first service worker (`sw.js`), zero accounts required, JSON export/import backup, optional `window.claude` remote sync stub, zero paywalls. | **Fluency Rank leads overwhelmingly on reliability and trust.** |

---

### 1.3 Publicly Disclosed Tooling & Stack Signals

This table strictly separates **observed facts** from **informed inferences** and **unknowns** (since the compiled iOS binary was not inspected).

| Layer | Stamurai Signal | Fluency Rank / Finetune (Verified) | Confidence / Source |
| :--- | :--- | :--- | :--- |
| **Website Frontend** | Next.js (`next-head-count` meta tags, `/_next/static/images/` paths) + Tailwind CSS | Vanilla HTML + CSS (`css/app.css`, zero build step) | **Observed** [`stamurai.com` HTML metadata; Tavily tech profile] |
| **Backend & Database** | Node.js, MongoDB, Redis, Docker, Kubernetes, Git; API subdomain `api.stamurai.com`; US servers for EEA transfers | None (pure client-side `localStorage` + `IndexedDB` + optional `window.claude` stub) | **Observed** [`stamurai.com/privacy-policy`; Tavily company tech stack; Gurgaon React/MERN engineer profiles on LinkedIn] |
| **Mobile App Framework** | Cross-platform JS/React ecosystem hiring (React.js, Redux, Tailwind/ChakraUI, MERN full-stack engineers at Stamurai) + 169.1 MB iOS binary + synchronized iOS/Android v2.7.0 / Aug 11, 2026 release notes ("Updated core libraries and services", "Improved Google Sign-In") | Vanilla ES Modules (`<script type="module">`) + Service Worker (`sw.js`), planned **Capacitor** iOS wrapper | **Inferred (React Native)** from hiring/team profiles + synchronized cross-platform release cadence + bundle size; exact native audio bridges **Unknown** without binary access |
| **Auth & Identity** | Email/Phone + Google Sign-In + Facebook Login (`stamurai.com/auth`) | None (device-local; optional `window.claude` host bridge) | **Observed** [Play Store Aug 2026 notes; Privacy Policy; App Privacy] |
| **Payments & Subscriptions** | Apple StoreKit IAP (iOS), Google Play Billing (Android), **Stripe** ("Secure checkout with Stripe" on web pricing), Branch/deep links (`dxyo.app.link` / `dxyo.test-app.link`) | None currently | **Observed** [`stamurai.com/pricing`; `stamurai.com` app store links; App Store IAP list] |
| **Live Video / Group Calls** | **Google Meet** (and Google Meet / Zoom for 1-on-1 SLP calls), scheduled in-app with link revealed 10 min prior | None (solo + optional real-world missions) | **Observed** [`stamurai.com/sessions`; `stamurai.com/personal-therapy`] |
| **Analytics & Attribution** | Google Analytics, Facebook Business Manager / Pixel (`facebook-domain-verification`), Branch (`dxyo.app.link`), Crash/Performance diagnostics | None (planned opt-in only) | **Observed** [`stamurai.com/privacy-policy`; HTML meta tags; App Store Privacy] |
| **Audio / DAF Engine** | Real-time microphone capture + low-latency DAF feedback + waveform visualizer | Web `MediaRecorder` + `AudioContext` `AnalyserNode` + Web Audio synthesized bowls/pink noise + `speechSynthesis` | **Observed** [App Store description & Screenshot 2; `js/recorder.js`; `js/audio.js`] |

---

### 1.4 User Sentiment & Churn Triggers (`r/Stutter` + App Store + YouTube)

| Sentiment Theme | Concrete Evidence & Source | What It Means for Fluency Rank |
| :--- | :--- | :--- |
| **What Users Praise in Stamurai** | 1. **Structured education & breadth:** "Deals with stammering, introduction, why it happens, various techniques" (`stamurai.com`); "learns the techniques... stretch, onset, meditation, DAF" (`r/Stutter`).<br>2. **Daily group video calls:** "Best way to branch working on techniques with real-world experiences... talking to people you don't know" (YouTube review, `r/Stutter`).<br>3. **Privacy & convenience vs clinic:** Useful for 9-to-5 adults who cannot visit an in-person SLP. | Adults want **structured daily micro-habits** and **safe exposure to real speaking pressure**, not just solo reading. |
| **Complaint 1: Paywall & Entitlement Bugs** | US App Store 1-star reviews: users paid \$99.99 Gold and still hit the purchase loop ("already bought" yet locked out), or lost access after a phone reset ("credentials associated with another user's account"). | **Never gate core practice behind fragile account-locked paywalls.** Keep core free and local-first; if adding IAPs later via StoreKit 2, bind entitlements cleanly to Apple receipts without mandatory social login lockouts. |
| **Complaint 2: "Am I Doing This Right?" Blind Spot** | US App Store review ("Good but could be better"): *"there is no way to know if you are doing the exercises correctly. A demo with a video of a live person would have been helpful."* | Your `TECH_DEMOS` text + `Easy onset` meter already partially solve this, **but** adding short 10-15 second real-voice audio/video demos per technique is a huge win. |
| **Complaint 3: Fake / Weak Personalization** | Same App Store review: *"Although the app claims to tailor the exercises to your feared words... the majority of the practice words are words I do not have a problem with even after I have already set my feared sounds."* | Make Fluency Rank's personalization **explicit and unmistakable** on the drill card itself (highlight the user's feared word or hard sound inside the prompt). |
| **Complaint 4: Month-1 Drop-Off & Solo Plateau** | `r/Stutter` threads ("tried Stamurai for 6 months, didn't notice a difference"; "month 1 motivation cliff; it's all on you"). | Same-session **Before & After Proof** (`runProof`) and **Weekly Re-record** (`runReeval`) directly counter the "I don't feel any change" plateau by letting users hear their own voice shift. |
| **Complaint 5: Auto-Lock Cuts Off Meditation** | YouTube reviewer noted screen auto-lock stops guided meditation audio mid-session after 30 seconds. | You already solved this cleanly in `js/breath.js` using `navigator.wakeLock.request('screen')`. Keep native Wake Lock / idle-timer disable in Capacitor too. |

---

## Part 2: UX, Design & User-Flow Diff (Black-Box)

### 2.1 Visual & Design System Comparison (Live `v22` Mobile Verification at `390x844`)

Comparing Stamurai's 6 public App Store screenshots against your live `v22` deployment at [anishmrao-blr.github.io/fluency-rank](https://anishmrao-blr.github.io/fluency-rank/) inspected at mobile viewport `390x844` (Home, Breathe, Speak, Progress, and the active `I'm about to speak` Bloom pacer):

| Visual Dimension | Stamurai (Observed in App Store Screens 1-6) | Fluency Rank `v22` (Observed Live at `390x844` + `css/app.css`) | Design Verdict |
| :--- | :--- | :--- | :--- |
| **Palette & Mood** | Warm cream/peach (`#FFF6F0`-style ground), coral-salmon CTAs, soft orange icons, dark brown text (`#3D251E`-style), flat cartoon vector avatars. | **Modified Sanctuary Voice:** Sage-alabaster (`#F5F5F2`) planning shell shifting into Deep Pine Night (`#0E1815` to `#0A1210`) during active breathing/recording, paired with Deep Pine Teal (`#154C4A`) and Seafoam (`#1E7E74` / `#9CD8D0`). Zero cartoon mascots; cohesive matte risograph prints (`assets/art-*.jpg`) with slow SVG motion layers. | **Fluency Rank looks dramatically more adult, bespoke, and calming** than Stamurai's Duolingo-like peach/cartoon aesthetic, and well above earlier pre-v20 builds (`docs/screens/*.png`). |
| **Typography & Hierarchy** | Rounded geometric sans; mixed text sizes; typos visible in App Store screenshots ("Flexible Rate Intoduction", "Sylable Counting Practice", "Flexibe Rate Practice"). | Bundled `Plus Jakarta Sans` (5-step Dynamic Type scale + `tabular-nums`) with `Barlow Condensed` strictly in the leveling layer (`Rank E`, active Bloom countdown `5`). Zero clipping or overflow observed at `390x844`. | **Fluency Rank has cleaner typographic discipline and editorial polish.** |
| **Home Screen Composition** | Streak flame + avatar at top, "Continue Your Practice..." hero card with circular `%` ring, 6-icon horizontal progress dots (check, chat, headphones, padlock, chat, headphones), big coral CTA. | Fits cleanly inside a single `390x844` mobile screen with zero scrolling: `Today` + gear icon, 7-day circular Tide strip (`THIS WEEK 0 OF 5`), Deep Pine mountain/water risograph **Daily voice session** card with crisp white CTA, warm terracotta concentric-wave **I'm about to speak** card (`90 SECONDS · PRE-CALL`), and 2-up bottom chips (`Low energy? Short version`, `3-min voice proof`). | **Fluency Rank wins first-screen clarity and zero-scroll focus.** One tiny live polish detail: on the `I'm about to speak` card, the trailing word `"aloud."` crosses over bright cream ring highlights, slightly lowering contrast on that word; widening the dark scrim on `.relief-card` fixes it. |
| **Active Drill & Pacer Canvas** | Clean white reading text on light ground with highlighted active words, bottom floating sheet holding `Speech Rate`, large red Stop button, `DAF (Off)` toggle, and vertical bar waveform (`Screenshot 2`). | **Bloom Pacer (observed live):** Full-screen dark aurora gradient, glowing translucent teal orb + concentric rings, big white `5` countdown, `Out, slowly` prompt, top pills (`Rain on`, `Orb view`, `Sound on`), and thumb-zone `End` button. **Read aloud:** Frosted dark glass (`glass-panel`), paced word highlighting, 38-bar canvas waveform, and live Easy Onset meter. | **Fluency Rank's Bloom pacer feels noticeably more serene and tactile.** Stamurai's floating bottom pill dock (`Speech Rate` + `DAF`) remains a strong ergonomic reference for live reading controls. |
| **Tools & Library Grid** | 2-row icon tile grid (`Breathing`, `Meditation`, `Sounds`, `Reading`, `Progressive Muscle...`, `Diaphragmatic Breathing`) below a motivational quote hero card (`Screenshot 5`). | **Breathe tab (fits 1 viewport at `390x844`):** `1 min | 3 min | 5 min` pill selector + 2x2 risograph goal grid (`Calm now`, `Before speaking`, `Focus`, `Wind down`) + collapsible `All techniques & custom +`. **Speak tab (fits 1 viewport):** Topographic wave **Read aloud** hero card + 2-col `Word warm-up` / `Practice questions` pair + `Real-world steps · 0 of 8` progress card + collapsible step list. | **Fluency Rank avoids "cardocalypse" clutter** completely while keeping every primary action above the fold on mobile. |
| **Progress & Charts** | Bar chart of S24 attitude scores over dates (`08 Jun` to `18 Jul`) with "A decrease in score is an indicator of progress" (`Screenshot 6`). | Hexagonal `Rank E` card, 4-stage `ADAPTIVE JOURNEY` ladder (`Breath -> Words -> Sentences -> Live`) with `Building baseline` badge and `Record a Read aloud` CTA, 2x2 KPI grid, Weekly activity dots, Titles, 5 skill bars, 66-day Mosaic, Then-and-Now audio players, CBT Prediction vs Reality stats, and SLP Summary box. | **Fluency Rank's Progress tab is far richer**, though stacking 9 sections vertically makes it long below the fold; collapsing older logs/titles would sharpen scanability. |
| **Runtime & Asset Hygiene** | Account-gated; iOS reviews report IAP/sync errors and crashes fixed across minor releases. | Zero JS runtime errors and zero broken `/fluency-rank/` assets on live Playwright load. One minor console 404 for root `/favicon.ico` (GitHub Pages looks at domain root unless `<link rel="icon" href="icons/icon-180.png">` is added in `index.html`). | **Live PWA is production-clean** aside from adding a `<link rel="icon">` fallback in `index.html`. |

---

### 2.2 Flow-by-Flow UX Diff

| User Flow | Stamurai Flow (Black-Box) | Fluency Rank Flow (Codebase) | Friction / Opportunity |
| :--- | :--- | :--- | :--- |
| **1. Onboarding & Time-to-First-Speak** | Multi-step quiz (disorder questions, severity, feared sounds/words, estimated timeline) -> Account creation -> 7-day trial paywall -> Day 1 plan. **High setup time, high paywall drop-off.** | Boot intro orb ("Take a breath" / tap to skip) -> Immediate Home screen -> **1 tap** to "Start daily session" or "I'm about to speak" or "3-min voice proof". **Zero login, ~2s to speaking.** | Fluency Rank wins Time-to-First-Speak decisively. **Opportunity:** Add an optional 30-second "Personalize your drills" card after the first completed session (name, contexts, 3 feared words) so users get tailoring without Day-1 friction. |
| **2. Daily Guided Flow** | Sequential locked days (`Day 05`, `06`, `07` locked with padlocks in Screenshot 3). Each day mixes 2-3 min intro video + interactive task (e.g., syllable counting, modelling, reading). | `SESSION()` rotates `[breath (1m), read/raid/cold (daily rotation), cold question]` automatically (~5 min); `SHORT()` runs `[breath, raid30]` for low-energy days. Everything is unlocked; Challenge round unlocks at Rank D. | Stamurai's sequential padlock tree enforces curriculum order; Fluency Rank's rotation + Low-energy mode prevents burnout. Add a lightweight **"Today's technique tip"** (15s audio/visual cue) at the start of `SESSION()`. |
| **3. Live Exercise Controls** | Inside reading drill: `Speech Rate` selector + `Record` + `DAF (Off/On)` toggle in a tidy bottom sheet. | Inside `runRead`: pre-drill WPM slider (`60-150 wpm`) + `Record & read` vs `Start reading (no mic)`; during drill: word highlighter + canvas waveform + Easy Onset ramp bar. **No in-drill speed adjuster or DAF toggle.** | Adding an in-session speed toggle (`-10 / +10 wpm`) and future DAF toggle inside a clean bottom dock during `runRead` would match Stamurai's best ergonomic touch. |
| **4. Progress & Proof** | Tracks daily streak, points, and repeated **S24** subjective attitude assessments. No side-by-side baseline vs current voice comparison highlighted in marketing. | **Same-session Cold vs Paced proof** (`runProof`), **Weekly re-record** (`runReeval`), **Then-and-Now dual audio player** in Progress, plus **4 objective DSP metrics** (`speakingSec`, `pauses >1s`, `wpm`, `easyOnsetPct`) and CBT Prediction vs Reality delta. | **Clear Fluency Rank differentiator.** Surface a compact "Latest Voice Shift" summary pill near the top of Progress when `proofDone` is true. |
| **5. Account & Paywall Friction** | Account required; cloud sync errors and IAP restore failures appear in top US App Store reviews. | Zero accounts, zero paywalls, full JSON backup export/import + IndexedDB storage meter in Settings. | Protect this trust moat. Even in Capacitor iOS, keep core practice **usable offline with zero sign-in**. |
| **6. Clinical / Therapist Bridge** | Sells its own 1-on-1 SLP coaching (`$99.99/mo`) and Account Manager directly inside the Therapist tab. | Generates a **14-day plain-text SLP summary** (`summaryText()`) with practice days, self-rated fluency average, pace target, hard letters, CBT anxiety deltas, and debrief notes for the user's *own* therapist. | Smart positioning: instead of competing to hire SLPs, make Fluency Rank the **best companion app SLPs recommend to clients** (consider adding a "Share PDF / Print summary" alongside Copy). |

---

### 2.3 High-Impact UX Upgrades for Fluency Rank (Respecting `PRODUCT.md`)

1. **Add Real Technique Audio/Visual Micro-Demos (Fixes Stamurai's #1 Content Complaint):**
   Replace or supplement the text-only `TECH_DEMOS` in `js/content.js` with optional 8-to-12 second bundled audio clips (pre-recorded native speaker demonstrating Easy Onset, Light Contact, and Pacing at 90 WPM) playable right inside the drill setup and "Am I doing it right?" drawer.
2. **Surface Active Personalization Badges During Drills:**
   When `personal.js` injects a user's `fearedWords` or `hard` letters into `runRead`, `runRaid`, or `runCold`, display a quiet seafoam pill (e.g., `Tailored · includes "schedule"` or `Focus sound · B`) so users immediately feel the adaptation Stamurai promised and missed.
3. **Add a 15-Second "First-Turn Scenario Opener" inside "I'm about to speak":**
   Keep the 3 sighs + opening line flow (`runRitual`), and allow quick-switching the opener between 3 saved context presets (`Work standup`, `Phone call / appointment`, `Pushback / Q&A`) directly on the pre-call screen instead of burying opener editing inside Settings.
4. **Integrate an Optional 10-Item Confidence / Avoidance Check-In (Clean-Room Attitude Tracker):**
   Borrow the *clinical benefit* of Stamurai's S24 chart (Screenshot 6) without copying S24's copyrighted items: add a brief optional monthly 5-question "Speaking Avoidance & Ease" check-in (e.g., how often you avoided words, avoided calls, or felt physical tension) plotted alongside objective `easyOnsetPct` and CBT anxiety deltas.

---

## Part 3: Clean-Room Schema & Architecture Gap Check

### 3.1 Fluency Rank Current Schema Inventory (Verified in Code)

| Storage Layer | Key / Store | Current Fields / Structure | Lifecycle & Validation |
| :--- | :--- | :--- | :--- |
| **`localStorage`** | `fluency-rank:v2` (schema `v:3`) | **Gamification:** `xp`, `stats` (`breath`, `pace`, `retrieval`, `composure`, `resilience`), `streak`, `best`, `shields`, `lastDay`, `comeback`, `titles[]`, `bosses`, `weekAward`.<br>**Personalization:** `userName`, `hard` (letters), `fearedWords[]` (max 30), `contexts[]` (`work`, `phone`), `customPassages[]` (max 15), `customQuestions[]` (max 30), `opener`, `energy`, `weak{}` (letter weights).<br>**Options:** `showSkeleton`, `hideClock`, `sound`, `ambient`, `voice`, `breathMins`, `pacerStyle` (`bloom`/`tide`), `customBreath`, `plan`, `reminder`.<br>**Progress & Audio Meta:** `proofDone`, `proofColdId`, `proofPacedId`, `proofColdRate`, `proofPacedRate`, `proofColdMeta`, `proofPacedMeta`, `lastReeval`, `reevalId`, `reevalRate`, `reevalMeta`, `lastReview`, `rung`, `up`, `down`, `coldSecs`, `started`, `days{}` (max 400), `log[]` (max 300), `daily`, `updatedAt`. | Validated and clamped on every read by `sanitize()` in `js/state.js`. All XP/stat updates route through `award()` in `js/rules.js`. |
| **`IndexedDB`** | `fluency-rank-clips` / store `clips` | `{ id, createdAt, kind ('drill' \| 'proof-cold' \| 'proof-paced' \| 'reeval'), durationMs, bytes, blob, mimeType, wpm, pauses, speakingSec, ticks[], meta }` | `drill` clips auto-pruned after 14 days (`pruneExpiredClips`); baseline/reeval clips retained until manually deleted (`js/recorder.js`). |
| **Static Catalog** | `js/content.js` | `RANKS`, `XP`, `PATTERNS` (6), `BREATH_GOALS` (4), `PHRASES` (10), `PASSAGES` (8), `QUESTIONS` (28), `STALL` (7), `LETTERS` (22), `CATS` (10), `MISSIONS` (8), `TWISTS` (6), `ANCHORS` (5), `TECH_CHECKS`, `TECH_DEMOS`. | Zero-network static ES exports; fully precached in `sw.js`. |

---

### 3.2 Clean-Room Domain Schema Comparison & Gaps

To match or beat Stamurai's *functional capability* without copying any proprietary code or breaking `PRODUCT.md`, here are the 7 clean-room domain modules and what Fluency Rank needs in a backward-compatible **`v:4` schema**.

| Domain Module | Needed for Full-Featured Stuttering App | Fluency Rank `v:3` Status | Clean-Room `v:4` Schema Addition (Proposed) |
| :--- | :--- | :--- | :--- |
| **1. Onboarding & Trigger Profile** | Age group / speaking contexts, primary stutter triggers (phone, names, intros, time pressure), optional post-session setup flag. | **Partial:** has `contexts`, `hard`, `fearedWords`, `userName`, `opener`, but no `onboarded` state or trigger/preset openers. | `onboarded: boolean`, `openers: { work: string, phone: string, custom: string }`, `triggers: string[]` (e.g. `['names', 'phone', 'time_pressure']`). |
| **2. Structured Technique Curriculum & Media** | Multi-technique library covering both Fluency Shaping and Stuttering Modification, mastery status, audio/video demo refs. | **Partial:** strong breath patterns (`PATTERNS`) and `TECH_CHECKS`/`TECH_DEMOS` text only; no Stuttering Modification drills (Pull Outs, Cancellations, Voluntary Stuttering) and no mastery tracking. | Static catalog `TECHNIQUES` with `{ id, family: 'shaping' \| 'modification' \| 'breath', title, cue, audioDemoUrl?, durationSec }`; state field `techMastery: Record<string, { attempts: number, lastScore: number, lastAt: number }>`. |
| **3. Real-Time Audio Engine (DAF / FAF / Metronome)** | Delayed Auditory Feedback (`delayMs`, `gain`, `enabled`), optional pitch shift (`semitones`), acoustic safety limiter, wired headphone check. | **Missing:** `recorder.js` only records + computes post-hoc/live RMS waveform and Easy Onset ramp; no real-time pass-through DSP. | `audioTools: { dafOn: boolean, dafDelayMs: number (40..200), dafMix: number (0..1), metronomeBpm: number (60..140) }`. Requires Capacitor native `AVAudioEngine` for <15ms hardware latency (Web Audio `getUserMedia` pass-through has excessive iOS Safari latency/echo). |
| **4. Acoustic Trends & Attitude Check-Ins** | Longitudinal tracking of objective metrics (`wpm`, `easyOnsetPct`, `pauses`) AND periodic communication-attitude / avoidance scores (clean-room equivalent of S24). | **Partial:** `proofColdMeta`/`reevalMeta` store snapshots, but `log[]` entries for `read`/`cold` do **not** persist `wpm` or `easyOnsetPct` inside each log item, so you cannot plot an acoustic trend line yet! No avoidance check-in. | Add optional `dsp: { wpm, pauses, easyOnsetPct, speakingSec } \| null` onto `log[]` items in `sanitize()`; add `checkins: Array<{ date: string, avoidance: number, tension: number, ease: number }>` (capped at 52 entries). |
| **5. Personalized Feared-Word Bank** | Per-word difficulty & mastery tracking (not just a flat string array) so conquered feared words fade and stubborn ones resurface. | **Partial:** `fearedWords` is a flat `string[]` (max 30); only `weak{}` tracks single letters `A-Z`! | Keep `fearedWords: string[]` for backward compatibility, or add `wordStats: Record<string, { reps: number, lastSmooth: number, weight: number }>` so feared *words* get the same spaced-repetition loop as `weak` letters. |
| **6. Entitlements & Native Sync (Capacitor Ready)** | Receipt/entitlement state (`free` vs optional `pro_pack`), local-first cloud backup status, migration version. | **Minimal:** `window.claude` stub only (`initDb()`), no entitlement object. | Defer monetization per `PRODUCT.md`, or reserve `entitlement: { tier: 'free' \| 'pro', source: 'local' \| 'storekit', expiresAt: number \| null }`. Keep 100% of core drills unlocked on `'free'`. |
| **7. Community & Live SLP Marketplace** | Room schedules, WebRTC/Meet join links, therapist booking, moderation, HIPAA/GDPR clinical records. | **None (Intentional Non-Goal).** | **Skip.** Conflicts with `PRODUCT.md` ("everything stays on the device", zero account, solo/companion positioning). Keep `summaryText()` SLP export instead. |

#### Clean-Room `v:4` State Extension (Backward-Compatible with `sanitize()`)
Every field below defaults safely in `fresh()` and clamps cleanly in `sanitize(o)` so existing `fluency-rank:v2` saves upgrade automatically with zero data loss:

```js
// Clean-room v4 extension fields to merge into js/state.js -> fresh() & sanitize()
const V4_DEFAULTS = {
  v: 4,
  onboarded: false,
  triggers: [], // max 6 from ['names', 'phone', 'meetings', 'time_pressure', 'authority', 'reading']
  openers: {
    work: 'Hi everyone, thanks for joining. Let me start with the headline.',
    phone: 'Hello, my name is... and I am calling about...',
    pushback: 'That is a fair point. Let me explain my thinking.'
  },
  audioTools: {
    dafOn: false,
    dafDelayMs: 65,      // clamped 40..200 ms (50-70ms is standard conversational DAF)
    metronomeBpm: 90     // clamped 60..140
  },
  wordStats: {},         // { [word]: { reps: 0..999, weight: 1..5, lastAt: timestamp } }
  techMastery: {},       // { [techId]: { attempts: 0..999, lastScore: 1..5, lastAt: timestamp } }
  checkins: []           // max 52 items: { date, avoidance: 1..5, tension: 1..5, ease: 1..5 }
};
```

---

### 3.3 Architecture & Tooling Decisions for iOS App Store Launch (Capacitor)

When wrapping Fluency Rank in Capacitor (`PRODUCT.md` Step 7), Stamurai's bugs and App Privacy disclosures reveal the exact architectural traps to avoid:

| Native Capability | How Stamurai Handles It (Public Signals) | Recommended Clean-Room Stack for Fluency Rank (Capacitor iOS) |
| :--- | :--- | :--- |
| **Low-Latency Audio & DAF** | Native mobile audio pipeline inside 169 MB binary; headphone-based DAF (`50-70ms` typical) + recording. | Write a small custom Capacitor Swift plugin wrapping **`AVAudioEngine`** (`inputNode` -> `AVAudioUnitDelay` -> `mainMixerNode`) with wired/Bluetooth route detection (`AVAudioSessionCategoryPlayAndRecord` + `.allowBluetooth`), **not** Web Audio `getUserMedia` pass-through (which introduces uncontrollable Safari buffer lag and acoustic feedback). |
| **Reminders & Auto-Lock** | Native push notifications (`Push Notifications` in Privacy Policy) + iOS 15 WidgetKit widget; older versions suffered screen auto-lock cutting off meditation audio. | Use **`@capacitor/local-notifications`** (`UNUserNotificationCenter`) so reminders work 100% offline with zero push server or user account, plus **WidgetKit** App Group shared JSON for the 7-day Tide strip widget. Keep Wake Lock (`UIApplication.shared.isIdleTimerDisabled`) active during Breath & Drills. |
| **Haptics** | Standard native UI feedback. | **`@capacitor/haptics`** (`CoreHaptics`) for subtle inhale/exhale phase ticks so users can breathe eyes-closed even with sound muted. |
| **Subscriptions / IAP (If Added Later)** | Apple StoreKit + Stripe web checkout; App Store reviews document severe account-mismatch lockouts (`"credentials associated with another user's account"`). | Use **Apple StoreKit 2 directly** (or **RevenueCat** strictly in anonymous App User ID mode). Never tie Apple IAP entitlements to mandatory Facebook/Google logins; `Transaction.currentEntitlements` restores natively across device resets. |
| **Telemetry & Privacy Nutrition Label** | Collects Name, Email, Phone, User ID, Usage Data, Crash Data, plus web GA/Facebook Pixel. | Ship with **Data Not Collected** (or minimal anonymous crash logs only via opt-in). In Health & Wellness, a zero-collection Apple Privacy badge is a major conversion differentiator over Stamurai. |

---

### 3.4 Prioritized Build / Defer / Skip Roadmap

Scores use the `Priority · Anchor + concrete signal [source]` format from your Playbook.

| Priority & Bucket | Feature / Change | Rationale (`Priority · Anchor + concrete signal [source]`) |
| :--- | :--- | :--- |
| **P0 · Build Now (PWA)** | **10s Technique Audio Demos + Visual Technique Drawer** | **High** · Fixes Stamurai's #1 clinical UX complaint (*"no way to know if you are doing the exercises correctly"* [US App Store review]) while upgrading your text-only `TECH_DEMOS` (`js/content.js`) with zero backend cost. |
| **P0 · Build Now (PWA)** | **Save DSP `wpm` + `easyOnsetPct` into `log[]` + Surface "Tailored" Badge** | **High** · Directly refutes Stamurai's complaint that feared words feel ignored [US App Store review] and unlocks longitudinal pace/soft-start charts from your existing `recorder.js` DSP. |
| **P1 · Build Now (PWA)** | **Stuttering Modification Drills (Pull-Outs, Cancellations, Voluntary Stuttering) + Context Presets in `runRitual`** | **Medium-High** · Closes the clinical breadth gap vs Stamurai's combined protocol (`stamurai.com/therapy-protocol`) without cluttering Home, and upgrades your 90s pre-call reset (`js/drills.js`). |
| **P1 · Build Now (PWA)** | **Monthly 3-Question Avoidance & Tension Check-In + `wordStats` Spaced Repeats** | **Medium-High** · Clean-room equivalent to Stamurai's S24 attitude chart (Screenshot 6) and upgrades flat `fearedWords` (`js/personal.js`) into adaptive word mastery. |
| **P2 · Defer to Capacitor iOS** | **Native `AVAudioEngine` DAF Tool (`40-200ms`), Offline `UNUserNotificationCenter`, CoreHaptics & Tide Widget** | **High on Native** · DAF is Stamurai's marquee hardware-like tool (Screenshot 2 & FAQ), and iOS 15 widgets drive daily return; both require native iOS APIs unavailable cleanly in Safari PWA (`PRODUCT.md`). |
| **Skip (Intentional Non-Goal)** | **Moderated Group Video Calls, 1-on-1 SLP Marketplace, Mandatory Accounts, Streak-Guilt Locks** | **Skip** · Requires live ops, moderation, payments, and user accounts, destroying your local-only privacy moat and violating `PRODUCT.md`. Keep `summaryText()` SLP export instead. |

---

## Part 4: Expanded Market-Leader Teardown & Cross-App Diff (10 Apps)

### 4.1 Full Market Scorecard (Ring 1 Direct + Ring 2 Adjacent Leaders)

All iOS metrics below are verified from the US Apple iTunes Lookup API and US Apple App Store listings captured on November 29, 2026.

| App & Ring | US iOS Rating (Count) | Latest Version & Update | Size & Min iOS | Pricing & IAP Structure | Apple App Privacy Posture |
| :--- | :---: | :--- | :--- | :--- | :--- |
| **Ring 1: Direct Stuttering** | | | | | |
| **Stamurai** (`id1488071175`) | 4.67 (814) | v2.7.0 (Aug 2026) | 169.1 MB · iOS 15.0 | Free + 7d trial; Gold \$19.99/wk, \$29.99/mo, \$99.99/yr; SLP \$99.99/mo; Accountability \$39.99/mo | **Linked:** Name, Email, Phone, User ID, Usage, Crash |
| **StopStutter** (`id6502597917`) | 4.81 (123) | v6.8 (Oct 2026) | 137.8 MB · iOS 15.0 | Free + \$29 to \$99/mo or \$229 to \$799/yr; 5 Therapy Sessions \$444.99 | **Linked:** Physical Address, Email, Name, Photos/Videos, Audio Data |
| **DAF Pro** (`id491299921`) | 4.46 (98) | v4.11.0 (Oct 2026) | 4.7 MB · iOS 17.0 | **\$5.99 one-time** (paid upfront, zero subscription) | **Not Linked:** Usage Data, Crash Data (no PII) |
| **Eloquent (Iyaso)** (`id6499461752`) | 4.72 (39) | v4.1.3 (Mar 2026) | 127.3 MB · iOS 15.1 | Free + Unlimited access IAPs (\$39.00 / \$79.00 / \$119.00) | **Linked:** Name, Email Address |
| **BeneTalk** (`id1550997118`) | 3.79 (29) | v2.15 (Aug 2024) | 31.0 MB · iOS 13.0 | Free + "Fair Price" \$2.99 to \$39.99/mo; Premium \$7.99/mo or \$48.99/yr | **Not Linked:** Coarse Location, User ID, Device ID, Diagnostics |
| **Ring 2: Adjacent Leaders** | | | | | |
| **Vocal Image** (`id1535324205`) | 4.49 (10,881) | v8.67.0 (Nov 2026) | 238.1 MB · iOS 17.0 | Free + \$7.99/wk, \$12.99 to \$19.99/mo, \$39.99 to \$129.99/yr | **Tracks You:** Identifiers; **Linked:** User ID; **Not Linked:** Audio, Email, Purchases |
| **Speeko** (`id1071468459`) | 4.71 (4,782) | v5.4.3 (Oct 2026) | 109.2 MB · iOS 18.2 | Free + \$24.99/mo, \$79.99 to \$99.99/yr | **Linked (Ads & Analytics):** Email, Name, Device ID, User ID, Purchases, Ad Data |
| **Orai** (`id1203178170`) | 4.61 (3,754) | v3.25.28 (Oct 2026) | 380.5 MB · iOS 16.6 | Free + \$12.99/mo, \$49.99/yr, \$99.99 Lifetime | **Tracks You:** Usage Data; **Linked:** Email, Name, Audio Data, Usage |
| **Astound** (`id1253443132`) | 4.71 (1,325) | v1.4.1 (Nov 2026) | 65.0 MB · iOS 18.6 | Free + \$12.99/mo, \$59.99/6-mo, \$79.99/yr | **Not Linked:** Usage Data only (cleanest privacy in Ring 2) |
| **Yoodli** (`yoodli.ai`) | Web/Desktop only (1M+ learners) | Active (2026) | No iOS/Android app | Starter \$0 (5 lifetime roleplays); Pro \$8/mo annual (\$11/mo); Advanced \$20/mo annual (\$28/mo); Enterprise ~\$600/user/yr | Starter & Pro allow AI training on session data; Advanced excludes data from training |
| **Fluency Rank (Yours)** | PWA `v22` | Live Nov 2026 | ~1 to 2 MB PWA | Free core, zero paywalls, zero accounts | **Zero collection:** all logs (`localStorage`) & audio (`IndexedDB`) stay on device |

---

### 4.2 Ring 1 Diff: Direct Stuttering Apps vs. Fluency Rank

| Competitor | Core Edge & Strength | Real Flaw / User Backlash | Strategic Lesson for Fluency Rank |
| :--- | :--- | :--- | :--- |
| **StopStutter** (`id6502597917`) | Highest rating in Ring 1 (4.81 stars, 123 ratings); packs Lee Lovett's books, masterclass videos, affirmation tool, and free community speech-club meetings into one hub (`App Store reviews`). | Heavy "Neuroscience Method" and "EX-stutterers" cure framing (`App Store description`), \$229 to \$799/yr upsells, and collects Physical Address, Email, Name, Photos/Videos, and Audio Data linked to identity. | **Never compete on cure claims.** Your honest `"Practice, not therapy"` posture (`PRODUCT.md`) differentiates cleanly for adults burned by cure promises. Borrow only the structured daily affirmation/mindset card concept if kept grounded. |
| **DAF Pro** (`id491299921`) | **4.7 MB** single-purpose utility sold for **\$5.99 one-time**; call-center review praises 55ms delay stopping phone stumbles immediately (`App Store review`). Minimalist non-PII privacy label. | Hardware-like single tool with zero habit loop, no breathwork, no exposure ladder; 1-star review notes loud audio feedback buzzing if misconfigured without headphones (`App Store review`). | **Validates two moves:** (1) adding low-latency native DAF (`40-200ms`) with strict headphone detection when you wrap in Capacitor; (2) fair one-time or transparent pro-pack pricing vs \$99/yr subscriptions. |
| **Eloquent (Iyaso)** (`id6499461752`) | Closest modern competitor in design feel: dark forest-green palette (`#1A3B2B`-style) with gold outline borders (`Eloquent-1.jpg`), gamified XP/scrolls, CBT anxiety modules, AI scenario simulations (`iyaso.ai`), and cites pilot metrics (54% SSI-4 fluency, 34% S24 confidence). | Small scale (39 US ratings), account-gated (`Name` + `Email` linked), heavy social proof claims on onboarding (`"#1 App to Overcome Stuttering"`), and 10K+ Android downloads vs Stamurai's 100K+. | **Watch Eloquent closely.** It shares your dark-green adult tone and CBT framing. Your clear edges over Eloquent are zero-login local privacy, real-time Easy Onset ramp DSP (`recorder.js`), and pre-call `"I'm about to speak"` urgency. |
| **BeneTalk** (`id1550997118`) | Built by people who stutter; real-time pace feedback + audio chat rooms + sliding "Fair Price" tiers (\$2.99 to \$39.99/mo). | Lowest rating in Ring 1 (**3.79 stars**); iOS app appears unmaintained since Aug 2024 (`v2.15`); top US review blasts bait-and-switch subscription lock-in after an update (`App Store review`). | **Never lock previously free features behind a surprise update paywall.** Keep your core drills permanently free as promised in `PRODUCT.md`. |

---

### 4.3 Ring 2 Diff: Adjacent Speaking-Confidence Leaders vs. Fluency Rank

| Competitor | What Scale Leaders Nail | Verified Flaws & Trust Gaps | What to Borrow vs. Avoid |
| :--- | :--- | :--- | :--- |
| **Vocal Image** (`id1535324205`, 10,881 ratings) | Massive acquisition engine (Instagram ads + "4 million+ users" social proof), crisp "Freeze before speaking -> Confidence 84% / Clarity 92%" pitch, daily mixed plan, and interactive AI roleplay (`VocalImage-1/2.jpg`). | Aggressive \$7.99/wk to \$129.99/yr paywall matrix; declares **Data Used to Track You**; top US App Store review mocks repetitive/awkward video coach scripts (`"track suit lady"`). | **Borrow:** Clear hero positioning (`"Tired of replaying a conversation in your head, then freezing?"`) and 2-turn conversational roleplay cards.<br>**Avoid:** Weekly subscription traps, cross-app ad tracking, and canned cheesy coach videos. |
| **Speeko** (`id1071468459`, 4,782 ratings) | Apple App of the Day; multi-metric post-speech scorecard (`Pace`, `Eloquence / Fillers`, `Pausing`, `Intonation`, `Articulation`, `Word Choice` in `Speeko-2.png`), impromptu/interview prompts, celebrity Roger Love course. | **Pause-Penalty Trap:** `Speeko-2.png` explicitly flags `"Pausing: Not enough"` and `"55 fillers"` with red `!` alerts. Links Email, Name, Device ID, and Ad Data to Advertising/Marketing. Reviews note repetitive breathing tips before drills. | **Borrow:** Adding a single clean **Pitch / Energy variety** indicator alongside Pace and Soft Starts.<br>**Avoid:** Never score calm pauses as errors for people who stammer (your `recorder.js` already treats pauses neutrally). |
| **Orai** (`id1203178170`, 3,754 ratings) | 380.5 MB feature-rich public speaking rehearsal tool with instant transcript + scorecard + web/desktop companion + \$99.99 Lifetime option alongside \$49.99/yr. | **Data Used to Track You** + Audio Data linked to identity; top US review reports clunky UI, broken iPhone widgets, and streaks failing to register after completing 3 to 4 exercises. | **Borrow:** Offering a fair **Lifetime** option if you ever monetize native iOS.<br>**Avoid:** Fragile cloud streak counters (test local `rollDay()`/`award()` strictly via unit tests, which you already do). |
| **Astound** (`id1253443132`, 1,325 ratings) | Refreshing non-patronizing angle: rejects `"just talk slower"` advice and focuses on daily voice clarity, articulation, pitch, and breath ("King George VI" exercises). **Cleanest privacy in Ring 2** (`Data Not Linked`). | Still young (`v1.4.1`, minor crash mentions in reviews); lacks stuttering-specific modification techniques, feared-word weaving, or CBT exposure ladders. | **Validate your stance:** Astound proves a clean, non-tracking iOS voice app can hit 4.71 stars across 1,300+ ratings without creepy ad trackers. |
| **Yoodli** (`yoodli.ai`, 1M+ learners) | **Category best at unscripted multi-persona AI roleplay** and live Zoom/Teams/Meet private nudges; clean freemium (5 free roleplays, no credit card). | **No iOS or Android app** (`The Orator 2026 review`). Pivoted to \$600/user/yr enterprise sales teams. Trains AI on Starter/Pro user recordings unless paying \$20/mo Advanced. Judges *what* you said over vocal/stammer mechanics. | **Borrow:** A lightweight **2-turn pre-call Q&A prompt** (e.g., an imagined follow-up question after your opener) running 100% locally via scripted/on-device prompts.<br>**Avoid:** Cloud audio ingestion for model training. |

---

### 4.4 MECE 10-App Capability & White-Space Matrix

Legend: **Strong** = dedicated core capability | **Partial** = basic or secondary | **Weak / No** = absent or undermined by flaws.

| Battleground | Fluency Rank (`v22`) | Stamurai | StopStutter | DAF Pro | Eloquent | BeneTalk | Vocal Image | Speeko | Orai | Astound | Yoodli |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1. 90s Pre-Call Calm Ritual** | **Strong** | Partial | No | Partial (DAF) | Partial | No | Partial | No | No | Partial | No |
| **2. Clinical Breathwork & Pacer** | **Strong** | Strong | Partial | No | Partial | Partial | Partial | Partial | No | Strong | No |
| **3. Fluency Shaping + Modification** | Partial | **Strong** | Partial | No | **Strong** | Partial | No | No | No | No | No |
| **4. Real-Time DAF / FAF Audio** | No (P2 iOS) | **Strong** | No | **Strong** | No | No | No | No | No | No | No |
| **5. On-Device Voice Scorecard** | **Strong** | Partial | No | No | Partial | Partial | Strong (Cloud) | Strong (Cloud) | Strong (Cloud) | Partial | Strong (Cloud) |
| **6. Interactive Roleplay / Q&A** | Partial (`cold`) | Partial | Partial | No | Strong | No | **Strong** | Partial | Partial | No | **Strong** |
| **7. Zero-Account Local Privacy** | **Strong** | No | No | **Strong** | No | Partial | No | No | No | Strong | No |
| **8. Zero-Guilt Retention Design** | **Strong** | No | No | N/A | Partial | Partial | No | Partial | No | Partial | N/A |
| **9. Honest Non-Cure Framing** | **Strong** | Strong | **No (Cure)** | Strong | Partial | Strong | Strong | Strong | Strong | Strong | Strong |

**The White Space Proof:** Every high-scale app in Ring 2 requires cloud voice uploads, tracks usage/ads, or penalizes hesitant pauses, while every deep app in Ring 1 (except the bare-bones \$5.99 DAF Pro utility) demands an account and pushes \$50 to \$799/yr subscriptions. **Nobody owns "zero-account, offline-first, adult speaking confidence + pre-call calm + gentle easy-onset feedback" on mobile.**

---

### 4.5 Cross-App Visual & UX Pattern Synthesis (Observed from Public Screenshots)

Comparing screenshots of **StopStutter**, **Eloquent**, **Speeko**, **Vocal Image**, **Stamurai**, and **Fluency Rank `v22`**:

1. **StopStutter (`stopstutter-1/2.jpg`):** Bright cyan/teal and off-white backgrounds paired with stock photos of smiling people on beanbags (`"Overcome Stuttering"`). Feels like an online coaching course funnel rather than a calm daily instrument.
2. **Eloquent (`eloquent-1/2.jpg`):** Deep forest green (`#18392B`-style) with thin gold outlines, emoji bullet icons, and dark-green CTA bars (`"Speech Coaching for Stuttering"`). Closest in maturity to Fluency Rank, though still uses emojis and onboarding stat-brag screens (`"75% users moved to a lower stuttering level"`).
3. **Speeko (`speeko-1/2.png`):** Sky-blue hero gradients, celebrity portrait (Roger Love), Duolingo-like blue speech-bubble mascots, and clean white scorecard list rows with colored circular icons + red `!` warning flags (`Pace: Fast`, `Eloquence: 55 fillers`, `Pausing: Not enough`).
4. **Vocal Image (`vocalimage-1/2.jpg`):** High-contrast black/white/yellow highlighter typography (`"Speak so people listen."`), floating metric badges (`Confidence 84%`, `Clarity 92%`) over studio photography, and a chat-bubble + glowing mic-ring UI for `"Job interview"` roleplay.
5. **Fluency Rank `v22` (`390x844` live):** Beats all five on visual restraint and cohesive art direction. Using custom matte risograph prints (`art-*.jpg`), sage-alabaster planning vs Deep Pine Night pacer mode, and zero mascots/emojis makes it feel like a refined editorial studio rather than a therapy clinic or ad-funnel app.

---

### 4.6 Schema & Roadmap Deltas from the Expanded Market

The 9-app scan adds four specific, lightweight deltas to the Stamurai-only roadmap in Part 3.4:

| Incremental Addition | Inspired By (Source) | Clean-Room `v:4` / Capacitor Implementation |
| :--- | :--- | :--- |
| **1. Optional Pitch / Energy Variety Signal (Without Pause Penalties)** | **Speeko** (`Intonation: Dynamic` in `Speeko-2.png`) + **Astound** (`pitch & clarity`) | Add a purely descriptive RMS-variance / fundamental-frequency (`F0`) range indicator (`vocalRangeHz` or `energySpread`) inside `recorder.js` (`analyzeFrames` / `AudioContext` autocorrelation) as an *informative* row in `buildClipReview()`, keeping pauses penalty-free. |
| **2. Offline 2-Turn Pre-Call Scenario Openers** | **Yoodli** & **Vocal Image** (`Job interview` chat turn in `vocalimage-2.jpg`) | Inside `runRitual` ("I'm about to speak") or `runCold`, add an optional 2-beat scripted prompt: (1) You say your context opener -> (2) App displays a realistic pushback line (e.g., *"Can you summarize that in 15 seconds?"* or *"What is your date of birth?"*) for a 20s follow-up response. Zero LLM API needed. |
| **3. Frequency-Altered Feedback (FAF) Alongside DAF** | **DAF Pro** (`id491299921`) + **Stamurai FAQ** (`FAF half-octave pitch shift`) | Extend `audioTools` in `v:4` schema with `fafSemitones: 0` (clamped `-6..+6`) alongside `dafDelayMs`, wired into the future Capacitor `AVAudioEngine` plugin (`AVAudioUnitTimePitch`). |
| **4. Fair One-Time / Transparent Pricing Benchmark** | **DAF Pro** (\$5.99 one-time), **Orai** (\$99.99 Lifetime), **BeneTalk** (subscription backlash) | When Step 7 monetization is designed, keep all core drills + pre-call calm **free forever** (preventing BeneTalk-style 1-star backlash), and consider a transparent one-time Pro Pack unlock or honest Lifetime option instead of weekly \$7.99 to \$19.99 subscription traps. |

---

## Plain-Language Legend

- **Black-Box Teardown:** Studying a competitor strictly from the outside (public website, App Store listings, screenshots, privacy policies, and user reviews) without touching or opening their software code.
- **Clean-Room Schema:** Designing your own original database structure from scratch to support needed user capabilities, without copying any competitor's internal names or files.
- **White Space:** A clear, valuable slice of user demand where no strong competitor currently delivers a complete, trustworthy solution.
- **DAF (Delayed Auditory Feedback):** An audio tool that plays your own voice back into your headphones a fraction of a second late (typically 50 to 70 milliseconds). This triggers the brain's "choral speech" effect and often reduces stuttering immediately while practicing.
- **FAF (Frequency-Altered Auditory Feedback):** An audio tool that shifts the pitch of your voice slightly up or down in your headphones in real time, producing a similar fluency-aiding effect to DAF without forcing a slower speaking rate.
- **Fluency Shaping vs. Stuttering Modification:** The two main schools of speech therapy. *Fluency Shaping* trains how you start and pace every word (like Easy Onset and slower vowel stretching). *Stuttering Modification* trains how to stay relaxed and glide *through* a block when it happens (Pull Outs, Cancellations, Preparatory Sets) while reducing fear.
- **Easy Onset (`easyOnsetPct`):** Starting a word by letting breath flow gently before turning on your vocal cords, rather than clamping the throat shut and forcing the sound out. Your `js/recorder.js` measures this by checking whether volume ramps up smoothly or spikes abruptly.
- **Pause-Penalty Trap:** A common flaw in generic public-speaking AI apps (like Speeko) that flag silent pauses as mistakes, which punishes people who stammer for using healthy breathing pauses.
- **Prosody / Pitch Variance:** Natural rise and fall in voice tone and volume (avoiding flat monotone delivery while staying relaxed).
- **Subscription Dark Pattern:** Pricing structures (such as \$7.99 to \$19.99 weekly trials or hidden auto-renewals) that drive short-term revenue but trigger 1-star reviews and refund backlash.
- **S24 Scale & SSI-4:** Two standard clinical speech-therapy measures. *SSI-4* measures physical stuttering frequency and duration; *S24* is a 24-question survey measuring how a speaker *feels* about communicating (avoidance, fear, attitude).
- **LocalStorage vs. IndexedDB:** Two private storage spaces inside the user's browser/phone. `localStorage` holds small text settings and logs (`fluency-rank:v2`); `IndexedDB` holds large binary files like your recorded voice clips (`fluency-rank-clips`).
- **Capacitor:** A lightweight wrapper that packages your existing HTML/JS web app into a real Apple App Store iOS app and lets you call native iPhone features (like Apple's fast audio engine for DAF, lock-screen widgets, vibrations, and offline notifications).
- **StoreKit 2 / RevenueCat:** Apple's native system (and a popular helper service) for handling App Store subscriptions and restoring purchases reliably across phone resets without forcing users to create a social login.
