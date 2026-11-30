import React, { useCallback, useRef, useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AtomIcon,
  CaptionsIcon,
  MaximizeIcon,
  PauseIcon,
  PlayIcon,
  Volume2Icon,
  VolumeXIcon,
} from 'lucide-react';
import { CodeBlock } from '../code/CodeBlock';
import { CheckpointModal } from './CheckpointModal';
import { useScreenInit } from '../../useScreenInit.js';
import { formatTime, clamp } from '../../utils/math';
import { videoCaptions, videoLesson, videoMarkers, checkpointQuestions } from '../../data/course';
import type { CheckpointQuestion } from '../../types/learning';

const checkpoints = videoMarkers.filter((m) => m.checkpoint).map((m) => m.sec);
const codeLineCount = videoLesson.code.split('\n').length;
const RATES = [1, 1.25, 1.5, 2];

export function VideoPlayer() {
  const screenInit = useScreenInit() as { checkpointOpen?: boolean };
  const [modalOpen, setModalOpen] = useState(Boolean(screenInit.checkpointOpen));
  const [activeQuestion, setActiveQuestion] = useState<CheckpointQuestion | undefined>(undefined);
  const [muted, setMuted] = useState(false);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(videoLesson.startSec);
  const [duration, setDuration] = useState(videoLesson.durationSec);
  const [rate, setRate] = useState(1);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const clearedCheckpoints = useRef(new Set<number>());

  const pct = duration > 0 ? (time / duration) * 100 : 0;
  const activeLine = playing ? Math.floor(time / 3) % codeLineCount : undefined;
  const caption = videoCaptions[Math.floor(time / 6) % videoCaptions.length];

  const closeModal = useCallback(() => setModalOpen(false), []);

  const play = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      setPlaying(true);
    }
  }, []);

  const pause = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    if (playing) pause();
    else play();
  }, [playing, play, pause]);

  const seek = useCallback(
    (sec: number) => {
      const next = clamp(sec, 0, duration);
      if (videoRef.current) {
        videoRef.current.currentTime = next;
      }
      setTime(next);
    },
    [duration]
  );

  const seekFromPointer = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return;
    seek(((clientX - rect.left) / rect.width) * duration);
  };

  const cycleRate = useCallback(() => {
    setRate((r) => {
      const next = RATES[(RATES.indexOf(r) + 1) % RATES.length];
      if (videoRef.current) videoRef.current.playbackRate = next;
      return next;
    });
  }, []);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else wrapperRef.current?.requestFullscreen?.();
  };

  const clear = useCallback((sec: number) => {
    clearedCheckpoints.current.add(sec);
  }, []);

  // Timeupdate handler from video element
  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const cur = videoRef.current.currentTime;
    setTime(cur);

    // Check for checkpoints
    const hit = checkpoints.find(
      (c) => !clearedCheckpoints.current.has(c) && cur >= c && cur < c + 1.2
    );
    if (hit !== undefined) {
      pause();
      clear(hit);
      const q = checkpointQuestions.find((item) => item.sec === hit);
      setActiveQuestion(q);
      setModalOpen(true);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current?.duration && !isNaN(videoRef.current.duration)) {
      setDuration(videoRef.current.duration);
    }
  };

  return (
    <>
      <div ref={wrapperRef} className="overflow-hidden rounded-2xl bg-code ring-1 ring-white/10">
        <div className="bg-dots relative cursor-pointer p-6 md:p-8" onClick={toggle}>
          <div className="flex items-center gap-3 text-code-punct">
            <AtomIcon className="h-8 w-8 text-[#61dafb]" />
            <span className="text-sm">React Fundamentals</span>
          </div>
          <h3 className="mt-4 text-2xl font-bold tracking-tight text-white md:text-3xl">
            {videoLesson.title}
          </h3>

          <div className="mt-6 grid gap-4 md:grid-cols-[1.35fr_1fr]">
            <CodeBlock code={videoLesson.code} activeLine={activeLine} className="bg-white/[0.03]" />
            <div className="flex flex-col rounded-xl bg-white/[0.04] p-3 ring-1 ring-white/10">
              <span aria-hidden className="flex gap-1.5 px-1 pb-3">
                <span className="h-2.5 w-2.5 rounded-full bg-danger" />
                <span className="h-2.5 w-2.5 rounded-full bg-tip-500" />
                <span className="h-2.5 w-2.5 rounded-full bg-success" />
              </span>
              <div className="relative overflow-hidden rounded-lg bg-zinc-950 flex-1 flex items-center justify-center min-h-[220px]">
                {/* Real HTML5 Video element */}
                <video
                  ref={videoRef}
                  src={videoLesson.videoUrl}
                  playsInline
                  muted={muted}
                  onTimeUpdate={handleTimeUpdate}
                  onLoadedMetadata={handleLoadedMetadata}
                  onEnded={() => setPlaying(false)}
                  className="w-full h-full object-cover"
                />

                {/* Overlaid preview badge when paused */}
                {!playing && (
                  <div className="absolute inset-0 bg-code/90 backdrop-blur-sm flex flex-col items-center justify-center p-4 text-center">
                    <AtomIcon className="mx-auto h-8 w-8 text-[#61dafb]" />
                    <p className="mt-3 text-lg font-bold text-white">{videoLesson.title}</p>
                    <span className="mt-2 text-xs font-semibold text-primary-400">Click to play with interactive checkpoints</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <AnimatePresence>
            {captionsOn && playing && (
              <motion.p
                key={caption}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-md bg-black/75 px-3 py-1.5 text-center text-sm text-white"
              >
                {caption}
              </motion.p>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {!playing && (
              <motion.span
                aria-hidden
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.18 }}
                className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-white shadow-[0_12px_32px_-8px_rgba(37,99,235,0.9)]"
              >
                <PlayIcon className="ml-1 h-7 w-7 fill-white" />
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-3 border-t border-white/10 px-4 py-3 text-code-text md:gap-4">
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? 'Pause' : 'Play'}
            className="rounded-lg p-1.5 transition-colors duration-150 hover:bg-white/10"
          >
            {playing ? <PauseIcon className="h-5 w-5 fill-current" /> : <PlayIcon className="h-5 w-5 fill-current" />}
          </button>
          <span className="shrink-0 font-mono text-xs tabular-nums text-code-punct md:text-sm">
            {formatTime(time)} / {formatTime(duration)}
          </span>

          <div
            ref={trackRef}
            role="slider"
            tabIndex={0}
            aria-label="Seek"
            aria-valuemin={0}
            aria-valuemax={duration}
            aria-valuenow={Math.round(time)}
            aria-valuetext={formatTime(time)}
            onClick={(e) => seekFromPointer(e.clientX)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') seek(time + 5);
              if (e.key === 'ArrowLeft') seek(time - 5);
            }}
            className="group relative flex h-6 flex-1 cursor-pointer items-center focus-visible:outline-none"
          >
            <div className="relative h-1 w-full rounded-full bg-white/15 transition-[height] duration-150 group-hover:h-1.5 group-focus-visible:h-1.5">
              <div className="absolute inset-y-0 left-0 rounded-full bg-primary-400" style={{ width: `${pct}%` }} />
              <span
                className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-white transition-transform duration-150 group-hover:scale-100 group-focus-visible:scale-100"
                style={{ left: `${pct}%` }}
              />
            </div>
            {videoMarkers.map((marker) => (
              <button
                key={marker.sec}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  seek(marker.sec - 3);
                }}
                aria-label={`Jump to ${marker.label}`}
                className="group/marker absolute top-1/2 -translate-x-1/2 -translate-y-1/2 p-1.5"
                style={{ left: `${(marker.sec / duration) * 100}%` }}
              >
                <span
                  className={`block h-2.5 w-2.5 rotate-45 rounded-[2px] transition-transform duration-150 group-hover/marker:scale-125 ${
                    marker.checkpoint ? 'bg-flame' : 'bg-white'
                  }`}
                />
                <span className="pointer-events-none absolute bottom-full left-1/2 mb-1 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md bg-white px-2 py-1 text-xs font-medium text-ink opacity-0 shadow-lg transition-[opacity,transform] duration-150 group-hover/marker:translate-y-0 group-hover/marker:opacity-100">
                  {formatTime(marker.sec)} · {marker.label}
                </span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Unmute' : 'Mute'}
            className="rounded-lg p-1.5 transition-colors duration-150 hover:bg-white/10"
          >
            {muted ? <VolumeXIcon className="h-5 w-5" /> : <Volume2Icon className="h-5 w-5" />}
          </button>
          <button
            type="button"
            onClick={() => setCaptionsOn((c) => !c)}
            aria-label="Captions"
            aria-pressed={captionsOn}
            className={`hidden rounded-lg p-1.5 transition-colors duration-150 hover:bg-white/10 sm:block ${
              captionsOn ? 'text-white' : 'text-code-muted'
            }`}
          >
            <CaptionsIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={cycleRate}
            aria-label={`Playback speed ${rate}x`}
            className="hidden w-11 rounded-lg py-1 font-mono text-xs font-semibold transition-colors duration-150 hover:bg-white/10 sm:block"
          >
            {rate}x
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label="Fullscreen"
            className="hidden rounded-lg p-1.5 transition-colors duration-150 hover:bg-white/10 sm:block"
          >
            <MaximizeIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      <CheckpointModal
        open={modalOpen}
        timeLabel={formatTime(activeQuestion?.sec || time)}
        question={activeQuestion}
        onClose={closeModal}
        onContinue={() => {
          if (activeQuestion) clear(activeQuestion.sec);
          setModalOpen(false);
          play();
        }}
      />
    </>
  );
}
