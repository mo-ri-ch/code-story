# Code Story — Pilot Facilitator Script

For the human pilot test in [tasks/05-phase5-pilot-polish.md](05-phase5-pilot-polish.md). This needs a person running sessions with real kids — it's the one piece of Phase 5 an AI agent can't do. Everything below is designed so you can run it without much prep.

## Before you start

- **Who:** 5–10 kids, aged 10–15, mixed coding experience (PRD §10 wants a real qualitative signal, not just enthusiasts).
- **Setup:** One device per kid if possible (laptop or tablet, 768px+ screen). If devices are shared, plan for `Reset journey` between kids (Settings-less v1 — it's the button in the top-right header) so each kid starts fresh.
- **Time:** Budget 35–50 minutes per kid (PRD §10), but don't force it — natural stopping points exist at the end of every camp. It's fine to split across two sessions.
- **What you need:** This checklist, something to jot notes on, and the app loaded in a browser.
- **What NOT to do:** Don't explain concepts before they hit the app — the pain-then-relief loop only works if the kid feels the "why" first. Answer questions with "what do you think?" before you answer for real.

## During the session

Mostly stay quiet and watch. Note anything below, but don't interrupt flow to ask about it — save questions for after.

- Where do they hesitate or click the wrong thing? (Possible UX confusion — note the camp and the exact moment.)
- Do they read the Guide's text, or skip it as fast as possible? (Tells you if the pacing/tone is landing.)
- At each **pain moment** (Camp 1's name-spelling, Camp 2's sandwich list, Camp 8's "???" card, Camp 9's callback to Camp 2) — do they visibly register the tedium/frustration the moment is going for, or does it not land?
- Camp 3's quiz and Camp 9's "check yourself" gate: do they answer confidently, or guess? Note their first answer regardless of whether they self-correct after.
- Do they ever get stuck with no clear next step? (A real dead end is a bug — write down exactly where.)

## After the session — ask these, in this order

Ask as open questions first; only offer multiple choice if they're stuck. Write down their words, not your paraphrase — exact phrasing tells you if the concepts actually stuck.

1. **"Can you tell me, in your own words, what a compiler does?"**
   Listening for: something like "it turns your code into computer-steps before it runs" — doesn't need to be precise, just needs the _before it runs_ part.

2. **"Remember the C camp — the one with the four cards? Can you explain how the very first C compiler got built?"**
   Listening for: the bootstrapping idea — an earlier, simpler tool (built in assembly) was used to build a better one, in steps, not all at once. (PRD's target: retell this in their own words.)

3. **"What's the difference between your computer running code by itself, versus your computer asking another computer a question?"**
   Listening for: the API/request-response idea — one computer can't know everything itself, so it sends a message to another computer and waits for an answer.

4. **"In the sandwich-robot camp, what was the recipe-vs-meal idea about?"**
   Listening for: the source-code-isn't-running-code distinction (editing code does nothing until it's compiled/run).

5. **"Did you trust the AI's code right away in the last camp, or did you check it? Why?"**
   Listening for: recognition that AI-drafted code can be wrong and needs a human to check it — not blind trust, not fear, just "you check it like anything else."

6. **"What was your favorite camp? Least favorite? Why?"**
   Open-ended, for engagement/tone signal — not in the PRD's success metrics, but useful for prioritizing fixes.

## Scoring against the PRD's bar (§10)

Fill in after each kid, then look at the aggregate:

| Kid | Reached Camp 9? (completion) | Camp 3 quiz correct on 1st try? | Camp 9 bug-spot correct on 1st try? | Retold bootstrapping OK? | Explained recipe/meal OK? | Explained "my computer vs. asking another computer" OK? |
| --- | ---------------------------- | ------------------------------- | ----------------------------------- | ------------------------ | ------------------------- | ------------------------------------------------------- |
| 1   |                              |                                 |                                     |                          |                           |                                                         |
| 2   |                              |                                 |                                     |                          |                           |                                                         |
| ... |                              |                                 |                                     |                          |                           |                                                         |

The first three columns you can read straight out of the browser's dev tools (Application/Storage tab → Local Storage → key `code-story:progress:v1` → fields `completedCamps`, `checkResults`) instead of relying on memory — no need to build a dashboard for this, per the phase plan.

**Targets to compare against:**

- Completion: ≥50% of kids who finish Camp 1 reach Camp 9.
- Comprehension: ≥70% correct on first attempt for Camp 3's quiz and Camp 9's bug-spot check.
- Qualitative: ≥7 of 10 kids can retell the bootstrapping story and the recipe/meal idea, and can explain "my computer running code" vs. "my computer asking another computer" in their own words.

## If something's clearly broken

Note it, but don't stop the session unless it fully blocks progress (a dead end with no way forward). If it does block them, use `Reset journey` and let them continue from a working camp so the rest of the session isn't wasted — flag the exact repro steps for a fix afterward.

## One known open question worth watching for

The PRD's success-metrics section (§10) mentions comprehension quizzes in Camps 3, 5, and 6, but only Camp 3 has a formal tap-to-answer quiz — Camps 5 and 6 use other interaction gates (all-three-devices in Camp 5, the two-action requirement in Camp 6) instead of a quiz question. If pilot feedback suggests kids aren't getting checked for understanding in Camps 5/6, that's the fix to consider; if the existing gates already surface confusion fine, it's probably not worth adding quizzes just to match the PRD's wording literally.
