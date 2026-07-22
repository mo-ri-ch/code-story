# Phase 2 — Core Loop Proven (PRD Milestone M2)

**Goal:** prove the pain-then-relief loop generalizes past the first two camps, and build out the systems (badges, glossary) that every remaining camp will lean on.

## Context

Prerequisite: [Phase 1](01-phase1-skeleton.md) complete — timeline mountain, Guide character, glossary mechanism, progress persistence, and Camps 1–2 all working. Full product context: [`../code-story-prd.md`](../code-story-prd.md) — this phase implements PRD §5 Camps 3–4 plus the badge system and glossary called out in §6.

## Tasks

### 1. Camp 3 — The Great Translator (1957, FORTRAN and the compiler)

Per PRD §5:

- Learner builds/types a formula like `X = (A + B) * C` with sliders for A, B, C.
- COMPILE button plays an animation: the one line explodes into ~12 assembly lines, which cascade into binary, which flow into a CPU icon, which outputs the computed answer (using the slider values). Wire up real arithmetic so the answer is correct for whatever A/B/C the learner picked.
- Comparison meter: "You wrote 1 line. The compiler wrote 12 for you."
- Mini-quiz: one tap-to-answer question — "When does the translation happen — while the program runs, or before?" (correct answer: before). Track quiz correctness (first-attempt) somewhere accessible for future analytics — PRD §10 sets a 70% first-attempt target, so the app should at least be capable of recording this locally even if you don't build a reporting UI yet.
- Award "Formula Translator" badge. Tell the learner FORTRAN's name origin (FORmula TRANslation) as part of the story beat.

### 2. Camp 4 — The Language That Built Everything (1972, C and bootstrapping)

Per PRD §5:

- 3-step drag-and-drop puzzle with cards: "Assembly-written C compiler (Compiler Zero)", "New C compiler written in C", "Compile it using Compiler Zero", "Throw away the scaffolding" (note: PRD lists these as illustrative card text — reconcile into a clean, correct 3–4 step sequence that actually tells the bootstrapping story correctly; don't ship an order that's historically muddled).
- **Must have a non-drag input path** — tap-to-select-and-place, or up/down reorder buttons — per PRD §6 accessibility ("no drag-only tasks without a tap alternative").
- Correct order triggers a building-rising / scaffolding-falling animation.
- Explainer tooltip on the chicken-and-egg question ("it happened in steps over time").
- Award "Bootstrapper" badge.

### 3. Badge system (full version)

- Build the actual badge display: a shelf/collection view (could live on the timeline mountain or a dedicated "progress" panel) showing all 9 badge slots, filled in as earned, with badge art/icon + name for each.
- Retrofit Camps 1–2's badges into this shared display if Phase 1 only stubbed it.
- This is purely a display/aggregation layer over the Phase 0 progress store — don't change the storage schema unless something's actually missing.

### 4. Glossary drawer — complete for camps built so far

- Extend the glossary content file with every technical term introduced in Camps 3–4 (compiler, translation, bootstrapping, scaffolding, etc.), each with a kid-friendly one-line definition + physical analogy already established in-app (PRD §9: recipe/meal, pianist/sheet music, scaffolding, family resemblance — reuse these, don't invent new metaphors ad hoc).
- Confirm the drawer mechanism built in Phase 1 scales cleanly — it should, since it's just a content lookup.

### 5. Guide character — extend content

- Add Camp 3–4 story beats (in `src/content/`, same pattern as Camps 1–2), keeping to ≤3 sentences per beat and the sentence-length/tone rules in PRD §9.

## Explicitly out of scope for this phase

- Camps 5–9 (still locked placeholders).
- Full accessibility audit (Phase 3) — but the drag-and-drop task in Camp 4 needs its tap alternative built now, not deferred, since "no drag-only tasks" is a hard requirement, not a polish item.
- Certificate, quiz analytics UI, sound.

## Definition of Done

- [ ] Camp 3 fully playable: sliders adjust values, COMPILE animates correctly, the displayed answer is arithmetically correct for the chosen inputs, quiz question works and records first-attempt correctness, badge awarded.
- [ ] Camp 4 fully playable via **both** drag-and-drop and a non-drag alternative (test both paths), correct-order animation plays, badge awarded.
- [ ] Badge shelf shows all badges earned so far (1–4) correctly after a reload.
- [ ] Glossary covers every technical term used in Camps 1–4.
- [ ] Camp 5 remains locked until Camp 4 is complete; unlock chain (1→2→3→4→5) verified end to end from a fresh `localStorage`.
- [ ] `npm run check` passes.
- [ ] Keyboard-only and touch-only pass on Camps 3–4 specifically (since Camp 4 is the first drag interaction in the app).
