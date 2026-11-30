import React from 'react';
import { ArrowRightIcon, CheckIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { VideoPlayer } from './VideoPlayer';
import { learningOutcomes, nextUp, videoLesson } from '../../data/course';

export function VideoPanel() {
  return (
    <div>
      <VideoPlayer />
      <p className="mt-4 text-sm text-muted">
        {videoLesson.caption} Press play — a quick checkpoint pops up at 03:20.
      </p>
      <div className="mt-8 grid gap-8 md:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="text-lg font-semibold">What you'll learn</h2>
          <ul className="mt-3 space-y-2.5">
            {learningOutcomes.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[15px] text-ink/80">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <Link
          to="/theory-dojo/puzzle"
          className="group flex flex-col justify-between rounded-xl border border-line p-4 text-left transition-[border-color,transform,box-shadow] duration-150 ease-snappy hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_12px_28px_-18px_rgba(37,99,235,0.6)]"
        >
          <span className="text-sm font-medium text-muted">Next up</span>
          <span className="mt-3 flex items-end justify-between gap-3">
            <span>
              <span className="block font-semibold text-ink">{nextUp.title}</span>
              <span className="mt-0.5 block text-sm text-muted">{nextUp.meta}</span>
            </span>
            <ArrowRightIcon className="h-5 w-5 text-primary transition-transform duration-150 group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    </div>
  );
}
