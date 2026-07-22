/** Guide (Bit) dialogue and scripted data for Camp 8 — Computers Talking to Computers. */
export const CAMP8_CONTENT = {
  intro: [
    'The internet lets computers send messages to each other.',
    'An API is an agreed-upon way for one program to ask another a question.',
    'REST is a popular, simple style of doing that, built on the same system your browser uses.',
  ],
  pain: [
    "Your app wants today's weather — but it has no thermometer.",
    "It can't invent the answer. It has to ask someone who knows.",
  ],
  askIntro: ['Pick a question, then press ASK.'],
  askSuccess: [
    'An envelope went out, and an envelope came back.',
    'Device A → request → Device B → response → Device A.',
  ],
  sendIntro: [
    'Now try SEND instead of ASK.',
    'This time, your device is the one sending information, not just asking for it.',
  ],
  sendSuccess: ['You just sent data to another computer, not just asked a question.'],
  outro: ['You just made your first API calls.', 'Badge earned: Messenger!'],
} as const;

export interface WeatherQuestion {
  id: string;
  question: string;
  city: string;
  temp: string;
}

export const WEATHER_QUESTIONS: readonly WeatherQuestion[] = [
  { id: 'kochi', question: "What's the weather in Kochi?", city: 'Kochi', temp: '31°C' },
  { id: 'reykjavik', question: "What's the weather in Reykjavik?", city: 'Reykjavik', temp: '6°C' },
];

export interface LeaderboardEntry {
  name: string;
  score: number;
}

/** Pre-existing entries shown before the learner sends their own — this
 * "leaderboard" is entirely local to the session, never persisted or sent
 * anywhere real (PRD §7). */
export const STARTING_LEADERBOARD: readonly LeaderboardEntry[] = [
  { name: 'Ada', score: 12 },
  { name: 'Grace', score: 9 },
];
