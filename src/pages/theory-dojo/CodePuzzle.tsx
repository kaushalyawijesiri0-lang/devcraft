import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRightIcon, CircleCheckIcon } from 'lucide-react';
import { BackLink } from '../../components/ui/BackLink';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { Panel } from '../../components/ui/Panel';
import { Button } from '../../components/ui/Button';
import { MentorHelpButton } from '../../components/ui/MentorHelpButton';
import { CodeBlock } from '../../components/code/CodeBlock';
import { QuestionStepper } from '../../components/puzzle/QuestionStepper';
import { HintPanel } from '../../components/puzzle/HintPanel';
import { usePuzzle } from '../../hooks/usePuzzle';
import type { CourseInfo, PuzzleQuestion } from '../../types/learning';

interface CodePuzzleProps {
  course?: Partial<CourseInfo>;
  questions?: PuzzleQuestion[];
}

export function CodePuzzle({ course, questions = [] }: CodePuzzleProps) {
  const navigate = useNavigate();
  const puzzle = usePuzzle(questions, 0);
  const { current, index, direction, isLast, answers } = puzzle;
  const total = questions.length;
  const value = current ? answers[current.id] ?? '' : '';

  const submit = () => {
    const target = total > 0 && puzzle.score === total ? '/theory-dojo/result/complete' : '/theory-dojo/result/practice';
    navigate(target, { state: { answers, questions, course } });
  };

  const advance = () => (isLast ? submit() : puzzle.next());

  return (
    <div>
      <BackLink to="/theory-dojo" label="Back to lesson" />
      <div className="mt-5">
        <Breadcrumbs
          items={[
            { label: 'Theory Dojo', to: '/theory-dojo' },
            { label: course?.title ?? 'Course', to: '/theory-dojo/progress' },
            { label: course?.lessonTitle ?? 'Lesson' },
          ]}
        />
      </div>
      <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-[40px] md:leading-tight">Code Puzzle</h1>
      <p className="mt-2 font-medium text-muted">
        Attempt {course?.attempt ?? 1} · Question {total > 0 ? index + 1 : 0} of {total}
      </p>
      <p className="mt-3 text-muted">Answer all questions correctly to complete this lesson.</p>

      {total === 0 || !current ? (
        <Panel className="mt-6 p-6 md:p-7">
          <p className="text-sm text-muted">No puzzle questions available.</p>
        </Panel>
      ) : (
        <>
          <div className="mt-6">
            <QuestionStepper
              questions={questions}
              currentIndex={index}
              isAnswered={puzzle.isAnswered}
              onSelect={puzzle.goTo}
            />
          </div>

          <Panel className="mt-6 overflow-hidden p-5 md:p-7">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -16 }}
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              >
                <p className="font-mono text-xs font-medium text-primary">{current.topic}</p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">{current.prompt}</h2>
                <p className="mt-2 text-muted">{current.instruction}</p>

                <CodeBlock
                  className="mt-6"
                  code={current.code}
                  label={current.fileName}
                  meta="JavaScript (React)"
                  lineNumbers
                  renderBlank={() => (
                    <input
                      key={current.id}
                      autoFocus
                      value={value}
                      onChange={(e) => puzzle.setAnswer(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && value.trim()) advance();
                      }}
                      aria-label={`Answer for question ${index + 1}`}
                      placeholder="type here"
                      autoComplete="off"
                      spellCheck={false}
                      className="mx-1 h-8 w-44 rounded-md border border-white/25 bg-white/5 px-2 align-middle font-mono text-code-string outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-code-muted focus:border-primary-400 focus:ring-2 focus:ring-primary/40"
                    />
                  )}
                />

                {current.hint && (
                  <div className="mt-6">
                    <HintPanel key={current.id} id={`hint-${current.id}`} hint={current.hint} />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
              <MentorHelpButton />
              <div className="flex flex-1 flex-wrap items-center justify-end gap-3">
                <AnimatePresence>
                  {value.trim() && (
                    <motion.span
                      initial={{ opacity: 0, x: 6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="mr-auto inline-flex items-center gap-1.5 text-sm font-medium text-success sm:mr-2"
                      aria-live="polite"
                    >
                      <CircleCheckIcon className="h-4 w-4" />
                      Answer saved
                    </motion.span>
                  )}
                </AnimatePresence>
                <Button variant="secondary" onClick={puzzle.previous} disabled={index === 0}>
                  Previous
                </Button>
                <Button onClick={advance}>
                  {isLast ? 'Submit answers' : 'Next question'}
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-150 ease-snappy group-hover:translate-x-0.5" />
                </Button>
              </div>
            </div>
          </Panel>
        </>
      )}
    </div>
  );
}
