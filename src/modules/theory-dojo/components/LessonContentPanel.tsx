import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRightIcon, CheckIcon, BookOpenIcon, Code2Icon, FileTextIcon } from 'lucide-react';
import { Lesson } from '../types/theoryDojo';
import { CodeBlock } from './CodeBlock';

interface LessonContentPanelProps {
  lesson: Lesson;
  nextLesson?: Lesson | null;
  onGoToPuzzle: () => void;
}

export function LessonContentPanel({ lesson, nextLesson, onGoToPuzzle }: LessonContentPanelProps) {
  const navigate = useNavigate();

  return (
    <div className="mt-8 space-y-8">
      {/* Dynamic Note Sections from Database */}
      {lesson.sections && lesson.sections.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-zinc-900 dark:text-white font-bold text-lg border-b border-zinc-200 dark:border-zinc-800 pb-3">
            <BookOpenIcon className="h-5 w-5 text-blue-600" />
            <h3>Lesson Notes & Concepts</h3>
          </div>

          <div className="grid gap-6">
            {lesson.sections.map((section) => (
              <div
                key={section.sectionId}
                className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 shadow-sm space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-semibold text-zinc-900 dark:text-white">
                    {section.title}
                  </h4>
                  {section.label && (
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                      {section.label}
                    </span>
                  )}
                </div>

                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {section.body}
                </p>

                {section.code && (
                  <CodeBlock
                    code={section.code}
                    label={section.label || 'Example'}
                    copyable
                    lineNumbers
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Strip: Solve Puzzle or Continue */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Challenge Prompt Card */}
        <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white shadow-xl shadow-blue-600/10 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-blue-100 text-xs font-semibold uppercase tracking-wider">
              <Code2Icon className="h-4 w-4" />
              <span>Interactive Knowledge Check</span>
            </div>
            <h4 className="mt-2 text-xl font-bold">Solve Lesson {lesson.order} Dojo Puzzle</h4>
            <p className="mt-1 text-sm text-blue-100/90 leading-relaxed">
              Reinforce what you just learned. Write code, pass the live tests, and earn +25 XP!
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToPuzzle}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-white text-blue-700 font-semibold px-5 py-3 text-sm shadow-md transition-all hover:bg-blue-50 hover:shadow-lg active:scale-95"
          >
            <span>Launch Code Challenge</span>
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        </div>

        {/* Next Lesson Preview */}
        {nextLesson ? (
          <div
            onClick={() => navigate(`/theory-dojo/lesson/${nextLesson.lessonId}`)}
            className="group cursor-pointer rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 shadow-sm hover:border-blue-400 dark:hover:border-blue-600 transition-all flex flex-col justify-between"
          >
            <div>
              <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
                Next in curriculum
              </span>
              <h4 className="mt-2 text-lg font-bold text-zinc-900 dark:text-white group-hover:text-blue-600 transition-colors">
                {nextLesson.title}
              </h4>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                Lesson {nextLesson.order} • {nextLesson.minutes} minutes
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between text-xs font-semibold text-blue-600">
              <span>Preview Next Lesson</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        ) : (
          <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 p-6 flex flex-col justify-center items-center text-center">
            <span className="text-2xl mb-2">🎉</span>
            <h4 className="text-base font-bold text-zinc-900 dark:text-white">Curriculum Complete</h4>
            <p className="text-xs text-zinc-500 mt-1 max-w-xs">
              You have reached the end of React Fundamentals! Great job mastering the basics.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
