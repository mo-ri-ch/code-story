# Phase 3 — History Complete (PRD Milestone M3)

**Goal:** finish the historical arc (Camps 5–7) and bring the whole app up to the accessibility bar promised in the PRD, not just the newest camps.

## Context

Prerequisite: [Phase 2](02-phase2-core-loop.md) complete — Camps 1–4 playable, badge system and glossary working across them. Full product context: [`../code-story-prd.md`](../code-story-prd.md) — this phase implements PRD §5 Camps 5–7 and the accessibility requirements in §6.

## Tasks

### 1. Camp 5 — Run Anywhere (1995, Java and the virtual machine)

Per PRD §5:

- Learner compiles a Java snippet (one button) into a "bytecode capsule," then drags the same capsule onto three devices (PC, Mac, phone). Each device's JVM "catches" it and shows a different-looking machine code translation; all three print "Hello!".
- **Non-drag alternative required** (tap-to-send-to-device, per PRD §6).
- Contrast mode: dragging/sending a raw machine-code file instead works on only one device, errors on the other two — this is the point (illustrates the portability problem Java solved).
- Award "World Traveler" badge.

### 2. Camp 6 — The Live Performer (1991, Python and interpreters)

Per PRD §5:

- Split-screen race: left = compiled program (translate-once animation, then runs fast, e.g. 10 quick laps); right = interpreted program (a reader character re-reads each line every lap, slower, but learner can edit code mid-race and see it apply on the very next lap).
- Learner does both actions: edits the interpreted side live, and triggers a recompile on the compiled side (which must stop and recompile before resuming — make that cost visible, it's the whole lesson).
- End with the fixed takeaway card: "Compiled = faster to run. Interpreted = faster to change. Neither is 'better' — they're different tools."
- Award "Live Performer" badge.

### 3. Camp 7 — The Family Tree

Per PRD §5:

- Tree starts with only Machine Code and Assembly filled in. Learner drags language cards (FORTRAN, LISP, COBOL, C, C++, Java, Python, JavaScript) onto correct generation slots; correct placement grows a branch + leaf animation.
- **Non-drag alternative required.**
- Two trick cards, both must be handled as genuine discussion beats, not throwaway text: JavaScript ("not Java's child — the name was marketing") and CPython ("the player is C; the music isn't — Python code never becomes C").
- Bridge line at the end sets up Camp 8 (talking to other computers) — Camp 8 itself stays locked/placeholder in this phase, that's fine.
- Award "Historian" badge.

### 4. Accessibility pass (applies to the WHOLE app, Camps 1–7)

Go through every camp built so far (Phase 1's Camps 1–2 included) against PRD §6 and §8's checklist, not just Camps 5–7:

- Full keyboard navigation on every interactive element, with visible focus states.
- Captions/text equivalents on all animations (a learner who can't see or process the animation should still get the information via text).
- Color-blind-safe palette — verify with a simulator, not by eye, across all camps built so far.
- Every drag interaction has a working tap/click alternative (audit Camp 4 and the new Camps 5 and 7 together).
- Text is resizable without breaking layout (test at 150–200% browser zoom).
- Screen-reader labels on all controls — do a pass with a screen reader (NVDA/VoiceOver/whatever's available) on at least Camps 1, 4, 5, 6, 7 (representative sample covering each interaction pattern: toggle, drag, split-screen race, tree-build).
- `prefers-reduced-motion` actually suppresses/reduces the flashier animations (bootstrapping tower, translation cascades, capsule-catching, race laps) — verify by toggling the OS setting, not just checking the CSS exists.
- Fix anything found; this is a real audit with fixes, not a checklist to rubber-stamp.

## Explicitly out of scope for this phase

- Camps 8–9, certificate, sound design, quiz analytics UI.
- New feature work unrelated to accessibility — this phase's second half is remediation, not expansion.

## Definition of Done

- [ ] Camps 5, 6, 7 fully playable end to end (including non-drag alternatives), badges awarded, unlock chain verified 1→2→...→7 from a fresh `localStorage`.
- [ ] Camp 6's takeaway card appears with the exact intended message after both required learner actions are performed.
- [ ] Camp 7's two trick cards are implemented as real discussion moments (not just decorative), and correct/incorrect placement feedback works for all 8 language cards.
- [ ] Accessibility audit performed and documented (a short written note of what was checked and what was fixed is fine — doesn't need to be fancy) across Camps 1–7.
- [ ] Keyboard-only full playthrough of Camps 1–7 succeeds with no dead ends.
- [ ] Screen-reader spot check passes on the representative camps listed above.
- [ ] `prefers-reduced-motion` verified to actually reduce motion, not just declared in CSS.
- [ ] `npm run check` passes.
