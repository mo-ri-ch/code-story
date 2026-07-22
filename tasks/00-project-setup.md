# Phase 0 — Project Setup

**Goal:** stand up the repo skeleton and shared building blocks every later phase depends on. No camp content yet.

## Context

Code Story is a single-page, responsive, no-backend web app teaching kids 10–15 the history of programming through 9 interactive "camps" on a timeline-mountain UI. Full product context: [`../code-story-prd.md`](../code-story-prd.md). This phase only builds the scaffold — read PRD §8 (Technical requirements) closely, the rest is background.

## Decisions locked in for this project (don't re-litigate per phase)

- **Stack:** React + TypeScript + Vite. SVG/CSS for animation — no game engine, no animation library required (Framer Motion is fine if it earns its weight; don't reach for it by default).
- **No backend.** No server, no database, no real network calls anywhere in the app.
- **State:** `localStorage` only, no cookies, no account.
- **Styling:** your choice of CSS approach (CSS Modules, plain CSS with custom properties, or Tailwind) — pick one and use it consistently. Whatever you choose, it must support a color-blind-safe palette and easy theming for `prefers-reduced-motion`.

## Tasks

1. **Scaffold the app**
   - `npm create vite@latest` with the React + TypeScript template.
   - Set up ESLint + Prettier with sane defaults. Add `npm run lint` and `npm run format` scripts.
   - Add `npm run build` / `npm run dev` / `npm run preview` (Vite defaults are fine).

2. **Folder structure** — establish and document (in a root `CLAUDE.md` or `README.md`) a structure roughly like:

   ```
   src/
     camps/            # one folder per camp (camp-1-switch-room/, camp-2-assembly/, ...)
     components/        # shared UI: Guide character, GlossaryTerm, ProgressBar, Badge, etc.
     state/              # progress store, badge store, settings store
     content/            # copy/story text, glossary definitions, quiz questions — separated from render code
     lib/                # small pure helpers (e.g. binary<->ASCII conversion)
     styles/             # tokens: color palette, spacing, type scale
   ```

   Each camp later gets its own folder so camps can be worked on independently without merge conflicts.

3. **Design tokens**
   - Define a color-blind-safe palette (check with a simulator, not by eye) and a type scale as CSS custom properties or a theme object.
   - Define spacing/breakpoints for the 768px–1024px+ range the PRD targets (PRD §3, §8).
   - Respect `prefers-reduced-motion` at the token/CSS level (e.g. a `--motion-safe` custom property or a `useReducedMotion()` hook) so every future animation can check it once, consistently.

4. **Progress persistence layer** (`src/state/progress.ts` or similar)
   - Schema: current camp index, list of earned badges, per-camp completion flags, optional self-chosen display name (for the eventual certificate — PRD §8 says no personal data beyond this, kept locally).
   - Read/write to `localStorage` behind a small typed API (`getProgress()`, `markCampComplete(campId)`, `awardBadge(badgeId)`, `resetProgress()`) — nothing else in the app should touch `localStorage` directly.
   - Handle the "no localStorage available" edge case (private browsing, disabled storage) gracefully — app should still be usable in-session, just without persistence. Don't throw.
   - Write a couple of unit tests for this module (pure logic, easy to test, and it's the one piece every later phase relies on).

5. **App shell placeholder**
   - Root layout component with a placeholder route/view for "timeline mountain" and one placeholder camp view, just enough to prove the shell renders, routes between two views, and reads/writes progress. Real timeline UI is Phase 1's job — don't build it now, just prove the plumbing works.

6. **Testing setup**
   - Pick a test runner (Vitest pairs naturally with Vite). Add `npm run test`.
   - No coverage target mandated — just make sure the harness works so later phases can add tests without setup friction.

7. **CI-less local quality gate**
   - Add an npm script (e.g. `npm run check`) that runs lint + typecheck + test, so later phases (and the pilot phase) have one command to confirm nothing's broken.

## Definition of Done

- [ ] `npm run dev` launches a working app locally.
- [ ] `npm run build` produces a production build with no errors.
- [ ] `npm run check` (lint + typecheck + test) passes.
- [ ] Progress persistence module exists, is unit-tested, and survives a page reload (manually verify: set some state, reload, state is still there).
- [ ] Folder structure and design tokens are in place and documented briefly in root `README.md` or `CLAUDE.md`.
- [ ] Reduced-motion support exists at the infrastructure level (even if nothing animates yet).
- [ ] No network calls anywhere in the app (verify via browser devtools Network tab on a full click-through).
