# Code Story — Task Breakdown

Source of truth for scope/tone/copy: [`../code-story-prd.md`](../code-story-prd.md). These phase files translate it into buildable work. Each file is meant to be handed to an AI coding agent **on its own**, one phase at a time, in order.

Every phase file is self-contained: it restates the context it needs, lists concrete tasks, and ends with a Definition of Done. Skim the PRD once yourself first; the agent doing the phase only needs the phase file plus the PRD for tone/copy reference.

## Phase order

| File                                                           | Maps to PRD                           | Delivers                                                                               |
| -------------------------------------------------------------- | ------------------------------------- | -------------------------------------------------------------------------------------- |
| [00-project-setup.md](00-project-setup.md)                     | (prerequisite, not in PRD milestones) | Repo scaffold, stack, folder structure, shared primitives                              |
| [01-phase1-skeleton.md](01-phase1-skeleton.md)                 | M1                                    | Dashboard shell, timeline mountain, camp nav, progress persistence, Camps 1–2 playable |
| [02-phase2-core-loop.md](02-phase2-core-loop.md)               | M2                                    | Camps 3–4, badge system, Guide character, glossary drawer                              |
| [03-phase3-history-complete.md](03-phase3-history-complete.md) | M3                                    | Camps 5–7, accessibility pass                                                          |
| [04-phase4-into-today.md](04-phase4-into-today.md)             | M4                                    | Camps 8–9, "check it yourself" bug-spotting mechanic, certificate                      |
| [05-phase5-pilot-polish.md](05-phase5-pilot-polish.md)         | M5                                    | Pilot fixes, performance pass, launch readiness                                        |

## Rules that apply to every phase

- **No real backend calls.** All "compilation," "server responses," and "AI drafting" are simulated/scripted animations per PRD §7. Never wire up live network requests or a real AI API.
- **No account system.** Progress lives in `localStorage` only (PRD §8).
- **Accessibility is not deferred to the end** — build keyboard nav, ARIA labels, and `prefers-reduced-motion` support as each interactive task is built, even though the dedicated a11y _pass_ is Phase 3. Retrofitting is more expensive than building it in.
- **Copy tone:** ≤15-word sentences, one idea per sentence, analogy before jargon, every technical term glossary-tappable. See PRD §9.
- **Each camp = pain moment → historical invention → task with new power.** Don't cut the pain moment to save time; it's the core mechanic (PRD §6).
- Reference PRD section numbers in commit messages / PR descriptions where useful, e.g. "Camp 3 (PRD §5, Camp 3)".

## How to hand off a phase

1. Confirm the previous phase's Definition of Done is actually met (run it, don't just read the diff).
2. Give the agent the phase file's contents plus the PRD.
3. After the agent finishes, verify against that phase's Definition of Done before starting the next phase — phases assume prior ones are solid (e.g. Phase 2's badge system assumes Phase 1's progress persistence works).
