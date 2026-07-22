/** Guide (Bit) dialogue and language-tree data for Camp 7 — The Family Tree. */
export const CAMP7_CONTENT = {
  intro: [
    'Languages influence each other like family.',
    'An arrow means "borrowed ideas," not "built from."',
    'Place each language card in the generation where it was really born.',
  ],
  bridge: [
    'So far, every camp has been about ONE computer running its own code.',
    'But most apps today — weather apps, games, chat apps — talk to OTHER computers too.',
    'How does that work?',
  ],
  outro: ['You just placed 8 real languages on the family tree.', 'Badge earned: Historian!'],
} as const;

export type GenerationId = 'gen1' | 'gen2' | 'gen3';

export const GENERATIONS: { id: GenerationId; label: string; era: string }[] = [
  { id: 'gen1', label: 'First high-level languages', era: '1950s–60s' },
  { id: 'gen2', label: 'Systems languages', era: '1970s–80s' },
  { id: 'gen3', label: "Today's workhorses", era: '1990s' },
];

export interface LanguageCard {
  id: string;
  name: string;
  generation: GenerationId;
  /** Shown once, right after this card is correctly placed. */
  trickCallout?: string;
}

export const LANGUAGE_CARDS: readonly LanguageCard[] = [
  { id: 'fortran', name: 'FORTRAN', generation: 'gen1' },
  { id: 'lisp', name: 'LISP', generation: 'gen1' },
  { id: 'cobol', name: 'COBOL', generation: 'gen1' },
  { id: 'c', name: 'C', generation: 'gen2' },
  { id: 'cpp', name: 'C++', generation: 'gen2' },
  {
    id: 'java',
    name: 'Java',
    generation: 'gen3',
  },
  {
    id: 'python',
    name: 'Python',
    generation: 'gen3',
    trickCallout:
      'Is Python made of C? CPython, the pianist, is written in C — but the sheet music, your Python code, never becomes C.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    generation: 'gen3',
    trickCallout:
      "Is JavaScript Java's child? No — the similar name was a marketing decision, not a family tie.",
  },
];
