"use client";

import {
  ArrowRight,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Project } from "./project-data";

function formatSec(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function VideoModal({
  project,
  onClose,
  onNext,
}: {
  project: Project | null;
  onClose: () => void;
  onNext?: (() => void) | undefined;
}): ReactNode {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [isBuffering, setIsBuffering] = useState(true);

  useEffect(() => {
    if (!project) return;
    setIsBuffering(true);
    openerRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const videoEl = videoRef.current;
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (videoEl) {
        videoEl.pause();
        videoEl.currentTime = 0;
      }
      setCurrentTime(0);
      setDuration(0);
      setIsPlaying(true);
      setExpanded(false);
      openerRef.current?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cinema-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`flex flex-col overflow-hidden border border-border bg-[#0e0f10] text-[#F4F5F2] shadow-2xl ${
          expanded
            ? "h-[96dvh] w-[96vw] max-w-none rounded-lg"
            : "max-h-[94dvh] w-full max-w-4xl rounded-xl"
        }`}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="min-w-0">
            <p className="dc-mono text-[10px] text-[#C1FC34]">
              {project.categoryLabel}
            </p>
            <h2
              id="cinema-modal-title"
              className="mt-1 truncate text-lg font-medium tracking-tight sm:text-2xl"
            >
              {project.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close player"
            className="focus-ring inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-[#C1FC34] hover:text-[#C1FC34]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Bounded Video Viewport (Native aspect ratio) */}
        <div className="relative flex min-h-0 flex-1 items-center justify-center bg-black">
          <div
            className={
              project.aspect === "9/16"
                ? "relative aspect-[9/16] max-h-[62dvh] w-auto overflow-hidden"
                : "relative aspect-video max-h-[65dvh] w-full overflow-hidden"
            }
          >
            {isBuffering && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 bg-black/75 backdrop-blur-sm"
              >
                <span className="h-6 w-6 animate-spin rounded-full border-2 border-white/20 border-t-[#C1FC34]" />
                <span className="font-mono text-[11px] uppercase tracking-widest text-white/70">
                  Loading video
                </span>
              </div>
            )}
            <video
              key={project.id}
              ref={videoRef}
              src={project.video}
              autoPlay
              muted={isMuted}
              playsInline
              onLoadedMetadata={(e) => {
                setDuration(e.currentTarget.duration || 0);
              }}
              onLoadedData={() => setIsBuffering(false)}
              onCanPlay={() => setIsBuffering(false)}
              onWaiting={() => setIsBuffering(true)}
              onPlaying={() => setIsBuffering(false)}
              onTimeUpdate={(e) => {
                setCurrentTime(e.currentTarget.currentTime || 0);
              }}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onClick={togglePlay}
              className="h-full w-full cursor-pointer object-contain"
            />
          </div>
        </div>

        {/* Bottom Transport Controls */}
        <div className="flex items-center gap-2.5 px-4 py-2.5 sm:gap-3 sm:px-5">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause" : "Play"}
            className="focus-ring inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-white transition-colors hover:text-[#C1FC34]"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            )}
          </button>

          <span className="font-mono text-xs tabular-nums text-[#989C95]">
            {formatSec(currentTime)}
          </span>

          <input
            type="range"
            min={0}
            max={duration || 1}
            step={0.1}
            value={currentTime}
            onChange={(e) => {
              const t = Number(e.target.value);
              setCurrentTime(t);
              if (videoRef.current) videoRef.current.currentTime = t;
            }}
            aria-label="Seek video"
            className="h-2 min-w-0 flex-1 cursor-pointer accent-[#C1FC34]"
          />

          <span className="font-mono text-xs tabular-nums text-[#989C95]">
            {formatSec(duration)}
          </span>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute" : "Mute"}
            className="focus-ring inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-white transition-colors hover:text-[#C1FC34]"
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-label={expanded ? "Restore size" : "Expand player"}
            className="focus-ring inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-white transition-colors hover:text-[#C1FC34]"
          >
            {expanded ? (
              <Minimize2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Footer / Next Project */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3 text-xs text-[#989C95] sm:px-6">
          <span className="truncate">{project.meta}</span>
          {onNext ? (
            <button
              type="button"
              onClick={onNext}
              className="focus-ring inline-flex cursor-pointer items-center gap-2 font-medium text-[#F4F5F2] transition-colors hover:text-[#C1FC34]"
            >
              <span>Next project</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
