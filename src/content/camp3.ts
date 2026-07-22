/** Guide (Bit) dialogue and quiz for Camp 3 — The Great Translator. */
export const CAMP3_CONTENT = {
  intro: [
    "In 1957, John Backus's team built something people said was impossible.",
    'A program that turns math into machine steps: the compiler.',
    'Write the math the human way — let the compiler do the rest.',
  ],
  outro: ['You just used the first real compiler idea.', 'Badge earned: Formula Translator!'],
} as const;

export const CAMP3_QUIZ = {
  id: 'camp3-quiz',
  question: 'When does the translation happen — while the program runs, or before?',
  options: ['While it runs', 'Before it runs'],
  correctIndex: 1,
} as const;

/** A fixed, illustrative 12-line assembly listing for X = (A + B) * C —
 * flavor text, not a real ISA (same spirit as Camp 2's opcodes). */
export const FORMULA_ASSEMBLY: string[] = [
  'LOAD  R1, A',
  'LOAD  R2, B',
  'ADD   R3, R1, R2',
  'LOAD  R4, C',
  'MUL   R5, R3, R4',
  'STORE X, R5',
  'LOAD  R6, X',
  'PUSH  R6',
  'CALL  PRINT',
  'POP   R6',
  'NOP',
  'HALT',
];
