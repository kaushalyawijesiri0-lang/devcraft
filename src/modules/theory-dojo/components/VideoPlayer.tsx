import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  PlayIcon,
  PauseIcon,
  Volume2Icon,
  VolumeXIcon,
  MaximizeIcon,
  MinimizeIcon,
  RotateCcwIcon,
  SparklesIcon,
} from 'lucide-react';
import { VideoMetadata } from '../types/theoryDojo';
import { clamp, formatTime } from '../utils/math';

interface VideoPlayerProps {
  video?: VideoMetadata;
  title: string;
  onComplete?: () => void;
  onCheckpoint?: (sec: number) => void;
}

const PLAYBACK_RATES = [1, 1.25, 1.5, 2];

export function VideoPlayer({ video, title, onComplete, onCheckpoint }: VideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(video?.durationSeconds || 120);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [rateIndex, setRateIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [activeMarker, setActiveMarker] = useState<string | null>(null);
  const [hasEnded, setHasEnded] = useState(false);
  const [loadError, setLoadError] = useState(false);

  const controlsTimeoutRef = useRef<number | null>(null);

  // Fallback demo video stream if URL is not reachable or empty
  const videoSrc =
    video?.url && !loadError
      ? video.url
      : 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4';

  // Sync play/pause
  const togglePlay = useCallback(() => {
    if (!videoRef.current) return;
    if (videoRef.current.paused || videoRef.current.ended) {
      videoRef.current.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
      setHasEnded(false);
    } else {
      videoRef.current.pause();
      setPlaying(false);
    }
  }, []);

  // Time update handler
  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const cur = videoRef.current.currentTime;
    setCurrentTime(cur);

    // Check markers
    if (video?.markers && video.markers.length > 0) {
      const match = video.markers.find((m) => Math.abs(cur - m.time) < 1.5);
      if (match) {
        setActiveMarker(match.label);
      }
    }
  };

  // Video loaded metadata
  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    if (videoRef.current.duration && !isNaN(videoRef.current.duration)) {
      setDuration(videoRef.current.duration);
    }
    setLoadError(false);
  };

  // Seek handler from pointer
  const handleSeek = (clientX: number) => {
    if (!trackRef.current || !videoRef.current || duration <= 0) return;
    const rect = trackRef.current.getBoundingClientRect();
    const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
    const newTime = ratio * duration;
    videoRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  // Skip ±seconds
  const skipTime = (delta: number) => {
    if (!videoRef.current) return;
    const newTime = clamp(videoRef.current.currentTime + delta, 0, duration);
    videoRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  // Volume toggle
  const toggleMute = () => {
    if (!videoRef.current) return;
    const nextMuted = !muted;
    videoRef.current.muted = nextMuted;
    setMuted(nextMuted);
  };

  // Volume slider change
  const handleVolumeChange = (newVol: number) => {
    if (!videoRef.current) return;
    const clamped = clamp(newVol, 0, 1);
    videoRef.current.volume = clamped;
    videoRef.current.muted = clamped === 0;
    setVolume(clamped);
    setMuted(clamped === 0);
  };

  // Cycle speed rate
  const cycleRate = () => {
    if (!videoRef.current) return;
    const nextIndex = (rateIndex + 1) % PLAYBACK_RATES.length;
    const nextRate = PLAYBACK_RATES[nextIndex];
    videoRef.current.playbackRate = nextRate;
    setRateIndex(nextIndex);
  };

  // Fullscreen toggle
  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    } else {
      containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    }
  };

  // Listen for fullscreen change
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;

      if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        skipTime(5);
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        skipTime(-5);
      } else if (e.code === 'KeyM') {
        e.preventDefault();
        toggleMute();
      } else if (e.code === 'KeyF') {
        e.preventDefault();
        toggleFullscreen();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePlay, duration]);

  // Handle controls auto-hide on mouse idle
  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) window.clearTimeout(controlsTimeoutRef.current);
    if (playing) {
      controlsTimeoutRef.current = window.setTimeout(() => setShowControls(false), 2600);
    }
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => playing && setShowControls(false)}
      className="group relative overflow-hidden rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl select-none"
    >
      {/* Video Element */}
      <video
        ref={videoRef}
        src={videoSrc}
        playsInline
        preload="metadata"
        onClick={togglePlay}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onPlay={() => {
          setPlaying(true);
          setHasEnded(false);
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);
          setHasEnded(true);
          onComplete?.();
        }}
        onError={() => {
          setLoadError(true);
        }}
        className="w-full aspect-video object-cover cursor-pointer bg-black"
      />

      {/* Floating Active Chapter Marker */}
      {activeMarker && (
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2 rounded-full bg-black/70 backdrop-blur-md px-3.5 py-1.5 text-xs font-medium text-blue-300 border border-blue-500/30 shadow-lg">
          <SparklesIcon className="h-3.5 w-3.5 text-blue-400" />
          <span>{activeMarker}</span>
        </div>
      )}

      {/* Big Center Play Button Overlay (when paused or ended) */}
      {!playing && !hasEnded && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label="Play Video"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex h-20 w-20 items-center justify-center rounded-full bg-blue-600/90 text-white shadow-xl backdrop-blur-sm transition-all duration-200 hover:scale-110 hover:bg-blue-500"
        >
          <PlayIcon className="ml-1 h-9 w-9 fill-current" />
        </button>
      )}

      {/* Video Completed Overlay */}
      {hasEnded && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/85 backdrop-blur-md text-white p-6 text-center animate-fadeIn">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 mb-4 border border-emerald-500/40">
            <SparklesIcon className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-bold text-white">Lesson Video Completed!</h3>
          <p className="mt-1 text-sm text-zinc-300 max-w-md">
            Great job! You are ready to reinforce your knowledge with the interactive Dojo puzzle.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (videoRef.current) {
                  videoRef.current.currentTime = 0;
                  videoRef.current.play();
                }
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-800 px-4 py-2.5 text-sm font-semibold text-zinc-200 transition-colors hover:bg-zinc-700"
            >
              <RotateCcwIcon className="h-4 w-4" />
              Replay Video
            </button>
            <button
              type="button"
              onClick={onComplete}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition-all hover:bg-blue-500"
            >
              Start Puzzle Challenge
            </button>
          </div>
        </div>
      )}

      {/* Control Bar Overlay */}
      <div
        className={`absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/95 via-black/60 to-transparent p-4 transition-opacity duration-300 ${
          showControls || !playing ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Scrubber / Seek Bar */}
        <div
          ref={trackRef}
          role="slider"
          tabIndex={0}
          aria-label="Seek timeline"
          aria-valuemin={0}
          aria-valuemax={duration}
          aria-valuenow={Math.round(currentTime)}
          onClick={(e) => handleSeek(e.clientX)}
          className="group/track relative flex h-6 w-full cursor-pointer items-center"
        >
          {/* Base bar */}
          <div className="relative h-1.5 w-full rounded-full bg-white/20 transition-all group-hover/track:h-2.5">
            {/* Progress Fill */}
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500"
              style={{ width: `${progressPercent}%` }}
            />

            {/* Draggable Scrubber Knob */}
            <div
              className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-md transition-transform scale-0 group-hover/track:scale-100"
              style={{ left: `${progressPercent}%` }}
            />

            {/* Chapter Marker Dots */}
            {video?.markers?.map((marker) => {
              const markerPct = duration > 0 ? (marker.time / duration) * 100 : 0;
              return (
                <button
                  key={marker.time}
                  type="button"
                  title={`${marker.label} (${formatTime(marker.time)})`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (videoRef.current) {
                      videoRef.current.currentTime = marker.time;
                      setCurrentTime(marker.time);
                    }
                  }}
                  className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400 ring-2 ring-black hover:scale-150 transition-transform"
                  style={{ left: `${markerPct}%` }}
                />
              );
            })}
          </div>
        </div>

        {/* Buttons Row */}
        <div className="mt-2 flex items-center justify-between text-white">
          {/* Left: Play/Pause, Skip, Time */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? 'Pause' : 'Play'}
              className="rounded-lg p-2 text-zinc-200 transition-colors hover:bg-white/10 hover:text-white"
            >
              {playing ? <PauseIcon className="h-5 w-5 fill-current" /> : <PlayIcon className="h-5 w-5 fill-current" />}
            </button>

            <button
              type="button"
              onClick={() => skipTime(-5)}
              aria-label="Skip backward 5 seconds"
              className="rounded-lg p-2 text-xs font-semibold text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              -5s
            </button>
            <button
              type="button"
              onClick={() => skipTime(5)}
              aria-label="Skip forward 5 seconds"
              className="rounded-lg p-2 text-xs font-semibold text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              +5s
            </button>

            {/* Time Indicator */}
            <div className="font-mono text-xs tabular-nums text-zinc-300">
              <span>{formatTime(currentTime)}</span>
              <span className="mx-1 text-zinc-500">/</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Right: Volume, Speed, Fullscreen */}
          <div className="flex items-center gap-3">
            {/* Volume Control */}
            <div className="group/vol flex items-center gap-2">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? 'Unmute' : 'Mute'}
                className="rounded-lg p-2 text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                {muted || volume === 0 ? (
                  <VolumeXIcon className="h-5 w-5" />
                ) : (
                  <Volume2Icon className="h-5 w-5" />
                )}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={muted ? 0 : volume}
                onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                aria-label="Volume slider"
                className="h-1.5 w-16 cursor-pointer accent-blue-500 bg-white/20 rounded-lg hidden group-hover/vol:block transition-all"
              />
            </div>

            {/* Playback Rate (Speed) */}
            <button
              type="button"
              onClick={cycleRate}
              className="rounded-lg px-2.5 py-1 text-xs font-semibold text-zinc-300 ring-1 ring-white/15 transition-colors hover:bg-white/10 hover:text-white"
            >
              {PLAYBACK_RATES[rateIndex]}x
            </button>

            {/* Fullscreen Toggle */}
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
              className="rounded-lg p-2 text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              {isFullscreen ? <MinimizeIcon className="h-5 w-5" /> : <MaximizeIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
