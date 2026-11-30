import React, { useState } from 'react';
import {
  SparklesIcon,
  HelpCircleIcon,
  ArrowRightIcon,
  CheckCircle2Icon,
  AlertCircleIcon,
  PlayIcon,
  RotateCcwIcon,
} from 'lucide-react';
import { Puzzle, VerificationResponse } from '../../types/theoryDojo';
import { verifyPuzzleSubmission } from '../../api/theoryDojoApi';
import { CodeBlock } from '../CodeBlock';

interface CodePuzzleProps {
  puzzle: Puzzle;
  lessonId: number;
  onSolved?: (xp: number) => void;
  onNextLesson?: () => void;
}

export function CodePuzzle({ puzzle, lessonId, onSolved, onNextLesson }: CodePuzzleProps) {
  const [answer, setAnswer] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [result, setResult] = useState<VerificationResponse | null>(null);
  const [showHint, setShowHint] = useState(false);

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!answer.trim() || isVerifying) return;

    setIsVerifying(true);
    try {
      const response = await verifyPuzzleSubmission(puzzle.puzzleId, answer);
      setResult(response);
      if (response.isCorrect && response.xpAwarded > 0) {
        onSolved?.(response.xpAwarded);
      }
    } catch {
      setResult({
        success: false,
        isCorrect: false,
        xpAwarded: 0,
        hint: puzzle.hint || 'Check syntax and try again.',
      });
    } finally {
      setIsVerifying(false);
    }
  };

  const resetChallenge = () => {
    setAnswer('');
    setResult(null);
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 md:p-8 shadow-sm space-y-6">
      {/* Header Info */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 dark:bg-blue-950/60 px-3 py-1 text-xs font-semibold text-blue-700 dark:text-blue-400">
              <SparklesIcon className="h-3.5 w-3.5" />
              <span>{puzzle.topic || 'Concept Verification'}</span>
            </span>
            <span className="text-xs text-zinc-500 font-medium">
              +{puzzle.xpReward} XP Reward
            </span>
          </div>
          <h3 className="mt-2 text-xl font-bold text-zinc-900 dark:text-white">
            {puzzle.prompt}
          </h3>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            {puzzle.instruction}
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {puzzle.hint && (
            <button
              type="button"
              onClick={() => setShowHint(!showHint)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3.5 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <HelpCircleIcon className="h-4 w-4 text-amber-500" />
              <span>{showHint ? 'Hide Hint' : 'Get Hint'}</span>
            </button>
          )}
          {result && (
            <button
              type="button"
              onClick={resetChallenge}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              title="Reset input"
            >
              <RotateCcwIcon className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Optional Hint Banner */}
      {showHint && puzzle.hint && (
        <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 p-4 text-xs text-amber-800 dark:text-amber-300 flex items-start gap-3">
          <HelpCircleIcon className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
          <div>
            <span className="font-bold">Coach's Hint: </span>
            <span>{puzzle.hint}</span>
          </div>
        </div>
      )}

      {/* Interactive Code Blank */}
      <div className="space-y-4">
        <CodeBlock
          code={puzzle.code}
          label={puzzle.fileName || 'Solution.jsx'}
          lineNumbers
          renderBlank={() => (
            <input
              type="text"
              value={answer}
              disabled={result?.isCorrect}
              onChange={(e) => setAnswer(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSubmit();
                }
              }}
              placeholder="type code here..."
              className={`inline-block font-mono text-sm px-2.5 py-1 rounded-md border text-center transition-all focus:outline-none focus:ring-2 ${
                result?.isCorrect
                  ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300 font-bold'
                  : result && !result.isCorrect
                  ? 'bg-rose-950/80 border-rose-500 text-rose-200 focus:ring-rose-400'
                  : 'bg-zinc-800 border-zinc-600 text-amber-300 focus:ring-blue-400 focus:border-blue-400'
              }`}
              style={{ width: `${Math.max(answer.length * 10 + 40, 140)}px` }}
            />
          )}
        />
      </div>

      {/* Verification Feedback Banner */}
      {result && (
        <div
          className={`rounded-2xl p-4 md:p-5 border transition-all ${
            result.isCorrect
              ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
              : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200'
          }`}
        >
          <div className="flex items-start gap-3">
            {result.isCorrect ? (
              <CheckCircle2Icon className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <AlertCircleIcon className="h-5 w-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
            )}
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold">
                  {result.isCorrect ? 'Code Verified! Puzzle Solved' : 'Not quite right yet'}
                </h4>
                {result.isCorrect && (
                  <span className="rounded-full bg-emerald-200 dark:bg-emerald-800/60 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:text-emerald-200">
                    +{result.xpAwarded} XP
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs leading-relaxed opacity-90">
                {result.isCorrect
                  ? result.explanation || puzzle.explanation || 'Excellent work! Your code passed all validation tests.'
                  : result.hint || puzzle.hint || 'Review the requirements and verify your syntax.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Submit / Continue Button Strip */}
      <div className="flex items-center justify-between pt-2">
        <span className="text-xs text-zinc-500">
          Press <kbd className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 font-mono text-[10px]">Enter</kbd> to verify
        </span>

        {result?.isCorrect ? (
          <button
            type="button"
            onClick={onNextLesson}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-2.5 text-sm shadow-lg shadow-emerald-600/20 transition-all hover:scale-[1.02] active:scale-95"
          >
            <span>Proceed to Next Lesson</span>
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => handleSubmit()}
            disabled={!answer.trim() || isVerifying}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold px-6 py-2.5 text-sm shadow-lg shadow-blue-600/20 transition-all hover:scale-[1.02] active:scale-95"
          >
            {isVerifying ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                <span>Verifying on Backend...</span>
              </>
            ) : (
              <>
                <PlayIcon className="h-4 w-4 fill-current" />
                <span>Run & Verify Code</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
