import type { PersonalityId } from '../types';
import { questions } from '../data/questions';

const TIEBREAKER: PersonalityId[] = ['tsundere', 'rational', 'lovebrain', 'freebird'];

export function calculateResult(answers: number[]): PersonalityId {
  const scores: Record<PersonalityId, number> = {
    lovebrain: 0,
    rational: 0,
    tsundere: 0,
    freebird: 0,
  };

  questions.forEach((q, i) => {
    const choice = q.options[answers[i]];
    if (choice) {
      for (const type of Object.keys(scores) as PersonalityId[]) {
        scores[type] += choice.scores[type];
      }
    }
  });

  const maxScore = Math.max(...Object.values(scores));
  const tied = Object.entries(scores).filter(([, v]) => v === maxScore).map(([k]) => k as PersonalityId);

  if (tied.length === 1) return tied[0];

  for (const type of TIEBREAKER) {
    if (tied.includes(type)) return type;
  }

  return tied[0];
}
