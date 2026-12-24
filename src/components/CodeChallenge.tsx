import { useState } from 'react';
import { CheckCircle2, Code2, RotateCcw, XCircle } from 'lucide-react';
import { CODE_CHALLENGES } from '../data/portfolioData';
import { computeChallengeScore, evaluateChallengeAnswer } from '../utils/codeChallenge';

export function CodeChallengeWidget() {
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const current = CODE_CHALLENGES[challengeIdx];
  const selectedId = answers[current.id];
  const evaluation = selectedId ? evaluateChallengeAnswer(current, selectedId) : null;
  const score = computeChallengeScore(CODE_CHALLENGES, answers);

  const handleSelect = (optionId: string) => {
    setAnswers((prev) => ({ ...prev, [current.id]: optionId }));
  };

  const handleReset = () => {
    setAnswers({});
    setChallengeIdx(0);
  };

  return (
    <div className="chaos-frame flex h-full flex-col justify-between border border-[#262626] bg-[#121212] p-5 md:p-6">
      <div>
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262626] pb-3">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#F5F3EE]">
            <Code2 size={14} className="text-[#FF4D00]" aria-hidden="true" />
            <span>Mini Code Challenge</span>
          </div>
          <span className="font-mono text-xs tabular-nums text-[#C6FF00]">
            Score: {score.correct} / {score.total}
          </span>
        </div>

        {/* Challenge Selector Tabs */}
        <div className="mt-4 flex items-center gap-2">
          {CODE_CHALLENGES.map((ch, idx) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => setChallengeIdx(idx)}
              aria-pressed={idx === challengeIdx}
              className={`border px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] tabular-nums transition-colors ${
                idx === challengeIdx
                  ? 'border-[#C6FF00] bg-[#C6FF00] text-[#090909]'
                  : answers[ch.id]
                    ? 'border-[#444] bg-[#1A1A1A] text-[#F5F3EE]'
                    : 'border-[#262626] text-[#8E8C86] hover:border-[#F5F3EE]'
              }`}
            >
              Q{idx + 1}
            </button>
          ))}
        </div>

        <h3 className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[#9D9B95]">
          {current.title}
        </h3>

        {/* Code Snippet */}
        <pre className="mt-3 overflow-x-auto border border-[#262626] bg-[#090909] p-4 font-mono text-xs leading-relaxed text-[#F5F3EE]">
          <code>{current.snippet}</code>
        </pre>

        <p className="mt-4 text-sm font-medium text-[#F5F3EE]">{current.prompt}</p>

        {/* Options */}
        <div className="mt-3 space-y-2">
          {current.options.map((opt) => {
            const isPicked = selectedId === opt.id;
            const isCorrect = opt.id === current.correctOptionId;

            let toneClass = 'border-[#262626] bg-[#0D0D0D] text-[#E5E3DC] hover:border-[#C6FF00]';
            if (evaluation) {
              if (isCorrect) {
                toneClass = 'border-[#C6FF00] bg-[#C6FF00]/15 text-[#C6FF00]';
              } else if (isPicked && !isCorrect) {
                toneClass = 'border-[#FF4D00] bg-[#FF4D00]/15 text-[#FF4D00]';
              } else {
                toneClass = 'border-[#1E1E1E] bg-[#0D0D0D] text-[#6E6C66]';
              }
            }

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelect(opt.id)}
                className={`flex min-h-[42px] w-full items-center justify-between border px-4 py-2.5 text-left font-mono text-xs transition-colors ${toneClass}`}
              >
                <span>{opt.label}</span>
                {evaluation && isCorrect && (
                  <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.1em]">
                    <CheckCircle2 size={14} aria-hidden="true" />
                    Correct
                  </span>
                )}
                {evaluation && isPicked && !isCorrect && (
                  <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.1em]">
                    <XCircle size={14} aria-hidden="true" />
                    Incorrect
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {evaluation && (
          <div
            role="status"
            className="mt-4 border border-[#262626] bg-[#090909] p-4 text-xs leading-relaxed text-[#C8C6BE]"
          >
            <p className={evaluation.isCorrect ? 'font-bold text-[#C6FF00]' : 'font-bold text-[#FF4D00]'}>
              {evaluation.isCorrect
                ? 'Sharp instinct.'
                : `Not quite — correct answer: ${evaluation.correctLabel}.`}
            </p>
            <p className="mt-1.5">{evaluation.explanation}</p>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="mt-5 flex items-center justify-between border-t border-[#262626] pt-4">
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#9D9B95] transition-colors hover:text-[#F5F3EE]"
        >
          <RotateCcw size={13} aria-hidden="true" />
          Reset
        </button>

        <button
          type="button"
          onClick={() => setChallengeIdx((prev) => (prev + 1) % CODE_CHALLENGES.length)}
          className="border border-[#262626] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#F5F3EE] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
        >
          Next Question
        </button>
      </div>
    </div>
  );
}
