/** Guide (Bit) dialogue for Camp 9 — The New Helper. */
export const CAMP9_CONTENT = {
  intro: [
    'For 80 years, people wrote precise instructions in languages computers understand.',
    'Today, AI coding tools let people describe what they want in plain English.',
    'The AI drafts the code — but a human still has to read, test, and understand it.',
  ],
  callbackPain: [
    'Remember this? The 25-step sandwich program, one tiny instruction at a time.',
    'What if you could just SAY what you wanted?',
  ],
  composeIntro: ['Type a request, or pick an example, then press GO.'],
  drafting: ['The AI is reading your request and drafting code…'],
  checkPrompt:
    "The AI's code ran — but does it do exactly what you meant? Read the code and the result, then decide.",
  explainer: [
    "The AI didn't skip any earlier steps.",
    'Its code still gets compiled or interpreted, just like everything else in this journey.',
    'It just changed WHO writes the first draft.',
  ],
  outro: ['You just reviewed AI-written code like a real programmer.', 'Badge earned: Co-Pilot!'],
} as const;

/** Same illustrative off-by-one Python snippets in both cases — only the
 * range's end value changes, mirroring a real, common AI-drafted-code bug. */
export function buggySnippet(target: number): string {
  return `for i in range(1, ${target}):\n    print(i)`;
}

export function fixedSnippet(target: number): string {
  return `for i in range(1, ${target + 1}):\n    print(i)`;
}
