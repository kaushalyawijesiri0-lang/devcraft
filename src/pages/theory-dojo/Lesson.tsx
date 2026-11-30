import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';
import { LessonHeader } from '../../components/lesson/LessonHeader';
import { CourseSidebar } from '../../components/lesson/CourseSidebar';
import { LessonContentPanel, LessonTab } from '../../components/lesson/LessonContentPanel';
import { ButtonLink } from '../../components/ui/ButtonLink';
import { MentorHelpButton } from '../../components/ui/MentorHelpButton';
import { useScreenInit } from '../../useScreenInit.js';

export function Lesson() {
  const screenInit = useScreenInit() as { tab?: string };
  const [params, setParams] = useSearchParams();
  const tab: LessonTab = (params.get('tab') ?? screenInit.tab) === 'video' ? 'video' : 'notes';

  return (
    <div>
      <LessonHeader />
      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
        <div className="order-2 lg:order-1">
          <CourseSidebar />
        </div>
        <div className="order-1 min-w-0 lg:order-2">
          <LessonContentPanel
            tab={tab}
            onTabChange={(next) => setParams(next === 'video' ? { tab: 'video' } : {}, { replace: true })}
          />

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <ButtonLink to="/theory-dojo/puzzle" size="lg">
              Start puzzle
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-150 ease-snappy group-hover:translate-x-0.5" />
            </ButtonLink>
            <MentorHelpButton size="lg" />
          </div>
        </div>
      </div>
    </div>
  );
}
