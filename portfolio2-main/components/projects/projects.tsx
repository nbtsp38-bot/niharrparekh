"use client";

import { ArrowUpRight, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  PROJECT_FILTERS,
  PROJECTS,
  type Project,
  type ProjectCategory,
} from "./project-data";
import { VideoModal } from "./video-modal";

const ALL_PREVIEW_IDS: readonly string[] = [
  "motion-07",
  "short-01",
  "promo-01",
  "short-03",
];

let audioUnlocked = false;
let activePreviewVideo: HTMLVideoElement | null = null;
let listenersAttached = false;

function ensureAudioUnlockListener(): void {
  if (listenersAttached || typeof window === "undefined") return;
  listenersAttached = true;

  const unlock = () => {
    audioUnlocked = true;
    if (activePreviewVideo && !activePreviewVideo.paused) {
      activePreviewVideo.muted = false;
      activePreviewVideo.volume = 1;
    }
  };

  window.addEventListener("pointerdown", unlock, { capture: true, passive: true });
  window.addEventListener("keydown", unlock, { capture: true, passive: true });
}

function ProjectGridCard({
  project,
  index,
  onSelect,
}: {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}): ReactNode {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [inView, setInView] = useState(false);
  const [previewing, setPreviewing] = useState(false);
  const [previewMuted, setPreviewMuted] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    ensureAudioUnlockListener();
  }, []);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // On mobile/touch, auto-play the video in view and pause when scrolled away
  useEffect(() => {
    const el = cardRef.current;
    if (
      !el ||
      typeof window === "undefined" ||
      !window.matchMedia("(pointer: coarse)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const mobileObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const v = videoRef.current;
        if (!entry || !v) return;

        if (entry.isIntersecting) {
          if (activePreviewVideo && activePreviewVideo !== v && !activePreviewVideo.paused) {
            activePreviewVideo.pause();
          }
          activePreviewVideo = v;
          v.muted = !audioUnlocked;
          v.volume = 1;
          v.play()
            .then(() => {
              setPreviewMuted(v.muted);
              setPreviewing(true);
            })
            .catch(() => {
              v.muted = true;
              setPreviewMuted(true);
              v.play()
                .then(() => setPreviewing(true))
                .catch(() => {});
            });
        } else if (!v.paused) {
          v.pause();
          if (activePreviewVideo === v) {
            activePreviewVideo = null;
          }
          setPreviewing(false);
        }
      },
      { threshold: 0.6 }
    );

    mobileObserver.observe(el);
    return () => mobileObserver.disconnect();
  }, []);

  const startPreview = async () => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }
    const v = videoRef.current;
    if (!v) return;

    if (activePreviewVideo && activePreviewVideo !== v && !activePreviewVideo.paused) {
      activePreviewVideo.pause();
    }
    activePreviewVideo = v;

    v.muted = false;
    v.volume = 1;
    try {
      await v.play();
      audioUnlocked = true;
      setPreviewMuted(false);
      setPreviewing(true);
    } catch {
      // Browser autoplay policy requires a click/tap before unmuted hover play
      v.muted = true;
      setPreviewMuted(true);
      v.play()
        .then(() => setPreviewing(true))
        .catch(() => {});
    }
  };

  const stopPreview = () => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    if (activePreviewVideo === v) {
      activePreviewVideo = null;
    }
    setPreviewing(false);
  };

  const num = String(index + 1).padStart(2, "0");

  return (
    <div
      ref={cardRef}
      onMouseEnter={startPreview}
      onMouseLeave={stopPreview}
      className="break-inside-avoid"
    >
      {/* Single-line aligned number + Category header row */}
      <div className="mb-2 flex items-center justify-between gap-2 dc-mono text-[10px] tracking-[0.06em] text-muted-foreground">
        <span className="shrink-0">{num}</span>
        <span className="truncate text-right">{project.categoryLabel}</span>
      </div>

      {/* Poster */}
      <button
        type="button"
        onClick={() => {
          stopPreview();
          onSelect(project);
        }}
        onFocus={startPreview}
        onBlur={stopPreview}
        aria-label={`Open ${project.title}`}
        className="focus-ring group block w-full cursor-pointer text-left"
      >
        <div className="relative aspect-[9/16] w-full overflow-hidden rounded-xl bg-[#0e0f10]">
          {!videoReady && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex flex-col items-center justify-end gap-2 bg-gradient-to-b from-white/[0.04] via-white/[0.02] to-black/70 pb-5 animate-pulse"
            >
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-[#C1FC34]" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-white/50">
                Loading video
              </span>
            </div>
          )}
          <video
            ref={videoRef}
            src={inView ? project.video : undefined}
            preload={inView ? "metadata" : "none"}
            loop
            playsInline
            onLoadedMetadata={(e) => {
              if (e.currentTarget.currentTime === 0) {
                e.currentTarget.currentTime = 0.5;
              }
            }}
            onLoadedData={() => setVideoReady(true)}
            onCanPlay={() => setVideoReady(true)}
            onVolumeChange={(e) => setPreviewMuted(e.currentTarget.muted)}
            aria-hidden="true"
            className={`h-full w-full object-cover transition-all duration-500 group-hover:scale-[1.03] ${
              videoReady ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Centered circular play/preview pill */}
          <span
            className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider backdrop-blur-md transition-colors ${
              previewing
                ? "bg-[#C1FC34] text-[#090a0a]"
                : "border border-white/25 bg-black/70 text-white group-hover:bg-[#C1FC34] group-hover:text-[#090a0a]"
            }`}
          >
            {previewing ? (
              previewMuted && !audioUnlocked ? (
                <>
                  <VolumeX className="h-3 w-3" aria-hidden="true" />
                  <span>Click for sound</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3 w-3" aria-hidden="true" />
                  <span>Playing</span>
                </>
              )
            ) : (
              <>
                <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                <span>Preview</span>
              </>
            )}
          </span>
        </div>

        {/* Title + circular lime arrow */}
        <div className="mt-3 flex items-center justify-between gap-3 pt-1">
          <span className="text-base font-medium leading-snug tracking-tight text-foreground transition-colors group-hover:text-accent sm:text-lg">
            {project.title}
          </span>
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors group-hover:border-[#C1FC34] group-hover:bg-[#C1FC34] group-hover:text-[#090a0a]"
          >
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </button>
    </div>
  );
}

export function Projects(): ReactNode {
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filtered =
    filter === "all"
      ? ALL_PREVIEW_IDS.map((id) =>
          PROJECTS.find((p) => p.id === id)
        ).filter((p): p is Project => p !== undefined)
      : PROJECTS.filter((p) => p.category === filter);

  const handleNextProject = () => {
    if (!activeProject || filtered.length === 0) return;
    const idx = filtered.findIndex((p) => p.id === activeProject.id);
    const next = filtered[(idx + 1) % filtered.length];
    if (next) setActiveProject(next);
  };

  return (
    <section
      id="work"
      aria-labelledby="workTitle"
      className="dc-wrap py-16 sm:py-24"
    >
      {/* Centered Header */}
      <div className="flex flex-col items-center text-center">
        <p className="dc-mono text-[11px] tracking-[0.26em] text-muted-foreground">
          01 · Selected work
        </p>

        <h2
          id="workTitle"
          className="mt-2.5 font-display text-4xl uppercase leading-none tracking-[-0.02em] text-foreground sm:text-5xl lg:text-6xl"
        >
          My Work
          <sup className="ml-2 font-mono text-sm font-normal text-accent sm:text-base">
            ({String(filtered.length).padStart(2, "0")})
          </sup>
        </h2>

        <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
          Motion graphics, talking head edits, promo ads, and cinematic documentary cuts made for creators and brands.
        </p>

        {/* Centered Category Filter */}
        <div className="mt-8 flex flex-wrap items-center justify-center sm:mt-10">
          <div
            role="group"
            aria-label="Category filters"
            className="flex flex-wrap items-center justify-center gap-1 rounded-full border border-border bg-background-secondary/70 p-1.5"
          >
            {PROJECT_FILTERS.map((item) => {
              const isActive = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  aria-pressed={isActive}
                  className={`focus-ring cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium tracking-tight transition-colors sm:px-4 sm:text-sm ${
                    isActive
                      ? "bg-[#C1FC34] text-[#090a0a]"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Work Display: Compact Grid */}
      <div className="mt-10 sm:mt-12">
        <div
          className={
            filter === "all"
              ? "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 md:gap-7"
              : "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 md:gap-7"
          }
        >
          {filtered.map((project, index) => (
            <ProjectGridCard
              key={project.id}
              project={project}
              index={index}
              onSelect={setActiveProject}
            />
          ))}
        </div>
      </div>

      {/* Bounded Film Player Modal */}
      <VideoModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onNext={filtered.length > 1 ? handleNextProject : undefined}
      />
    </section>
  );
}
