import { CAMP_IDS, type CampId } from '../state/campOrder';

export interface CampMeta {
  id: CampId;
  order: number;
  era: string;
  title: string;
  /** Label shown on the Tower of Abstraction once this camp is complete. */
  towerLabel: string;
  badgeName: string;
  /** Whether this camp has real interactive content built yet. Camps
   * without content render as a "coming soon" placeholder even if the
   * progress store considers them technically unlocked. */
  hasContent: boolean;
}

export const CAMPS: readonly CampMeta[] = [
  {
    id: 'switch-room',
    order: 1,
    era: '1940s',
    title: 'The Switch Room',
    towerLabel: 'Machine Code',
    badgeName: 'Switch Flipper',
    hasContent: true,
  },
  {
    id: 'names-for-numbers',
    order: 2,
    era: '1950s',
    title: 'Names for Numbers',
    towerLabel: 'Assembly',
    badgeName: 'Assembler',
    hasContent: true,
  },
  {
    id: 'great-translator',
    order: 3,
    era: '1957',
    title: 'The Great Translator',
    towerLabel: 'FORTRAN',
    badgeName: 'Formula Translator',
    hasContent: true,
  },
  {
    id: 'bootstrap-ladder',
    order: 4,
    era: '1972',
    title: 'The Language That Built Everything',
    towerLabel: 'C',
    badgeName: 'Bootstrapper',
    hasContent: true,
  },
  {
    id: 'run-anywhere',
    order: 5,
    era: '1995',
    title: 'Run Anywhere',
    towerLabel: 'Java / JVM',
    badgeName: 'World Traveler',
    hasContent: true,
  },
  {
    id: 'live-performer',
    order: 6,
    era: '1991',
    title: 'The Live Performer',
    towerLabel: 'Python',
    badgeName: 'Live Performer',
    hasContent: true,
  },
  {
    id: 'family-tree',
    order: 7,
    era: '—',
    title: 'The Family Tree',
    towerLabel: 'Language Family',
    badgeName: 'Historian',
    hasContent: true,
  },
  {
    id: 'computers-talking',
    order: 8,
    era: '1990s–2000s',
    title: 'Computers Talking to Computers',
    towerLabel: 'APIs',
    badgeName: 'Messenger',
    hasContent: true,
  },
  {
    id: 'new-helper',
    order: 9,
    era: 'Today',
    title: 'The New Helper',
    towerLabel: 'AI Tools',
    badgeName: 'Co-Pilot',
    hasContent: true,
  },
] as const;

const CAMPS_BY_ID = new Map(CAMPS.map((camp) => [camp.id, camp]));

export function getCampMeta(id: CampId): CampMeta {
  const meta = CAMPS_BY_ID.get(id);
  if (!meta) throw new Error(`Unknown camp id: ${id}`);
  return meta;
}

// Keep this file's camp list in lockstep with the canonical order.
if (CAMPS.length !== CAMP_IDS.length || CAMPS.some((c, i) => c.id !== CAMP_IDS[i])) {
  throw new Error('src/content/camps.ts is out of sync with CAMP_IDS in state/campOrder.ts');
}
