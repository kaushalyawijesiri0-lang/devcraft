import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeftIcon,
  PlayCircleIcon,
  BookOpenIcon,
  Code2Icon,
  SparklesIcon,
  CheckCircle2Icon,
} from 'lucide-react';
import { toast } from 'sonner';
import { Lesson, Puzzle, UserProgress } from '../types/theoryDojo';
import {
  fetchLessons,
  fetchLessonById,
  fetchPuzzles,
  fetchUserProgress,
} from '../api/theoryDojoApi';
import { VideoPlayer } from '../components/VideoPlayer';
import { CourseSidebar } from '../components/CourseSidebar';
import { LessonContentPanel } from '../components/LessonContentPanel';
import { CodePuzzle } from '../components/puzzle/CodePuzzle';

export function TheoryDojoLessonPage() {
  const { lessonId = '1' } = useParams();
  const navigate = useNavigate();

  const currentId = parseInt(lessonId, 10) || 1;

  const [activeTab, setActiveTab] = useState<'video' | 'notes' | 'puzzle'>('video');
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [allLessons, setAllLessons] = useState<Lesson[]>([]);
  const [puzzles, setPuzzles] = useState<Puzzle[]>([]);
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      setIsLoading(true);
      try {
        const [curLesson, lessonsList, puzzlesList, userProg] = await Promise.all([
          fetchLessonById(currentId),
          fetchLessons('react-fundamentals'),
          fetchPuzzles('react-fundamentals'),
          fetchUserProgress('kaushalya@devcraft.io'),
        ]);

        if (isMounted) {
          setLesson(curLesson);
          setAllLessons(lessonsList);
          setPuzzles(puzzlesList);
          setProgress(userProg);
          setActiveTab('video'); // Default to video when changing lessons
        }
      } catch (err) {
        console.error('Failed to load lesson', err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    loadData();
    return () => {
      isMounted = false;
    };
  }, [currentId]);

  // Find puzzle for this lesson
  const currentPuzzle =
    puzzles.find((p) => p.puzzleId === currentId) || puzzles[0] || null;

  // Next lesson
  const nextLesson = allLessons.find((l) => l.lessonId === currentId + 1) || null;

  const handleLessonCompleted = () => {
    toast.success('Video completed! Take on the Dojo Puzzle below.');
  };

  const handlePuzzleSolved = (xpAwarded: number) => {
    toast.success(`Puzzle Solved! +${xpAwarded} XP awarded to your profile.`);
    setProgress((prev) => {
      if (!prev) return prev;
      const completed = new Set(prev.completedLessons);
      completed.add(currentId);
      const solved = new Set(prev.solvedPuzzles);
      if (currentPuzzle) solved.add(currentPuzzle.puzzleId);
      return {
        ...prev,
        totalXp: prev.totalXp + xpAwarded,
        completedLessons: Array.from(completed),
        solvedPuzzles: Array.from(solved),
      };
    });
  };

  const handleGoToNextLesson = () => {
    if (nextLesson) {
      navigate(`/theory-dojo/lesson/${nextLesson.lessonId}`);
    } else {
      toast.success('Congratulations! You completed the full curriculum!');
      navigate('/theory-dojo');
    }
  };

  if (isLoading || !lesson) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="flex items-center gap-3 text-zinc-500">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
          <span className="text-sm font-medium">Loading lesson {currentId}...</span>
        </div>
      </div>
    );
  }

  const isLessonComplete = progress?.completedLessons?.includes(currentId);

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6 animate-fadeIn">
      {/* Top Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div className="flex items-center gap-4">
          <Link
            to="/theory-dojo"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            title="Back to Course Overview"
          >
            <ArrowLeftIcon className="h-4 w-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                React Fundamentals • Lesson {lesson.order} of {allLessons.length}
              </span>
              {isLessonComplete && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2Icon className="h-3 w-3" />
                  Completed
                </span>
              )}
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-zinc-900 dark:text-white">
              {lesson.title}
            </h1>
          </div>
        </div>

        {/* Tab View Switcher */}
        <div className="flex items-center rounded-xl bg-zinc-100 dark:bg-zinc-800 p-1 border border-zinc-200 dark:border-zinc-700/60">
          <button
            type="button"
            onClick={() => setActiveTab('video')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'video'
                ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-sm'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            <PlayCircleIcon className="h-3.5 w-3.5" />
            <span>Video & Notes</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('puzzle')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'puzzle'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400'
            }`}
          >
            <Code2Icon className="h-3.5 w-3.5" />
            <span>Dojo Puzzle</span>
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
          </button>
        </div>
      </div>

      {/* Main Content + Sidebar Layout */}
      <div className="flex flex-col lg:flex-row items-start gap-8">
        {/* Left Area: Player or Puzzle */}
        <div className="flex-1 w-full min-w-0">
          {activeTab === 'video' ? (
            <div className="space-y-6">
              {/* Workable HTML5 Video Player */}
              <VideoPlayer
                video={lesson.video}
                title={lesson.title}
                onComplete={handleLessonCompleted}
              />

              {/* Lesson Notes & Outcomes */}
              <LessonContentPanel
                lesson={lesson}
                nextLesson={nextLesson}
                onGoToPuzzle={() => setActiveTab('puzzle')}
              />
            </div>
          ) : (
            <div className="space-y-6">
              {currentPuzzle ? (
                <CodePuzzle
                  puzzle={currentPuzzle}
                  lessonId={currentId}
                  onSolved={handlePuzzleSolved}
                  onNextLesson={handleGoToNextLesson}
                />
              ) : (
                <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 text-center">
                  <p className="text-zinc-500">No puzzle assigned to this lesson yet.</p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('video')}
                    className="mt-4 text-xs font-semibold text-blue-600"
                  >
                    Return to Video
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Sidebar: Dynamic Lesson List */}
        <CourseSidebar
          lessons={allLessons}
          activeLessonId={currentId}
          userProgress={progress}
          courseTitle="React Fundamentals"
        />
      </div>
    </div>
  );
}
