import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CircleCheckIcon, InfoIcon, XIcon } from 'lucide-react';
import { CodeBlock } from '../code/CodeBlock';
import { Button } from '../ui/Button';
import { StreakFlame } from '../ui/StreakFlame';
import { checkpoint } from '../../data/course';
import type { CheckpointQuestion } from '../../types/learning';

interface CheckpointModalProps {
  open: boolean;
  timeLabel: string;
  question?: CheckpointQuestion;
  onClose: () => void;
  onContinue: () => void;
}

type Status = 'idle' | 'wrong' | 'correct';

export function CheckpointModal({ open, timeLabel, question, onClose, onContinue }: CheckpointModalProps) {
  const [value, setValue] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [tries, setTries] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const activeQ = question || checkpoint;

  useEffect(() => {
    if (!open) return;
    setValue('');
    setStatus('idle');
    setTries(0);
    const t = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const check = () => {
    const clean = value.trim().toLowerCase();
    const correct = activeQ.answers.some((a) => a.trim().toLowerCase() === clean);
    setStatus(correct ? 'correct' : 'wrong');
    setTries((n) => n + 1);
  };

  const blankTone =
    status === 'correct'
      ? 'border-code-string text-code-string'
      : status === 'wrong'
      ? 'border-danger text-code-tag'
      : 'border-primary-400 text-code-text';

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4">
          <motion.div
            className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkpoint-title"
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-line md:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-lg p-1.5 text-muted transition-colors duration-150 hover:bg-subtle hover:text-ink"
            >
              <XIcon className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <StreakFlame className="h-4 w-4" />
              <span>Checkpoint · {timeLabel}</span>
            </div>

            <h2 id="checkpoint-title" className="mt-2 text-2xl font-bold tracking-tight">
              {activeQ.prompt}
            </h2>

            <div className="mt-5">
              <CodeBlock
                code={activeQ.code}
                label={activeQ.label}
                renderBlank={() => (
                  <input
                    ref={inputRef}
                    value={value}
                    onChange={(e) => {
                      setValue(e.target.value);
                      if (status !== 'idle') setStatus('idle');
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        if (status === 'correct') onContinue();
                        else check();
                      }
                    }}
                    placeholder="property"
                    className={`mx-1 inline-block h-7 w-28 rounded border bg-white/5 px-1.5 font-mono text-sm outline-none transition-colors duration-150 ${blankTone}`}
                  />
                )}
              />
            </div>

            {status === 'wrong' && (
              <p className="mt-3 flex items-center gap-2 text-sm text-danger" role="alert">
                <InfoIcon className="h-4 w-4 shrink-0" />
                {activeQ.explanation ? `Hint: ${activeQ.explanation}` : 'Not quite. Check your syntax and try again.'}
              </p>
            )}

            {status === 'correct' && (
              <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-success" role="alert">
                <CircleCheckIcon className="h-4 w-4 shrink-0 fill-success text-white" />
                {activeQ.explanation || 'Spot on! Correct answer.'}
              </p>
            )}

            <div className="mt-6 flex justify-end gap-3">
              {status === 'correct' ? (
                <Button onClick={onContinue}>Continue video</Button>
              ) : (
                <>
                  <Button variant="secondary" onClick={onClose}>
                    Skip for now
                  </Button>
                  <Button onClick={check}>Check answer</Button>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
