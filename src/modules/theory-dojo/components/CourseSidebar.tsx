import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2Icon, PlayCircleIcon, LockIcon, ArrowLeftIcon } from 'lucide-react';
import { Lesson, UserProgress } from '../types/theoryDojo';

interface CourseSidebarProps {
  lessons: Lesson[];
  activeLessonId: number;
  userProgress?: UserProgress | null;
  courseTitle?: string;
}

export function CourseSidebar({
  lessons,
  activeLessonId,
  userProgress,
  courseTitle = 'React Fundamentals',
}: CourseSidebarProps) {
  const navigate = useNavigate();

  const isCompleted = (lessonId: number) => {
    return userProgress?.completedLessons?.includes(lessonId) || false;
  };

  return (
    <aside className="w-full lg:w-80 shrink-0 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 shadow-sm flex flex-col h-full">
      {/* Header */}
      <div className="pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <Link
          to="/theory-dojo"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-blue-600 transition-colors mb-2"
        >
          <ArrowLeftIcon className="h-3.5 w-3.5" />
          <span>Curriculum Overview</span>
        </Link>
        <h3 className="text-base font-bold text-zinc-900 dark:text-white truncate">
          {courseTitle}
        </h3>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
          {lessons.length} interactive lessons
        </p>
      </div>

      {/* Lesson List */}
      <nav className="mt-4 flex-1 space-y-1.5 overflow-y-auto pr-1">
        {lessons.map((lesson) => {
          const isActive = lesson.lessonId === activeLessonId;
          const completed = isCompleted(lesson.lessonId);

          return (
            <button
              key={lesson.lessonId}
              type="button"
              onClick={() => navigate(`/theory-dojo/lesson/${lesson.lessonId}`)}
              className={`w-full text-left rounded-xl p-3 flex items-start gap-3 transition-all duration-150 ${
                isActive
                  ? 'bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/60 shadow-sm'
                  : 'hover:bg-zinc-100 dark:hover:bg-zinc-800/60 border border-transparent'
              }`}
            >
              {/* Icon Status */}
              <div className="mt-0.5 shrink-0">
                {completed ? (
                  <CheckCircle2Icon className="h-4 w-4 text-emerald-500" />
                ) : isActive ? (
                  <PlayCircleIcon className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                ) : (
                  <div className="h-4 w-4 rounded-full border border-zinc-300 dark:border-zinc-700 flex items-center justify-center text-[10px] font-medium text-zinc-400">
                    {lesson.order}
                  </div>
                )}
              </div>

              {/* Lesson Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`text-xs font-semibold truncate ${
                      isActive
                        ? 'text-blue-700 dark:text-blue-400'
                        : completed
                        ? 'text-zinc-800 dark:text-zinc-200'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    {lesson.title}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-2 text-[11px] text-zinc-400 dark:text-zinc-500">
                  <span>Lesson {lesson.order}</span>
                  <span>•</span>
                  <span>{lesson.minutes} mins</span>
                </div>
              </div>
            </button>
          );
        })}
      </nav>

      {/* Progress Footer */}
      {userProgress && (
        <div className="mt-4 pt-3 border-t border-zinc-200 dark:border-zinc-800 text-xs">
          <div className="flex items-center justify-between text-zinc-500 mb-1.5">
            <span>Course Progress</span>
            <span className="font-semibold text-zinc-900 dark:text-white">
              {Math.round(((userProgress.completedLessons?.length || 0) / (lessons.length || 1)) * 100)}%
            </span>
          </div>
          <div className="h-1.5 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full transition-all duration-300"
              style={{
                width: `${Math.round(
                  ((userProgress.completedLessons?.length || 0) / (lessons.length || 1)) * 100
                )}%`,
              }}
            />
          </div>
        </div>
      )}
    </aside>
  );
}
