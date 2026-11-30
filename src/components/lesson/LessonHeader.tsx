import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';
import { BackLink } from '../ui/BackLink';
import { StreakFlame } from '../ui/StreakFlame';
import { course } from '../../data/course';

export function LessonHeader() {
  return (
    <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div>
        <BackLink to="/theory-dojo/progress" label={course.title} />
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink md:text-[40px] md:leading-tight">
          {course.lessonTitle}
        </h1>
        <p className="mt-2 flex flex-wrap items-center gap-2 text-muted">
          {course.title}
          <span aria-hidden>·</span>
          Lesson {course.lessonIndex} of {course.totalLessons}
          <span aria-hidden>·</span>
          {course.level}
        </p>
      </div>
      <div className="flex items-center gap-5">
        <div className="flex items-center gap-2.5">
          <StreakFlame className="h-7 w-7" />
          <span className="text-lg font-bold">{course.streakDays}-day streak</span>
        </div>
        <span aria-hidden className="h-6 w-px bg-line" />
        <Link
          to="/theory-dojo/progress"
          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
        >
          My progress
          <ArrowRightIcon className="h-4 w-4 transition-transform duration-150 ease-snappy group-hover:translate-x-0.5" />
        </Link>
      </div>
    </header>
  );
}
