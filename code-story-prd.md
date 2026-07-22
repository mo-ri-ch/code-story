# Product Requirements Document (PRD)

## Product name (working title): Code Story — How Humans Taught Machines

**Version:** 1.0 draft
**Author:** [Your name]
**Date:** July 2026
**Status:** For review

---

## 1. Overview

Code Story is an interactive web dashboard that teaches children how programming began and how it evolved — from flipping physical switches in the 1940s all the way to how software gets built **today**: programs that talk to other programs over the internet, and AI tools that help write code from plain English. Instead of reading a textbook history, kids _do_ tiny versions of what programmers did at each stage, and feel for themselves why each new invention (assembly, compilers, C, virtual machines, interpreters, APIs, AI coding assistants) was needed.

The core teaching idea: **every generation of programming was invented to fix the pain of the previous one.** The app makes kids feel a little of that pain (in a fun, safe, 30-second way), then hands them the historical solution as a reward — ending with the tools kids will actually see in the world around them right now.

## 2. Problem statement

Children learning to code today start at the top of an 80-year tower of abstraction (Python, Scratch, JavaScript) with no idea the tower exists. As a result:

- Code feels like magic words rather than an understandable machine process.
- Concepts like "compiling," "interpreter," or "why is Python slow" are memorized, not understood.
- Kids can't answer "but how does the computer actually DO this?" — which is often the question that hooks deep, lasting interest.

Existing kids' coding platforms (Scratch, Code.org) teach _how to code_ but not _how coding came to be and how it works underneath_ — and few connect the dots all the way to the tools kids already see every day, like apps that fetch live data and AI chatbots that write code. Code Story fills that gap, starting at switches and ending at today.

## 3. Target audience

- **Primary:** Kids aged 10–15 with zero to beginner coding experience.
- **Secondary:** Teachers running a computing-history lesson (needs a classroom mode later, out of scope for v1); curious parents.
- **Reading level:** Simple English, short sentences, every technical term introduced with an analogy first.
- **Devices:** Must work on shared school laptops and tablets; touch-friendly; low bandwidth tolerant.

## 4. Learning objectives

By the end of the journey, a learner can:

1. Explain that a CPU only understands patterns of on/off (machine code), and everything else is translation.
2. Describe what assembly is and why it was invented (names instead of numbers).
3. Explain what a compiler does (translates a recipe once, before running) vs. an interpreter (reads and performs the recipe live).
4. Tell the bootstrapping story — how the first C compiler was built in assembly, then C rebuilt itself.
5. Explain why Java compiles to bytecode for a virtual machine ("write once, run anywhere").
6. Distinguish a language (rules/ideas) from an implementation (a real program, e.g., CPython is written in C but Python code never becomes C).
7. Understand that editing source code changes nothing until it is compiled or run ("recipe, not the meal").
8. Place major languages (FORTRAN, LISP, COBOL, C, C++, Java, Python, JavaScript) on a family tree and read arrows as "influenced," not "built from."
9. Explain that an API lets one program ask another program (often on a different computer, over the internet) for information, and that REST is a common, agreed-upon way to ask.
10. Explain that today, people can also describe what they want in plain English and an AI can draft the code — but the AI's code still has to be read, tested, and understood by a human, and still runs through the same compiling/interpreting rules as everything else in the journey.

## 5. Product structure — the journey map

The app is a single-page dashboard shaped as a **timeline mountain** the learner climbs. Each era is a "camp" with: a 60-second story, one interactive task, and a badge. Camps unlock in order (linear for v1). A persistent progress bar shows the tower of abstraction growing under the learner's feet as they climb.

### Camp 1 — The Switch Room (1940s: machine code)

**Story beat:** Computers like ENIAC were programmed by flipping switches. The CPU only understands on/off.

**Interactive task — "Light the letter":**

- An 8-switch panel (toggle buttons for 1s and 0s). Flipping switches to the correct 8-bit pattern lights up a letter on a fake CRT screen (use a simple lookup, e.g., 01001000 → H).
- Mission: spell "HI" by entering two correct byte patterns. A reference card shows the patterns — the task is careful copying, which IS the point.
- **Pain moment:** After success, ask them to spell their own name. After 1–2 letters, a friendly character interrupts: "Imagine doing this 50,000 times for one program. In 1949, people did. There has to be a better way…" → unlocks Camp 2.

**Badge:** Switch Flipper.

### Camp 2 — Names for Numbers (1950s: assembly)

**Story beat:** Programmers wrote a small program (the assembler) that translates words like MOV and ADD into number patterns. We used the computer to help us talk to the computer.

**Interactive task — "Robot chef in assembly":**

- A tiny visual robot on a 5×5 grid kitchen. The learner writes 4-instruction programs from a palette: `MOV RIGHT`, `MOV UP`, `GRAB`, `DROP`.
- As each instruction runs, a side panel shows the binary it becomes (e.g., MOV RIGHT → 00010011), animating the translation live.
- Mission: make the robot fetch an egg and drop it in the bowl (needs ~6 instructions).
- **Pain moment:** Next mission requires ~25 instructions ("make a sandwich"). Show the full instruction list scrolling. Character: "Better than switches! But one line = one tiny step. Real programs need millions of steps. What if we could write ONE line that means MANY steps?" → unlocks Camp 3.

**Badge:** Assembler.

### Camp 3 — The Great Translator (1957: FORTRAN and the compiler)

**Story beat:** John Backus's team built the first successful compiler. People said it was impossible. Write math the human way; the compiler writes the machine steps.

**Interactive task — "One line, many steps":**

- Learner types (or assembles from blocks) a formula like `X = (A + B) * C` with sliders for A, B, C.
- Pressing COMPILE plays a satisfying animation: the single line explodes into ~12 assembly lines, which cascade into binary, which flow into a CPU icon, which outputs the answer.
- Comparison meter: "You wrote 1 line. The compiler wrote 12 for you."
- Mini-quiz (1 question, tap to answer): "When does the translation happen — while the program runs, or before?" (Before — this seeds the compiler/interpreter distinction.)

**Badge:** Formula Translator (FORTRAN's actual name origin — tell them!).

### Camp 4 — The Language That Built Everything (1972: C and bootstrapping)

**Story beat:** Dennis Ritchie created C — powerful enough to build operating systems, and famously used to rebuild its own compiler.

**Interactive task — "The bootstrap ladder":**

- A 3-step drag-and-drop puzzle. Cards: "Assembly-written C compiler (Compiler Zero)", "New C compiler written in C", "Compile it using Compiler Zero", "Throw away the scaffolding".
- Learner arranges the cards in order on a ladder graphic; correct order animates a building rising and scaffolding falling away.
- Explainer tooltip: "Chicken-and-egg? No — it happened in steps over time."

**Badge:** Bootstrapper.

### Camp 5 — Run Anywhere (1995: Java and the virtual machine)

**Story beat:** Different chips speak different machine codes. Java's trick: compile once to bytecode for an imaginary computer (the JVM); any real device with a JVM can run it.

**Interactive task — "One program, three machines":**

- Learner "compiles" a Java snippet (one button) into a bytecode capsule, then drags the SAME capsule onto three devices: a PC, a Mac, and a phone. Each device shows its JVM catching the capsule and translating to its own different-looking machine code — all three screens print "Hello!".
- Contrast mode: try dragging a raw machine-code file instead — it only works on one device and shows an error on the other two.

**Badge:** World Traveler.

### Camp 6 — The Live Performer (1991: Python and interpreters)

**Story beat:** Python is read and performed live by an interpreter (CPython — a program written in C). Your Python code never becomes C; it's sheet music being played by a pianist.

**Interactive task — "Compiler vs. interpreter race":**

- Split screen. Left: compiled program (translation animation happens once, then runs fast — 10 laps quickly). Right: interpreted program (a little reader character re-reads each line every lap — slower, but the learner can EDIT the code mid-race and the change applies instantly on the next lap; the compiled side must stop and recompile).
- Learner does both: edits the interpreted side live, and triggers a recompile on the compiled side.
- Takeaway card: "Compiled = faster to run. Interpreted = faster to change. Neither is 'better' — they're different tools."

**Badge:** Live Performer.

### Camp 7 — The Family Tree

**Story beat:** Languages influence each other like family. Arrows mean "borrowed ideas," not "built from."

**Interactive task — "Grow the tree":**

- The family tree from the learning journey appears empty except Machine Code and Assembly. Learner drags language cards (FORTRAN, LISP, COBOL, C, C++, Java, Python, JavaScript) onto the correct generation slots; correct placement grows a branch with a leaf animation.
- Two trick cards for discussion: JavaScript ("Is it Java's child? No — the name was marketing!") and CPython ("Is Python made of C? The player is; the music isn't.").
- **Bridge to what's next:** Character: "So far, every camp has been about ONE computer running its own code. But most apps today — weather apps, games, chat apps — talk to OTHER computers too. How does that work?" → unlocks Camp 8.

**Badge:** Historian.

### Camp 8 — Computers Talking to Computers (1990s–2000s: the internet and REST APIs)

**Story beat:** The internet let computers send messages to each other. An API is an agreed-upon way for one program to ask another program a question and get an answer. REST is a popular, simple style of doing this, built on the same system (HTTP) your web browser already uses.

**Interactive task — "Ask and you shall receive":**

- The learner's on-screen app needs today's weather but has no thermometer and no way to know it. Character: "Your computer can't invent the answer. It has to ask someone who knows." → **pain moment**, a dead-end "???" card on screen.
- Learner builds a simple request visually: pick a question card ("What's the weather in Kochi?"), press ASK. An animation sends an envelope across a network map from the learner's device to a server building; the server "wakes up," fetches the answer, and sends back a reply envelope containing simple data (e.g., `{"city": "Kochi", "temp": "31°C"}`), which populates a card on the learner's screen.
- Second mini-task: SEND instead of ASK — the learner submits their name and score to a friendly leaderboard server (introduces the idea of sending data, not just requesting it, without collecting any real personal data).
- Explainer tooltip: "This is a NEW kind of question — not 'how does my one computer run code' but 'how do two computers talk to each other.'" Reinforce with a simple diagram: Device A → request → Device B → response → Device A.

**Badge:** Messenger.

### Camp 9 — The New Helper (today: AI tools that write code)

**Story beat:** For 80 years, people had to write precise, exact instructions in a language the computer understood. Today, AI coding tools let people describe what they want in plain English, and the AI drafts the code — but a human still needs to read, test, and understand it before trusting it.

**Interactive task — "Describe it, don't code it":**

- Callback pain moment: show the learner the ~25-line assembly "make a sandwich" mission from Camp 2 again, scrolling past. Character: "Remember this? What if you could just SAY what you wanted?"
- Learner types (or picks from friendly example chips) a plain English instruction into a chat-style box, e.g., "Make the robot count from 1 to 5." Press GO. An animation shows an AI character reading the sentence and drafting code on screen (a short, real-looking snippet), which then runs the familiar grid-robot from Camp 2 — counting 1 to 5 automatically.
- **Critical teaching moment (not skippable):** After the code runs, a check-yourself prompt appears: "The AI's code ran — but does it do exactly what you meant? Read it and check." A tiny deliberate bug is planted in one attempt (e.g., counts 1 to 4 instead of 1 to 5) for the learner to spot by comparing the request to the result, reinforcing that AI-generated code still needs a human to check it.
- Explainer tooltip: "The AI didn't skip any of the earlier steps. Its code still gets compiled or interpreted, just like everything else in this journey — it just changed WHO writes the first draft."

**Summit reward:** A shareable/printable "Tower of Abstraction" certificate showing every badge and the full stack from switches to today's AI tools.

**Badge:** Co-Pilot (completion, final summit).

## 6. Cross-cutting features

- **Progress and badges:** 9 badges; progress persists (see Technical). Completion certificate is downloadable as an image.
- **The Guide character:** One consistent friendly narrator (e.g., a robot named "Bit") delivers all story beats in ≤3 short sentences at a time. No walls of text — story text is skippable but tasks are not.
- **Pain-then-relief loop (core mechanic):** Every camp = feel the old pain (brief, capped at ~30 seconds of tedium) → receive the historical invention → do the fun task with the new power. This loop is the product; protect it in every design decision.
- **Glossary drawer:** Every technical term (compiler, bytecode, CPU, API, request, response, AI model…) is tappable anywhere, opening a kid-friendly one-line definition + analogy.
- **Accessibility:** Full keyboard navigation, captions on all animations, color-blind-safe palette, all interactions work by tap or click (no drag-only tasks without a tap alternative), text resizable, screen-reader labels on all controls.
- **No account required for v1.** Progress saved locally on the device.
- **Responsible-AI messaging (Camp 9 specific):** The app must never imply the AI is always right or should be trusted blindly. Every AI-generated result is paired with a "check it yourself" moment before the camp is marked complete. No real external AI API calls in v1 — the AI drafting is a scripted/simulated animation, matching how "compilation" is simulated in earlier camps.

## 7. Out of scope for v1

- Real code execution / real compilers, real network requests, or real calls to an AI model (all "compilation," "server responses," and "AI drafting" are simulated animations with pre-scripted, safe content — no live internet calls or live AI generation in the app itself).
- Classroom/teacher dashboards, multi-user accounts, real leaderboards (Camp 8's leaderboard task stores nothing beyond the local session).
- Languages beyond the 8 shown in the family tree; deep dives into LISP/COBOL (cards only).
- Deep technical detail on how AI models are trained, or other API styles beyond REST (GraphQL, WebSockets, etc.) — Camp 9 and Camp 8 stay at the "what and why," not the "how it's built."
- Mobile app store versions (responsive web only).
- Translations/localization (English only for v1; structure copy for future translation).

## 8. Technical requirements

- **Platform:** Responsive single-page web app; works on 1024px school laptops and tablets down to ~768px. Touch and mouse.
- **Stack suggestion:** React (or plain HTML/JS if simpler), SVG/CSS animations (no heavy game engine needed), no backend for v1.
- **State:** Progress stored in the browser's local storage (badge list + current camp). "Reset journey" button in settings.
- **Performance:** Initial load under 3 seconds on school Wi-Fi; each camp lazy-loads. All animations at 60fps or gracefully reduced; honor prefers-reduced-motion.
- **Offline-friendly:** After first load, camps should work without network (nice-to-have: PWA install).
- **Safety/privacy:** No data collection, no external links without a confirmation, no chat features, COPPA-friendly by design (no personal data stored beyond a self-chosen display name for the certificate, kept locally).

## 9. Content and tone guidelines

- Sentence length ≤ 15 words where possible. One idea per sentence.
- Introduce every concept with a physical analogy already used in-app: recipe/meal (source vs. running program), pianist/sheet music (interpreter), scaffolding (bootstrapping), family resemblance (influence arrows).
- Historical figures named briefly and warmly (Backus, Ritchie, van Rossum, Gosling) — humans made this, one invention at a time.
- Never say "it's complicated." Say "here's the simple version; the full story is even cooler."

## 10. Success metrics (v1)

- **Completion rate:** ≥ 50% of learners who finish Camp 1 reach the summit (Camp 9).
- **Comprehension:** ≥ 70% correct on the in-app one-tap quiz questions (Camps 3, 5, 6) on first attempt, and ≥ 70% of learners correctly spot the planted bug in Camp 9's "check it yourself" moment.
- **Engagement:** Median session covers ≥ 2 camps; median total time to summit 35–50 minutes (may span more than one class period given the two added camps).
- **Qualitative:** In pilot testing with 5–10 kids, at least 7 in 10 can retell the bootstrapping story and the recipe/meal idea in their own words, and can explain in their own words the difference between "my computer running code" and "my computer asking another computer a question."

## 11. Milestones (suggested)

1. **M1 — Skeleton (week 1–2):** Dashboard shell, timeline mountain, camp navigation, progress persistence, Camps 1–2 playable.
2. **M2 — Core loop proven (week 3–4):** Camps 3–4, badge system, Guide character, glossary.
3. **M3 — History complete (week 5–6):** Camps 5–7, accessibility pass so far.
4. **M4 — Into today (week 7–8):** Camps 8–9, "check it yourself" bug-spotting mechanic, certificate.
5. **M5 — Pilot & polish (week 9–10):** Test with real kids, fix comprehension gaps, performance pass, launch.

## 12. Open questions

- Age band tuning: is one difficulty level enough, or do 10-year-olds need a "junior mode" with more guided tasks?
- Should Camp 2's binary panel use real historical encodings (ASCII) or a simplified made-up code? (Recommendation: real ASCII — it's a true fact kids can verify, which builds trust.)
- Certificate sharing: image download only, or add print stylesheet?
- Sound design: worth adding satisfying switch-click and compile-whoosh sounds (with mute), or scope out for v1?
- Camp 9 tone: how much should the app say about AI limitations/mistakes without scaring or discouraging young kids from using these tools? (Recommendation: frame it positively — "you're the pilot, the AI is the co-pilot" — rather than warning-heavy.)
- Camp 8: is a weather example the clearest for all age groups, or would a simpler example (e.g., asking a "score board" for a game's current score) land better with younger kids?
