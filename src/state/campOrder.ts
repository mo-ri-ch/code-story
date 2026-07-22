/**
 * The 9 camps in fixed, linear order (PRD §5). This is the single source of
 * truth for unlock order and badge IDs — camp story content lives in
 * src/content/ per camp and is added phase by phase.
 */
export const CAMP_IDS = [
  'switch-room',
  'names-for-numbers',
  'great-translator',
  'bootstrap-ladder',
  'run-anywhere',
  'live-performer',
  'family-tree',
  'computers-talking',
  'new-helper',
] as const;

export type CampId = (typeof CAMP_IDS)[number];

export const BADGE_IDS = [
  'switch-flipper',
  'assembler',
  'formula-translator',
  'bootstrapper',
  'world-traveler',
  'live-performer',
  'historian',
  'messenger',
  'co-pilot',
] as const;

export type BadgeId = (typeof BADGE_IDS)[number];

/** Each camp awards exactly one badge, in the same order (PRD §5). */
export const CAMP_BADGE: Record<CampId, BadgeId> = {
  'switch-room': 'switch-flipper',
  'names-for-numbers': 'assembler',
  'great-translator': 'formula-translator',
  'bootstrap-ladder': 'bootstrapper',
  'run-anywhere': 'world-traveler',
  'live-performer': 'live-performer',
  'family-tree': 'historian',
  'computers-talking': 'messenger',
  'new-helper': 'co-pilot',
};
