export type PersonalityId = 'lovebrain' | 'rational' | 'tsundere' | 'freebird';

export interface Personality {
  id: PersonalityId;
  name: string;
  tagline: string;
  description: string;
  traits: string[];
  emoji: string;
  rarity: number; // 1-4, higher = rarer, for tie-breaking
}

export interface Question {
  id: number;
  text: string;
  emoji: string;
  options: Option[];
}

export interface Option {
  text: string;
  emoji: string;
  scores: Record<PersonalityId, number>;
}

export interface TestState {
  currentStep: number;
  answers: number[];
  resultType: PersonalityId | null;
}
