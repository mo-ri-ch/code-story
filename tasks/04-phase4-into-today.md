# Phase 4 — Into Today (PRD Milestone M4)

**Goal:** land the two camps that bring the story up to the present (APIs, AI coding tools), build the "check it yourself" mechanic that's the whole point of Camp 9, and ship the summit certificate.

## Context

Prerequisite: [Phase 3](03-phase3-history-complete.md) complete — Camps 1–7 fully playable and accessible. Full product context: [`../code-story-prd.md`](../code-story-prd.md) — this phase implements PRD §5 Camps 8–9 and the certificate described at the end of §5. Pay close attention to PRD §6's "Responsible-AI messaging" note and §7 — Camp 9's AI is **simulated**, never a real API call.

## Tasks

### 1. Camp 8 — Computers Talking to Computers (1990s–2000s, internet and REST APIs)

Per PRD §5:

- Pain moment first: the learner's on-screen app needs today's weather but has no way to know it — a dead-end "???" card, with Bit's "your computer can't invent the answer" line.
- **Ask task:** learner picks a question card ("What's the weather in Kochi?"), presses ASK. Animate an envelope crossing a network map from device to server, server "waking up," fetching, and replying with an envelope containing simple structured data (e.g. `{"city": "Kochi", "temp": "31°C"}`), which populates a card on screen. This is a **scripted/fake response** — no real network call (PRD §7).
- **Send task:** learner submits a name + score to a "leaderboard" — introduces sending data, not just requesting it. PRD §7 is explicit: store nothing beyond the local session, this is not a real leaderboard and must not persist or transmit anywhere.
- Explainer diagram: Device A → request → Device B → response → Device A, plus the tooltip distinguishing "how does my one computer run code" from "how do two computers talk to each other."
- Award "Messenger" badge.
- Open question flagged in PRD §12: weather vs. a simpler "game scoreboard" example may land better for younger kids. Default to the PRD's weather example unless you have reason to switch; note the alternative in a code comment or content file if you want to leave the door open, but don't build two parallel versions.

### 2. Camp 9 — The New Helper (today, AI coding tools)

Per PRD §5, this is the most narratively load-bearing camp — build it carefully:

- Callback pain moment: re-show the ~25-line assembly "sandwich" mission from Camp 2, scrolling past, with Bit's "what if you could just SAY what you wanted?" line.
- Learner types or picks from example chips a plain-English instruction (e.g. "Make the robot count from 1 to 5") into a chat-style box, presses GO.
- Animation: an AI character reads the sentence and drafts a short, real-looking code snippet on screen, which then runs the Camp-2 grid-robot doing the described task. This is entirely **scripted content, not a live AI call** (PRD §7) — build a small bank of pre-authored request→snippet→behavior mappings covering the example chips plus reasonable free-text variants, with a sensible fallback for unrecognized input (map to the nearest example rather than trying to be a general NL parser).
- **Critical, non-skippable mechanic:** after the code runs, prompt "The AI's code ran — but does it do exactly what you meant? Read it and check." At least one scripted attempt must contain a deliberate, spottable bug (PRD's example: counts 1 to 4 instead of 1 to 5). The learner must actively compare request vs. result and flag whether it's correct before the camp can be marked complete — this cannot be skipped or auto-passed (PRD §6: "Every AI-generated result is paired with a 'check it yourself' moment before the camp is marked complete").
- Track first-attempt bug-spotting success the same way Camp 3's quiz tracks first-attempt correctness (PRD §10 target: ≥70%) — same local tracking pattern, no new infrastructure needed.
- Explainer tooltip: the AI didn't skip earlier steps; its code still compiles/interprets like everything else in the journey — only who writes the first draft changed.
- Tone check against PRD §12's recommendation: frame positively ("you're the pilot, the AI is the co-pilot"), not warning-heavy — but the check-yourself gate itself is still mandatory, don't soften it into an obviously-skippable formality.
- Award "Co-Pilot" badge (final/summit badge).

### 3. Summit certificate

- On reaching the summit (Camp 9 complete), show a shareable/printable "Tower of Abstraction" certificate: every badge earned + the full stack from switches to today's AI tools, plus the learner's self-chosen display name (already supported by the Phase 0 progress schema).
- Downloadable as an image at minimum (PRD §6). PRD §12 raises print stylesheet as an open question — a basic print stylesheet is low-cost to add and directly useful for a classroom setting described in PRD §3, so include one unless it turns out to meaningfully complicate the layout.
- No personal data beyond the self-chosen name, and it's stored locally only (PRD §8).

## Explicitly out of scope for this phase

- Sound design (open question, PRD §12 — skip unless trivial to add muted-by-default with a mute control; don't block this phase on it).
- Classroom/teacher mode, real accounts, real AI calls, real network calls — all still explicitly out of scope per PRD §7.

## Definition of Done

- [ ] Camp 8 fully playable: Ask flow and Send flow both work, both are clearly scripted/local (verify via devtools Network tab — zero requests), badge awarded.
- [ ] Camp 9 fully playable: at least one example produces correct code/behavior and at least one produces the planted bug; the check-yourself gate cannot be bypassed without the learner making an explicit judgment; badge awarded.
- [ ] Reaching Camp 9 completion generates the certificate with correct badges, name, and full stack visualization, downloadable as an image.
- [ ] Full playthrough Camp 1 → certificate works end to end from a fresh `localStorage`.
- [ ] Confirmed via Network tab that the entire app — across all 9 camps — makes zero external network requests during a full playthrough.
- [ ] Camp 9's bug-spotting mechanic and Camp 3's quiz both write first-attempt-correctness data somewhere locally inspectable (for later comprehension-rate analysis per PRD §10).
- [ ] `npm run check` passes.
- [ ] Accessibility basics (keyboard, ARIA, non-drag alt where relevant, reduced-motion) applied to Camps 8–9 and the certificate view, consistent with the Phase 3 standard.
