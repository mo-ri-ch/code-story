# Code Story — How Humans Taught Machines

Interactive dashboard teaching kids 10–15 the history of programming, from flipping switches to AI coding assistants. Product spec: [code-story-prd.md](code-story-prd.md). Build plan, phase by phase: [tasks/](tasks/).

## Stack

React + TypeScript + Vite. No backend — all "compilation," "server responses," and "AI drafting" in the app are simulated animations (see PRD §7). State lives in `localStorage` only.

- Lint: [oxlint](https://oxc.rs) (`npm run lint`)
- Format: Prettier (`npm run format`, `npm run format:check`)
- Tests: Vitest + Testing Library (`npm run test`, `npm run test:watch`)
- Typecheck: `npm run typecheck`
- Everything at once: `npm run check`

## Project structure

```
src/
  camps/         # one folder per camp (added phase by phase, see tasks/)
  components/    # shared UI: Guide character, GlossaryTerm, ProgressBar, Badge, etc.
  state/         # progress store (localStorage-backed) and other app state
  content/       # copy/story text, glossary definitions, quiz questions — kept out of render code
  lib/           # small pure helpers and hooks (e.g. useReducedMotion)
  styles/        # design tokens: color palette, spacing, type scale
  test/          # test setup (jest-dom matchers, etc.)
```

Camps get their own folder under `src/camps/` so they can be built independently without merge conflicts. Camp order and badge IDs are defined once in `src/state/campOrder.ts`.

## State

`src/state/progress.ts` is the only module that touches `localStorage`. It tracks completed camps, earned badges, a self-chosen display name (for the certificate), per-check first-attempt correctness (`checkResults`, for the comprehension metrics in PRD §10), and per-camp entry/completion timestamps (`campTimestamps`, for the engagement metrics). Everything else reads it via the `useProgress()` hook (`src/state/useProgress.ts`), which re-renders on change via `useSyncExternalStore`.

Camps unlock strictly in order — `isCampUnlocked(campId)` checks whether the previous camp in `CAMP_IDS` is complete.

## Design tokens

`src/styles/tokens.css` defines the color palette (Okabe-Ito, color-blind-safe, WCAG AA-checked), type scale, spacing scale, and a `--motion-safe` token that flips to `0` under `prefers-reduced-motion: reduce`. Animations should read this token (or the `useReducedMotion()` hook in `src/lib/`) rather than always playing at full length. `--color-success`/`--color-danger` are text colors that flip per theme; `--color-success-fill`/`--color-danger-fill` are for a colored button/badge with white text and stay constant across themes — don't mix the two up (see the comments in tokens.css for why).

## Offline / performance

Every camp is lazy-loaded (`React.lazy` in `src/App.tsx`) so the initial bundle only contains the timeline mountain, not all 9 camps. `vite-plugin-pwa` generates a service worker that precaches the full build (including every camp's chunk) so a camp works offline even the first time it's opened, not just camps already visited in the current session.

## Current status

All 9 camps are built and playable end to end, plus the badge shelf, glossary, summit certificate (name entry → badges/tower display → downloadable PNG → print stylesheet), lazy-loading, and offline support. 36 tests passing (`npm run test`). See [tasks/](tasks/) for the phase-by-phase build plan this followed, and [tasks/pilot-facilitator-script.md](tasks/pilot-facilitator-script.md) for the human pilot test script (Phase 5's one piece that needs a person, not an AI).

Known gap: the PRD's success-metrics section (§10) references quizzes in Camps 3, 5, and 6, but only Camp 3 has a formal one-tap quiz — Camps 5 and 6 use other interaction gates instead (see the note at the end of the facilitator script).
