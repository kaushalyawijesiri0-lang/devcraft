export interface NoteSection {
  sectionId: string;
  title: string;
  body: string;
  label?: string;
  code?: string;
}

export interface LessonResource {
  resourceId: string;
  label: string;
  kind: 'code' | 'transcript' | 'slides' | 'link';
  url?: string;
}

export interface VideoMarker {
  time: number;
  label: string;
  description?: string;
}

export interface VideoMetadata {
  url?: string;
  durationSeconds: number;
  provider?: string;
  thumbnailUrl?: string;
  markers?: VideoMarker[];
}

export interface Lesson {
  _id?: string;
  lessonId: number;
  courseId: string;
  title: string;
  minutes: number;
  order: number;
  sections?: NoteSection[];
  resources?: LessonResource[];
  video?: VideoMetadata;
}

export interface Course {
  _id?: string;
  courseId: string;
  title: string;
  description: string;
  level: string;
  totalLessons: number;
  category: string;
  icon?: string;
}

export interface Puzzle {
  _id?: string;
  puzzleId: number;
  courseId: string;
  topic: string;
  prompt: string;
  instruction: string;
  fileName: string;
  code: string;
  answers: string[];
  hint?: string;
  explanation?: string;
  xpReward: number;
}

export interface VerificationResponse {
  success: boolean;
  isCorrect: boolean;
  xpAwarded: number;
  hint?: string | null;
  explanation?: string | null;
  message?: string;
}

export interface UserProgress {
  userEmail: string;
  courseId: string;
  totalXp: number;
  completedLessons: number[];
  solvedPuzzles: number[];
  streakDays: number;
}
