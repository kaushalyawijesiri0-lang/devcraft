import type { ProgressLesson } from '../types/learning';

export const progressStats = {
  lessonsCompleted: 12,
  streakDays: 5,
  week: [
    { day: 'M', active: true },
    { day: 'T', active: true },
    { day: 'W', active: true },
    { day: 'T', active: true },
    { day: 'F', active: true },
    { day: 'S', active: false },
    { day: 'S', active: false },
  ],
};

export const progressInsight = {
  lesson: 'Components and Props',
  message: 'improved from 2/5 to 4/5. Keep going!',
};

export const progressLessons: ProgressLesson[] = [
  {
    id: 'components-props',
    title: 'Components and Props',
    course: 'React Fundamentals',
    glyph: '</>',
    tone: 'primary',
    attempts: [
      { attempt: 2, date: 'Oct 25, 2026', score: 4, total: 5 },
      { attempt: 1, date: 'Oct 24, 2026', score: 2, total: 5 },
    ],
  },
  {
    id: 'js-variables',
    title: 'JavaScript Variables',
    course: 'JavaScript Basics',
    glyph: 'JS',
    tone: 'tip',
    attempts: [{ attempt: 1, date: 'Oct 24, 2026', score: 5, total: 5 }],
  },
  {
    id: 'array-methods',
    title: 'Array Methods',
    course: 'JavaScript Basics',
    glyph: '[ ]',
    tone: 'violet',
    attempts: [
      { attempt: 3, date: 'Oct 23, 2026', score: 5, total: 5 },
      { attempt: 2, date: 'Oct 22, 2026', score: 3, total: 5 },
      { attempt: 1, date: 'Oct 21, 2026', score: 2, total: 5 },
    ],
  },
  {
    id: 'jsx-basics',
    title: 'JSX Basics',
    course: 'React Fundamentals',
    glyph: '<>',
    tone: 'success',
    attempts: [{ attempt: 1, date: 'Oct 20, 2026', score: 5, total: 5 }],
  },
];
