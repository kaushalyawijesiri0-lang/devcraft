import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeftIcon, ArrowRightIcon, CircleCheckIcon, FileTextIcon } from 'lucide-react';
import { toast } from 'sonner';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { Panel } from '../../components/ui/Panel';
import { Button } from '../../components/ui/Button';
import { ButtonLink } from '../../components/ui/ButtonLink';
import { MentorHelpButton } from '../../components/ui/MentorHelpButton';
import { StreakFlame } from '../../components/ui/StreakFlame';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { AnswerReviewItem } from '../../components/result/AnswerReviewItem';
import { puzzleQuestions } from '../../data/puzzle';
import { course } from '../../data/course';

export function PuzzleComplete() {
  const reduce = useReducedMotion();
  const navigate = useNavigate();
  const [showReview, setShowReview] = useState(false);
  const state = useLocation().state as { answers?: Record<number, string> } | null;
  const answers = state?.answers ?? Object.fromEntries(puzzleQuestions.map((q) => [q.id, q.answers[0]]));
  const completedLessons = course.lessonIndex;
  const pct = (completedLessons / course.totalLessons) * 100;

  const handleNextLesson = () => {
    toast.success('Lesson 5 · State and events unlocked');
    navigate('/theory-dojo?lesson=5');
  };

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <Breadcrumbs items={[{ label: 'Theory Dojo', to: '/theory-dojo' }, { label: 'Puzzle result' }]} />
          <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">{course.lessonTitle}</h1>
          <p className="mt-2 text-muted">
            {course.title} · Lesson {course.lessonIndex} of {course.totalLessons}
          </p>
        </div>
        <MentorHelpButton />
      </div>

      <Panel className="mx-auto mt-8 max-w-2xl p-6 text-center md:p-10">
        <motion.div
          className="relative mx-auto w-fit"
          initial={reduce ? false : { scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 420, damping: 18 }}
        >
          <StreakFlame className="h-20 w-20" />
          <CircleCheckIcon className="absolute -bottom-1 -right-2 h-9 w-9 fill-success text-white" />
        </motion.div>
        <h2 className="mt-6 text-3xl font-bold tracking-tight md:text-[40px] md:leading-tight">Lesson completed!</h2>
        <p className="mt-2 text-lg font-medium text-muted">You mastered {course.lessonTitle}.</p>

        <div className="mx-auto mt-7 max-w-sm rounded-2xl border border-success-100 bg-success-50 px-6 py-5">
          <p className="text-4xl font-bold tracking-tight text-success-700">
            {puzzleQuestions.length} / {puzzleQuestions.length} correct
          </p>
          <p className="mt-1 text-muted">Attempt {course.attempt}</p>
          <p className="mt-3 inline-flex items-center gap-2 font-semibold text-success-700">
            <CircleCheckIcon className="h-5 w-5 fill-success text-white" />
            Passed · 100%
          </p>
        </div>

        <div className="my-7 h-px bg-line" />
        <div className="flex items-center justify-center gap-3">
          <StreakFlame className="h-7 w-7" />
          <p className="text-xl font-bold">{course.streakDays + 1}-day streak</p>
        </div>
        <p className="mt-1 text-muted">Today's lesson complete!</p>
        <div className="my-7 h-px bg-line" />

        <div className="mb-2 flex items-center justify-between text-sm">
          <p>
            <span className="font-semibold">{course.title}</span>
            <span className="text-muted">
              {' '}
              · {completedLessons} of {course.totalLessons} lessons completed
            </span>
          </p>
          <span className="font-mono text-muted">{pct}%</span>
        </div>
        <ProgressBar value={pct} label="Course progress" />

        <Button size="lg" className="mt-7 w-full" onClick={handleNextLesson}>
          Next lesson
          <ArrowRightIcon className="h-4 w-4 transition-transform duration-150 ease-snappy group-hover:translate-x-0.5" />
        </Button>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Button variant="secondary" size="lg" onClick={() => setShowReview((s) => !s)} aria-expanded={showReview}>
            <FileTextIcon className="h-4 w-4" />
            {showReview ? 'Hide answers' : 'Review answers'}
          </Button>
          <ButtonLink to="/theory-dojo" variant="secondary" size="lg">
            <ArrowLeftIcon className="h-4 w-4 transition-transform duration-150 ease-snappy group-hover:-translate-x-0.5" />
            Back to lessons
          </ButtonLink>
        </div>

        <AnimatePresence initial={false}>
          {showReview && (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className="mt-6 space-y-3 overflow-hidden text-left"
            >
              {puzzleQuestions.map((q, i) => (
                <AnswerReviewItem key={q.id} question={q} number={i + 1} userAnswer={answers[q.id]} correct />
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </Panel>
    </div>
  );
}
