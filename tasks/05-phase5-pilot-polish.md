# Phase 5 — Pilot & Polish (PRD Milestone M5)

**Goal:** the app is feature-complete after Phase 4; this phase is about proving it actually teaches and holds up under real use, then fixing what pilot testing and performance profiling turn up.

## Context

Prerequisite: [Phase 4](04-phase4-into-today.md) complete — all 9 camps playable end to end, certificate working. Full product context: [`../code-story-prd.md`](../code-story-prd.md) — this phase targets the success metrics in §10 and the technical requirements in §8 that haven't been directly verified yet (load time, offline behavior, 60fps).

This phase is unusual: it includes a **human pilot test with real kids** (PRD §10 qualitative metric: 5–10 kids). An AI agent can't run that step — flag it clearly to the user rather than skipping or fabricating results. The AI-executable parts are the performance pass, bug fixes, and instrumentation to _measure_ the metrics; the actual pilot session and its qualitative readout are for the user to run.

## Tasks

### 1. Performance pass (PRD §8)

- Measure initial load time on a throttled connection profile approximating school Wi-Fi; target under 3 seconds.
- Verify each camp lazy-loads (check the network/bundle output — Camp 9's content shouldn't be in the Camp 1 bundle).
- Audit animation frame rate across the heavier animations (Camp 3's cascade, Camp 5's capsule-catch, Camp 6's race, Camp 9's code-draft) — target 60fps, gracefully reduced where not achievable, and confirm `prefers-reduced-motion` (built in Phase 3) still holds.
- Check bundle size and cut obvious bloat (unused deps, duplicate assets).

### 2. Offline behavior (PRD §8, nice-to-have PWA)

- Verify camps work without network after first load (test by loading once, then going offline and continuing the journey).
- If time allows, add a PWA manifest + service worker for installability — explicitly marked nice-to-have in the PRD, don't let it block the rest of this phase.

### 3. Metric instrumentation (to support PRD §10, locally only)

- Ensure the local data needed to evaluate the success metrics is actually capturable from the app's own state, without adding any external analytics/telemetry service (that would violate the no-data-collection rule in PRD §8):
  - Completion rate: can you tell, from `localStorage` across test sessions, whether a learner who finished Camp 1 reached Camp 9?
  - Comprehension: Camp 3/5/6 quiz first-attempt correctness and Camp 9 bug-spotting first-attempt correctness (should already exist from Phases 2 and 4 — verify, don't rebuild).
  - Engagement: can camps-covered-per-session and rough time-to-summit be derived from timestamps already in progress state? Add lightweight timestamps if missing (camp-entered / camp-completed times) — this is the one piece of new instrumentation this phase should add.
- This is instrumentation only — no dashboard needed, just make sure the underlying data exists and is inspectable (e.g. via a debug panel or documented `localStorage` shape) for whoever analyzes the pilot.

### 4. Bug-fix pass

- Full click-through of all 9 camps end to end, on both a touch device/emulator and a keyboard-only pass, fixing anything broken.
- Re-run the Phase 3 accessibility checklist against Camps 8–9 and the certificate view if that wasn't fully closed out in Phase 4.
- Confirm the "Reset journey" settings control (PRD §8) exists and correctly clears all progress/badges/certificate state.

### 5. Human pilot test — flag for the user, don't attempt solo

- PRD §10's qualitative bar: with 5–10 real kids, ≥7/10 can retell the bootstrapping story and the recipe/meal idea in their own words, and can explain the difference between "my computer running code" and "my computer asking another computer a question."
- This requires a human facilitator running sessions with actual children — **an AI agent should not attempt to simulate or fabricate this result.** Deliverable from the AI side is: the app is stable and ready for this test, plus a short, plain-language facilitator script/checklist (what to ask kids afterward, mapped to the PRD's qualitative bar) so the user can run it efficiently.
- After the user runs real sessions and reports findings back, loop back into this phase (or open a Phase 5b) to fix whatever comprehension gaps the pilot surfaces.

## Explicitly out of scope for this phase

- New camp content or features — this phase is verification and fixing, not expansion.
- Any form of simulated/fake pilot data presented as if it came from real children.

## Definition of Done

- [ ] Initial load time measured and under 3 seconds on a throttled/school-Wi-Fi-like profile (document the measurement method and result).
- [ ] Lazy-loading per camp verified via bundle analysis.
- [ ] Animation performance checked across the heaviest camps; reduced-motion path still works.
- [ ] Offline continuation after first load verified.
- [ ] Local data needed for all PRD §10 metrics is confirmed derivable from app state, with any missing timestamps added.
- [ ] Full end-to-end click-through (touch + keyboard) across all 9 camps completed with no dead ends or broken states.
- [ ] "Reset journey" verified to fully clear state.
- [ ] A facilitator script/checklist for the human pilot test is written and handed to the user.
- [ ] `npm run check` and `npm run build` both pass cleanly.
- [ ] Explicit note back to the user: the human pilot test itself, and the go/no-go launch call based on its results, are outstanding and require them (or real test participants), not further AI work.
