/** Guide (Bit) dialogue and puzzle cards for Camp 4 — The Bootstrap Ladder. */
export const CAMP4_CONTENT = {
  intro: [
    'Dennis Ritchie built C — strong enough to build whole operating systems.',
    "Here's the strange part: C was used to rebuild its own compiler.",
    'Put these four steps in the order they really happened.',
  ],
  successExplainer: [
    'Chicken-and-egg? No — it happened in steps, over time.',
    'Compiler Zero only had to exist long enough to build the next one.',
  ],
  outro: ['You just untangled real bootstrapping.', 'Badge earned: Bootstrapper!'],
} as const;

export interface BootstrapCard {
  id: string;
  text: string;
}

/** The correct order IS this array's order. */
export const BOOTSTRAP_CARDS: readonly BootstrapCard[] = [
  { id: 'zero', text: 'Build a C compiler using assembly. Call it "Compiler Zero."' },
  { id: 'new-in-c', text: 'Write a NEW C compiler — written in the C language itself.' },
  { id: 'compile-new', text: 'Use Compiler Zero to compile that new, C-in-C compiler.' },
  { id: 'discard', text: 'Throw away Compiler Zero — the new compiler can now compile itself.' },
];

/** Card ids in a deliberately wrong starting order for the puzzle. */
export const INITIAL_CARD_ORDER: readonly string[] = ['compile-new', 'zero', 'discard', 'new-in-c'];
