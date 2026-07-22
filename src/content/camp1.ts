/** Guide (Bit) dialogue for Camp 1 — The Switch Room. Each array is a
 * sequence of ≤3-sentence beats shown one at a time (PRD §6, §9). */
export const CAMP1_CONTENT = {
  intro: [
    "Hi, I'm Bit! Let's visit the 1940s.",
    'Computers like ENIAC had no keyboard — only switches.',
    'Flip switches on and off to talk straight to the CPU.',
  ],
  beforeMissionH: ['First letter: H.', 'Match the switches to the card, then press Light It Up.'],
  beforeMissionI: ['Nice work! Now do the same for I.'],
  afterMissionSuccess: ['You spelled HI, one switch at a time!', 'Now try spelling your own name.'],
  painInterrupt: [
    'Imagine doing this 50,000 times for one program.',
    'In 1949, people really did.',
    'There has to be a better way…',
  ],
  outro: ['You just did what the very first programmers did.', 'Badge earned: Switch Flipper!'],
} as const;

/** ASCII 8-bit patterns for the reference card (PRD §12: real ASCII builds trust). */
export const HI_PATTERNS: { letter: string; bits: string }[] = [
  { letter: 'H', bits: '01001000' },
  { letter: 'I', bits: '01001001' },
];
