import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AtomIcon,
  PlayIcon,
  CheckCircle2Icon,
  ClockIcon,
  BookOpenIcon,
  TrophyIcon,
  FlameIcon,
  SparklesIcon,
} from 'lucide-react';
import { Course, Lesson, UserProgress } from '../types/theoryDojo';
import { fetchCourse, fetchLessons, fetchUserProgress } from '../api/theoryDojoApi';

export function TheoryDojoCoursePage() {
  const navigate = useNavigate();
  const [course, setCourse] = useState<Course | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      try {
        const [c, l, p] = await Promise.all([
          fetchCourse('react-fundamentals'),
          fetchLessons('react-fundamentals'),
          fetchUserProgress('kaushalya@devcraft.io'),
        ]);
        if (isMounted) {
          setCourse(c);
          setLessons(l);
          setProgress(p);
        }
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }
    loadData();
    return () => {
      isMounted = false;
    };
  }, []);

  const completedCount = progress?.completedLessons?.length || 0;
  const totalCount = lessons.length || 8;
  const progressPct = Math.round((completedCount / totalCount) * 100);

  // Resume at first uncompleted lesson, or lesson 1
  const nextLessonId =
    lessons.find((l) => !progress?.completedLessons?.includes(l.lessonId))?.lessonId || 1;

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="flex items-center gap-3 text-zinc-500">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
          <span className="text-sm font-medium">Loading Theory Dojo curriculum...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 p-4 md:p-6 animate-fadeIn">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-indigo-800 to-zinc-950 p-8 md:p-12 text-white shadow-2xl">
        <div className="absolute right-0 top-0 -mt-10 -mr-10 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md border border-white/15">
            <AtomIcon className="h-4 w-4 text-sky-300 animate-spin-slow" />
            <span>Frontend Mastery Dojo</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            {course?.title || 'React Fundamentals'}
          </h1>

          <p className="text-base md:text-lg text-blue-100/90 leading-relaxed">
            {course?.description ||
              'Master core reactive components, unidirectional props, virtual DOM and declarative state.'}
          </p>

          {/* Action Row */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => navigate(`/theory-dojo/lesson/${nextLessonId}`)}
              className="inline-flex items-center gap-2 rounded-xl bg-white text-blue-900 font-bold px-6 py-3.5 text-sm shadow-xl transition-all hover:bg-blue-50 hover:scale-[1.02] active:scale-95"
            >
              <PlayIcon className="h-4 w-4 fill-current" />
              <span>{completedCount > 0 ? 'Resume Lesson' : 'Start Course'}</span>
            </button>

            <div className="flex items-center gap-6 px-4 py-2 rounded-xl bg-black/30 backdrop-blur-md border border-white/10 text-xs">
              <div className="flex items-center gap-2">
                <TrophyIcon className="h-4 w-4 text-amber-400" />
                <span>{progress?.totalXp || 120} XP Earned</span>
              </div>
              <div className="flex items-center gap-2">
                <FlameIcon className="h-4 w-4 text-orange-400" />
                <span>{progress?.streakDays || 4} Day Streak</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 shadow-sm">
          <div className="flex items-center gap-2 text-zinc-500 text-xs font-medium">
            <BookOpenIcon className="h-4 w-4 text-blue-600" />
            <span>Total Lessons</span>
          </div>
          <div className="mt-2 text-2xl font-bold text-zinc-900 dark:text-white">
            {totalCount} Modules
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 shadow-sm">
          <div className="flex items-center gap-2 text-zinc-500 text-xs font-medium">
            <ClockIcon className="h-4 w-4 text-emerald-600" />
            <span>Estimated Duration</span>
          </div>
          <div className="mt-2 text-2xl font-bold text-zinc-900 dark:text-white">
            ~35 Minutes
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 shadow-sm">
          <div className="flex items-center gap-2 text-zinc-500 text-xs font-medium">
            <CheckCircle2Icon className="h-4 w-4 text-purple-600" />
            <span>Completion Rate</span>
          </div>
          <div className="mt-2 text-2xl font-bold text-zinc-900 dark:text-white">
            {progressPct}%
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 shadow-sm">
          <div className="flex items-center gap-2 text-zinc-500 text-xs font-medium">
            <SparklesIcon className="h-4 w-4 text-amber-500" />
            <span>Available XP</span>
          </div>
          <div className="mt-2 text-2xl font-bold text-zinc-900 dark:text-white">
            250 XP
          </div>
        </div>
      </div>

      {/* Curriculum List */}
      <div className="rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 md:p-8 shadow-sm space-y-6">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
            Course Curriculum
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            Learn with targeted video explanations, interactive notes, and live Dojo puzzles.
          </p>
        </div>

        <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {lessons.map((lesson) => {
            const isDone = progress?.completedLessons?.includes(lesson.lessonId);
            return (
              <div
                key={lesson.lessonId}
                onClick={() => navigate(`/theory-dojo/lesson/${lesson.lessonId}`)}
                className="group py-4.5 flex items-center justify-between cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-800/40 px-4 -mx-4 rounded-xl transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div
                    className={`h-9 w-9 rounded-full flex items-center justify-center shrink-0 text-sm font-semibold ${
                      isDone
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 group-hover:bg-blue-600 group-hover:text-white transition-colors'
                    }`}
                  >
                    {isDone ? <CheckCircle2Icon className="h-5 w-5" /> : lesson.order}
                  </div>

                  <div className="min-w-0">
                    <h4 className="text-sm font-semibold text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
                      {lesson.title}
                    </h4>
                    <span className="text-xs text-zinc-400">
                      {lesson.minutes} min lesson • Video & Notes
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    Open Lesson →
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
