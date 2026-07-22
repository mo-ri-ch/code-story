# Phase 1 — Skeleton (PRD Milestone M1)

**Goal:** the app's spine — timeline mountain navigation, progress bar, and the first two playable camps.

## Context

Prerequisite: [Phase 0](00-project-setup.md) must be complete (app shell, progress persistence, design tokens all working). Full product context: [`../code-story-prd.md`](../code-story-prd.md) — this phase implements PRD §5 Camps 1–2 and the shared navigation chrome described in §5 intro and §6.

The core mechanic to protect in every camp: **pain moment (brief, ≤30s of tedium) → historical invention delivered → fun task with the new power** (PRD §6). Don't streamline this away for either camp.

## Tasks

### 1. Timeline mountain (the main dashboard)

- A single persistent view showing all 9 camps as points along a mountain-shaped path the learner climbs.
- Camps unlock strictly in order for v1 (PRD §5: "linear for v1"). Camp N is only enterable once Camp N-1 is marked complete in the progress store (Phase 0 gave you this API).
- Visually communicate: locked camps (greyed/locked icon), current/available camp (highlighted), completed camps (badge shown).
- A persistent progress bar/visual that grows the "tower of abstraction" under the learner's feet as they climb (PRD §5 intro) — this can be simple for now (e.g. a stack of labeled blocks: Machine Code, Assembly, ... appearing as camps complete) as long as it's visually present; it'll gain more camps in later phases.
- Only Camps 1–9 slots need to exist as nodes on the mountain now, but only Camps 1 and 2 need real content behind them — Camps 3–9 should render as "locked" placeholders.

### 2. Guide character ("Bit")

- Build the reusable Guide component now — every camp uses it (PRD §6).
- Renders ≤3 short sentences at a time, in the app's established tone (PRD §9).
- Story text must be skippable (a "skip"/"next" control); interactive tasks are never skippable.
- Keep the character's dialogue content for Camps 1–2 in `src/content/`, not hardcoded in components, so later phases can add more without touching the component.

### 3. Glossary drawer (minimal version)

- Any tappable term opens a kid-friendly one-line definition + analogy (PRD §6).
- Full term list will grow over the project; for this phase, wire up the mechanism and populate it with the terms Camps 1–2 actually use (e.g. "binary," "byte," "CPU," "switch," "bit"). Store definitions in `src/content/glossary.ts` (or similar) as a simple keyed map so later phases just add entries.

### 4. Camp 1 — The Switch Room (1940s, machine code)

Per PRD §5:

- 8-switch panel (toggle buttons representing 1s/0s), touch- and click-friendly, keyboard operable (space/enter to toggle, arrow keys to move focus — no drag-only interaction, PRD §6 accessibility).
- Correct 8-bit pattern lights a letter on a fake CRT screen. Use real ASCII (PRD §12 recommendation: real ASCII builds trust since kids can verify it).
- Mission: spell "HI" via two correct byte patterns, with a reference card showing the patterns (task is deliberately "careful copying").
- **Pain moment:** after success, ask the learner to spell their own name. After 1–2 letters, Bit interrupts with the scripted line about doing this 50,000 times in 1949 → transitions to camp completion / Camp 2 unlock.
- Award "Switch Flipper" badge on completion.

### 5. Camp 2 — Names for Numbers (1950s, assembly)

Per PRD §5:

- 5×5 grid kitchen with a visual robot. Instruction palette: `MOV RIGHT`, `MOV UP`, `GRAB`, `DROP` (add `MOV LEFT`/`MOV DOWN` as needed for the egg mission's actual path — PRD lists the palette illustratively, not exhaustively; use judgment to make the ~6-instruction egg mission work).
- Side panel shows the binary each instruction becomes as it runs, animating the translation live.
- Mission: fetch an egg, drop it in the bowl (~6 instructions).
- **Pain moment:** next "mission" is a ~25-instruction sandwich task — show the full instruction list scrolling (learner does not have to complete it), then Bit's line about wanting one line to mean many steps → sets up Camp 3 (which is locked/placeholder in this phase, that's fine).
- Award "Assembler" badge on completion.

### 6. Badge system (minimal)

- Full badge _display_ system (e.g. a badge shelf) can wait for Phase 2, but Camps 1–2 need to actually award and persist their badges via the Phase 0 progress store now.

## Explicitly out of scope for this phase

- Camps 3–9 content (locked placeholders only).
- Certificate, quiz mechanic, full glossary term set, sound design — later phases or open questions.
- Full accessibility pass (dedicated in Phase 3) — but do build keyboard operability and ARIA labels for what you touch now; don't accrue debt you'll have to redo.

## Definition of Done

- [ ] From a fresh `localStorage`, a learner can land on the timeline mountain, see Camp 1 unlocked and Camps 2–9 locked.
- [ ] Camp 1 is fully playable end-to-end: switches work by click/tap AND keyboard, correct patterns light letters, "HI" mission completes, pain moment plays, badge is awarded, Camp 2 unlocks.
- [ ] Camp 2 is fully playable end-to-end: instructions can be composed from the palette, binary translation animates, egg-in-bowl mission completes, sandwich pain moment plays, badge is awarded.
- [ ] Reloading the page mid-journey (after Camp 1 complete) restores state correctly — Camp 1 shows complete, Camp 2 available, badge shelf/progress reflects it.
- [ ] Guide character delivers all Camp 1–2 story beats in ≤3-sentence chunks, skippable.
- [ ] At least the terms Camps 1–2 use are tappable and open correct glossary definitions.
- [ ] `npm run check` passes.
- [ ] Manually tested on a touch device or touch emulation, and via keyboard-only navigation, for both camps.
