/** Guide (Bit) dialogue for Camp 2 — Names for Numbers. */
export const CAMP2_CONTENT = {
  intro: [
    'Typing 8 switches per letter got old fast.',
    'In the 1950s, programmers built a small helper: the assembler.',
    'It turns short words like MOV and GRAB into binary for you.',
  ],
  beforeMission: [
    'Send the robot to grab the egg and drop it in the bowl.',
    'Click instructions to build the program, then press Run.',
  ],
  missionSuccess: [
    'The egg made it to the bowl!',
    'Six little instructions — much better than 48 switches.',
  ],
  painIntro: [
    'Now try a bigger job: make a sandwich.',
    "Here's what that program looks like in assembly…",
  ],
  painInterrupt: [
    'One line of assembly is still just one tiny step.',
    'Real programs need millions of steps.',
    'What if one line could mean MANY steps?',
  ],
  outro: ['You just wrote real assembly instructions.', 'Badge earned: Assembler!'],
} as const;

/** The ~25-instruction "sandwich" list shown (not played) as the pain moment. */
export const SANDWICH_PROGRAM: string[] = [
  'MOV RIGHT',
  'MOV RIGHT',
  'GRAB',
  'MOV UP',
  'DROP',
  'MOV LEFT',
  'MOV LEFT',
  'GRAB',
  'MOV DOWN',
  'MOV DOWN',
  'DROP',
  'MOV RIGHT',
  'GRAB',
  'MOV UP',
  'MOV RIGHT',
  'DROP',
  'MOV LEFT',
  'MOV DOWN',
  'GRAB',
  'MOV UP',
  'MOV UP',
  'DROP',
  'MOV RIGHT',
  'MOV DOWN',
  'DROP',
];
