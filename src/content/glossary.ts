export interface GlossaryEntry {
  term: string;
  definition: string;
}

/**
 * Kid-friendly one-line definitions, each with a physical analogy already
 * used elsewhere in the app (PRD §9). Keyed by a stable id so components
 * reference `glossaryId="bit"` rather than repeating strings. Grows as
 * later phases add camps — don't remove entries other camps may rely on.
 */
export const GLOSSARY: Record<string, GlossaryEntry> = {
  cpu: {
    term: 'CPU',
    definition:
      "The computer's brain. It only understands patterns of on and off — like a huge wall of light switches.",
  },
  binary: {
    term: 'Binary',
    definition: 'A code using only two symbols, 0 and 1 — like Morse code, but for computers.',
  },
  bit: {
    term: 'Bit',
    definition:
      'One switch: on or off, 1 or 0. The smallest piece of information a computer stores.',
  },
  byte: {
    term: 'Byte',
    definition: 'A group of 8 bits (8 switches) — enough on/off patterns to store one letter.',
  },
  ascii: {
    term: 'ASCII',
    definition:
      'A real, agreed-upon table that says which byte pattern means which letter, like a code book everyone shares.',
  },
  'machine-code': {
    term: 'Machine code',
    definition:
      'Instructions written as raw 0s and 1s — the only "language" a CPU truly understands.',
  },
  assembly: {
    term: 'Assembly',
    definition:
      'Short word-names (like MOV or ADD) that stand in for machine code numbers — easier for humans to read and write.',
  },
  assembler: {
    term: 'Assembler',
    definition:
      'A small program that translates assembly words into the binary numbers the CPU needs.',
  },
  instruction: {
    term: 'Instruction',
    definition: 'One single step a computer follows, like one line in a recipe.',
  },
  compiler: {
    term: 'Compiler',
    definition:
      'A program that translates your whole recipe into machine steps once, before it ever runs.',
  },
  'source-code': {
    term: 'Source code',
    definition:
      "The recipe you write. It's not the meal — nothing happens until it's compiled or run.",
  },
  bootstrapping: {
    term: 'Bootstrapping',
    definition:
      'Using a simple tool to build a better tool, then using that tool to build an even better one.',
  },
  bytecode: {
    term: 'Bytecode',
    definition:
      'A middle-step code for an imaginary computer — any real device with the right player can run it.',
  },
  'virtual-machine': {
    term: 'Virtual machine',
    definition:
      "A pretend computer, made of software, that runs the same on every real device it's installed on.",
  },
  interpreter: {
    term: 'Interpreter',
    definition:
      'A program that reads and performs your code live, one line at a time — like a pianist reading sheet music.',
  },
  api: {
    term: 'API',
    definition:
      'An agreed-upon way for one program to ask another program a question and get an answer.',
  },
  request: {
    term: 'Request',
    definition:
      'A message one computer sends asking another computer for something — like mailing a letter with a question.',
  },
  response: {
    term: 'Response',
    definition:
      'The answer that comes back after a request — the reply letter, with the information you asked for.',
  },
  server: {
    term: 'Server',
    definition: 'A computer that waits for requests from other computers and sends back answers.',
  },
  'ai-model': {
    term: 'AI model',
    definition:
      'A program trained on huge amounts of text and code that can draft an answer from a plain-English request.',
  },
};

export type GlossaryId = keyof typeof GLOSSARY;
