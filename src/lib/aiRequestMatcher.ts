/**
 * Camp 9's "AI" is entirely scripted (PRD §7 — no live model call). Free-text
 * requests are mapped to the nearest pre-authored example rather than
 * parsed for real, per tasks/04-phase4-into-today.md.
 */
export interface ExampleRequest {
  id: string;
  label: string;
  target: number;
}

export const EXAMPLE_REQUESTS: readonly ExampleRequest[] = [
  { id: 'count-5', label: 'Make the robot count from 1 to 5.', target: 5 },
  { id: 'count-3', label: 'Make the robot count from 1 to 3.', target: 3 },
];

const DEFAULT_TARGET = 5;

/** Free text -> a target count, by looking for a number word/digit that
 * matches one of the known examples. Anything else falls back to the
 * default example rather than attempting real language understanding. */
export function matchRequestToTarget(text: string): number {
  const normalized = text.toLowerCase();
  for (const example of EXAMPLE_REQUESTS) {
    if (normalized.includes(String(example.target))) return example.target;
  }
  return DEFAULT_TARGET;
}
