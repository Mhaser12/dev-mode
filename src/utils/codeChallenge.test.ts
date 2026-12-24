import test from 'node:test';
import assert from 'node:assert/strict';
import { CODE_CHALLENGES } from '../data/portfolioData';
import { computeChallengeScore, evaluateChallengeAnswer } from './codeChallenge';

test('evaluateChallengeAnswer marks right and wrong answers accurately', () => {
  const ch = CODE_CHALLENGES[0];
  const right = evaluateChallengeAnswer(ch, ch.correctOptionId);
  assert.equal(right.isCorrect, true);

  const wrong = evaluateChallengeAnswer(ch, 'a');
  assert.equal(wrong.isCorrect, false);
  assert.ok(wrong.explanation.length > 0);
});

test('computeChallengeScore tracks answered and correct totals', () => {
  const score = computeChallengeScore(CODE_CHALLENGES, {
    [CODE_CHALLENGES[0].id]: CODE_CHALLENGES[0].correctOptionId,
    [CODE_CHALLENGES[1].id]: 'a',
  });
  assert.equal(score.answered, 2);
  assert.equal(score.correct, 1);
  assert.equal(score.total, CODE_CHALLENGES.length);
});
