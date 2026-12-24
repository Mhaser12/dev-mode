import type { CodeChallenge } from '../data/portfolioData';

export interface ChallengeEvaluation {
  isCorrect: boolean;
  correctLabel: string;
  explanation: string;
}

export function evaluateChallengeAnswer(
  challenge: CodeChallenge,
  selectedOptionId: string,
): ChallengeEvaluation {
  const correctOption = challenge.options.find((o) => o.id === challenge.correctOptionId);
  return {
    isCorrect: selectedOptionId === challenge.correctOptionId,
    correctLabel: correctOption ? correctOption.label : '',
    explanation: challenge.explanation,
  };
}

export function computeChallengeScore(
  challenges: CodeChallenge[],
  answers: Record<string, string>,
): { answered: number; correct: number; total: number } {
  let answered = 0;
  let correct = 0;

  for (const ch of challenges) {
    const pick = answers[ch.id];
    if (pick) {
      answered += 1;
      if (pick === ch.correctOptionId) {
        correct += 1;
      }
    }
  }

  return { answered, correct, total: challenges.length };
}
