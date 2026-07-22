/** Guide (Bit) dialogue for Camp 6 — The Live Performer. */
export const CAMP6_CONTENT = {
  intro: [
    'Python is read and performed live by an interpreter, CPython.',
    "Your Python code never becomes C — it's sheet music, and CPython is the pianist.",
    "Let's race a compiled program against an interpreted one.",
  ],
  raceIntro: [
    'Start the race, then try both: edit the interpreted side live, and recompile the compiled side.',
  ],
  outro: ['You just felt the real tradeoff.', 'Badge earned: Live Performer!'],
} as const;

export const TOTAL_LAPS = 10;

export const RACE_MESSAGES: readonly string[] = ['Hello!', 'Hi there!', 'Howdy!'];

export const TAKEAWAY =
  'Compiled = faster to run. Interpreted = faster to change. Neither is "better" — they\'re different tools.';
