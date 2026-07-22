import type { BadgeId } from '../state/campOrder';

export interface BadgeMeta {
  id: BadgeId;
  name: string;
  icon: string;
}

/** Displayed in the same order as CAMP_IDS / BADGE_IDS. */
export const BADGES: readonly BadgeMeta[] = [
  { id: 'switch-flipper', name: 'Switch Flipper', icon: '🔌' },
  { id: 'assembler', name: 'Assembler', icon: '🛠️' },
  { id: 'formula-translator', name: 'Formula Translator', icon: '➗' },
  { id: 'bootstrapper', name: 'Bootstrapper', icon: '🪜' },
  { id: 'world-traveler', name: 'World Traveler', icon: '🌍' },
  { id: 'live-performer', name: 'Live Performer', icon: '🎤' },
  { id: 'historian', name: 'Historian', icon: '🌳' },
  { id: 'messenger', name: 'Messenger', icon: '✉️' },
  { id: 'co-pilot', name: 'Co-Pilot', icon: '🤝' },
] as const;
