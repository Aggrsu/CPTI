import type { PersonalityId } from '../types';
import { questions } from '../data/questions';

interface DimensionScores {
  expression: number;
  investment: number;
  romance: number;
  independence: number;
}

export function calculateDimensions(answers: number[]): DimensionScores {
  const totals: Record<PersonalityId, number> = { lovebrain: 0, rational: 0, tsundere: 0, freebird: 0 };

  questions.forEach((q, i) => {
    const choice = q.options[answers[i]];
    if (choice) {
      for (const t of Object.keys(totals) as PersonalityId[]) {
        totals[t] += choice.scores[t];
      }
    }
  });

  const maxPossible = questions.length * 2;
  const scale = (v: number) => Math.round((v / maxPossible) * 20);

  return {
    expression: scale(totals.lovebrain + totals.tsundere),
    investment: scale(totals.lovebrain + totals.rational),
    romance: scale(totals.lovebrain + totals.freebird),
    independence: scale(totals.freebird + totals.rational),
  };
}
