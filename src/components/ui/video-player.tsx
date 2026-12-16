"use client";

import React, { useCallback, useRef, useState, useEffect } from "react";
import { VolumeX, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

const formatTime = (seconds: number) => {
  if (isNaN(seconds) || seconds < 0) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
};

export interface VideoPlayerProps {
  src: string;
  hqSrc?: string;
  poster?: string;
  title?: string;
  className?: string;
  autoPlay?: boolean;
  loop?: boolean;
  onClose?: () => void;
  onRatioChange?: (ratio: number) => void;
}

export const VideoPlayer = ({
  src,
  hqSrc,
  poster,
  title,
  className,
  autoPlay = true,
  loop = true,
  onClose,
  onRatioChange,
}: VideoPlayerProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const scrubbing = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const mountVideo = useCallback(
    (video: HTMLVideoElement | null) => {
      videoRef.current = video;
      if (!video || !autoPlay) return;
      void video.play().catch((error: DOMException) => {
        if (videoRef.current !== video || error.name !== "NotAllowedError") return;
        video.muted = true;
        void video.play().catch(() => {
          // The play control stays available if the browser also blocks muted playback.
        });
      });
    },
    [autoPlay],
  );
  const [hq, setHq] = useState(false);
  const [failedQuality, setFailedQuality] = useState<"HQ" | "WebM" | null>(null);
  const pendingSwitch = useRef<{ time: number; playing: boolean } | null>(null);

  function switchQuality(nextHq: boolean) {
    const video = videoRef.current;
    if (!video || !hqSrc) return;
    const resume = pendingSwitch.current ?? { time: video.currentTime, playing: !video.paused };
    pendingSwitch.current = resume;
    setHq(nextHq);
    // Reuse the same media element to retain volume, mute and browser playback permission.
    video.src = nextHq ? hqSrc : src;
    if (resume.playing) void video.play().catch(() => {});
  }

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const hideControlsTimer = useRef<NodeJS.Timeout | null>(null);

  const resetHideTimer = useCallback(() => {
    setShowControls(true);
    if (hideControlsTimer.current) clearTimeout(hideControlsTimer.current);
    hideControlsTimer.current = setTimeout(() => {
      if (
        isPlaying &&
        !scrubbing.current &&
        !controlsRef.current?.contains(document.activeElement)
      ) {
        setShowControls(false);
      }
    }, 3500);
  }, [isPlaying]);

  useEffect(() => {
    resetHideTimer();
    return () => {
      if (hideControlsTimer.current) clearTimeout(hideControlsTimer.current);
    };
  }, [resetHideTimer]);

  const togglePlay = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (videoRef.current) {
      if (videoRef.current.paused) {
        void videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
      resetHideTimer();
    }
  };

  const syncTime = () => {
    const video = videoRef.current;
    if (!video) return;
    const end = video.seekable.length ? video.seekable.end(video.seekable.length - 1) : 0;
    setDuration(Number.isFinite(video.duration) ? video.duration : Number.isFinite(end) ? end : 0);
    setCurrentTime(video.currentTime);
  };

  const handleSeek = (time: number) => {
    const video = videoRef.current;
    if (!video || !duration || !Number.isFinite(time)) return;
    video.currentTime = Math.min(duration, Math.max(time, 0));
    setCurrentTime(video.currentTime);
    resetHideTimer();
  };

  const skipTime = (seconds: number) => {
    if (videoRef.current) handleSeek(videoRef.current.currentTime + seconds);
  };

  // Keyboard navigation with stable ref handlers to avoid listener churn
  const handlersRef = useRef({ togglePlay, skipTime, onClose });
  handlersRef.current = { togglePlay, skipTime, onClose };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key !== "Escape" &&
        (e.target as HTMLElement | null)?.closest(
          "input, textarea, select, button, [contenteditable]",
        )
      )
        return;
      if (e.key === " " || e.key === "k") {
        e.preventDefault();
        handlersRef.current.togglePlay();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlersRef.current.skipTime(-10);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handlersRef.current.skipTime(10);
      } else if (e.key === "Escape") {
        handlersRef.current.onClose?.();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div
      className={cn(
        "relative w-full h-full mx-auto overflow-hidden bg-black select-none",
        className,
      )}
      onMouseMove={resetHideTimer}
      onClick={resetHideTimer}
    >
      <video
        ref={mountVideo}
        className="w-full h-full object-contain cursor-pointer"
        onTimeUpdate={syncTime}
        onSeeking={syncTime}
        onSeeked={syncTime}
        onProgress={syncTime}
        onLoadedMetadata={(event) => {
          const video = event.currentTarget;
          const { videoWidth, videoHeight } = video;
          if (pendingSwitch.current) {
            video.currentTime = Math.min(pendingSwitch.current.time, video.duration || Infinity);
            pendingSwitch.current = null;
          }
          if (videoWidth && videoHeight) onRatioChange?.(videoWidth / videoHeight);
          syncTime();
        }}
        onError={(event) => {
          if (!hqSrc || failedQuality) return;
          const video = event.currentTarget;
          pendingSwitch.current ??= {
            time: video.currentTime || currentTime,
            playing: isPlaying || (autoPlay && !video.currentTime),
          };
          setFailedQuality(hq ? "HQ" : "WebM");
          switchQuality(!hq);
        }}
        onDurationChange={syncTime}
        onEmptied={() => {
          setDuration(0);
          setCurrentTime(0);
        }}
        src={src}
        poster={poster}
        preload={autoPlay ? "auto" : "metadata"}
        onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
        loop={loop}
        playsInline
        onClick={togglePlay}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* TOP HEADER: Centered Project Title Pill & Close Button */}
      <div className="absolute top-5 inset-x-5 z-30 flex items-center justify-between pointer-events-none">
        <div className={hqSrc ? "w-22 shrink-0" : "w-10"} />

        {/* Centered Title Pill */}
        {title && (
          <div
            className={cn(
              "pointer-events-auto py-2 rounded-full bg-black/50 backdrop-blur-xl border border-white/10 shadow-lg flex items-center justify-center",
              hqSrc ? "min-w-0 mx-2 px-4" : "px-6",
            )}
          >
            <span
              className={cn(
                "text-[#EFEFEF] font-medium text-sm tracking-wide",
                hqSrc ? "truncate" : "whitespace-nowrap",
              )}
            >
              {title}
            </span>
          </div>
        )}

        <div className="flex items-center gap-2 shrink-0">
          {hqSrc && (
            <button
              type="button"
              aria-label="High quality"
              aria-pressed={hq}
              disabled={!!failedQuality}
              title={
                failedQuality
                  ? failedQuality + " unavailable"
                  : hq
                    ? "Switch to WebM"
                    : "Play in high quality"
              }
              onClick={(event) => {
                event.stopPropagation();
                switchQuality(!hq);
                resetHideTimer();
              }}
              className="pointer-events-auto h-10 w-10 rounded-full bg-black/50 backdrop-blur-xl border border-white/10 flex items-center justify-center text-[#EFEFEF] text-xs font-bold hover:bg-white/20 aria-pressed:text-[#3febcc] aria-pressed:border-[#3febcc] transition-colors cursor-pointer disabled:cursor-default disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-secondary"
            >
              HQ
            </button>
          )}
          {/* Close Button */}
          {onClose ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              className="pointer-events-auto h-10 w-10 rounded-full bg-black/50 backdrop-blur-xl border border-white/10 flex items-center justify-center text-[#EFEFEF] hover:bg-white/20 transition-all cursor-pointer focus:outline-none"
              aria-label="Close video player"
            >
              <X className="h-5 w-5" />
            </button>
          ) : (
            <div className="w-10" />
          )}
        </div>
      </div>

      {/* OVERLAID BOTTOM CONTROLS (Screenshot Style) */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            className="absolute inset-0 z-20 pointer-events-none flex flex-col justify-end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Bottom dark vignette gradient */}
            <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-black/90 via-black/45 to-transparent pointer-events-none" />

            <div
              ref={controlsRef}
              onBlur={resetHideTimer}
              className="relative z-30 px-6 sm:px-8 pb-6 sm:pb-8 pointer-events-auto"
            >
              {/* Timeline Row */}
              <div dir="ltr" className="flex items-center gap-3 sm:gap-4 mb-4">
                <span className="text-[#EFEFEF] text-xs sm:text-sm font-medium tabular-nums drop-shadow">
                  {formatTime(currentTime)}
                </span>
                <input
                  aria-label="Video timeline"
                  aria-valuetext={formatTime(currentTime) + " of " + formatTime(duration)}
                  className="min-w-0 flex-1 cursor-pointer accent-[#2CE3C0] focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-[#2CE3C0] disabled:cursor-default disabled:opacity-50"
                  type="range"
                  min={0}
                  max={duration || 1}
                  step={0.05}
                  value={Math.min(currentTime, duration)}
                  disabled={!duration}
                  onPointerDown={(event) => {
                    scrubbing.current = true;
                    event.currentTarget.setPointerCapture(event.pointerId);
                  }}
                  onLostPointerCapture={() => {
                    scrubbing.current = false;
                    resetHideTimer();
                  }}
                  onChange={(event) => handleSeek(event.currentTarget.valueAsNumber)}
                />
                <span className="text-[#EFEFEF] text-xs sm:text-sm font-medium tabular-nums drop-shadow">
                  -{formatTime(Math.max((duration || 0) - currentTime, 0))}
                </span>
              </div>

              {/* 3 Circular Action Buttons Row */}
              <div dir="ltr" className="flex items-center justify-center gap-5 sm:gap-7">
                {/* Skip Backward 10s */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    skipTime(-10);
                  }}
                  className="h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-black/45 backdrop-blur-xl border border-white/10 flex items-center justify-center text-[#EFEFEF] hover:bg-black/70 hover:scale-105 active:scale-95 transition-all cursor-pointer focus:outline-none"
                  aria-label="Skip backward 10 seconds"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polygon points="19 20 9 12 19 4 19 20"></polygon>
                    <line x1="5" y1="19" x2="5" y2="5"></line>
                  </svg>
                </button>

                {/* Play / Pause Toggle */}
                <button
                  type="button"
                  onClick={togglePlay}
                  className="h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-black/55 backdrop-blur-xl border border-white/15 flex items-center justify-center text-[#EFEFEF] hover:bg-black/80 hover:scale-105 active:scale-95 transition-all cursor-pointer focus:outline-none"
                  aria-label={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="26"
                      height="26"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="6" y="4" width="4" height="16"></rect>
                      <rect x="14" y="4" width="4" height="16"></rect>
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="26"
                      height="26"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="ml-1"
                    >
                      <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                  )}
                </button>

                {/* Skip Forward 10s */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    skipTime(10);
                  }}
                  className="h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-black/45 backdrop-blur-xl border border-white/10 flex items-center justify-center text-[#EFEFEF] hover:bg-black/70 hover:scale-105 active:scale-95 transition-all cursor-pointer focus:outline-none"
                  aria-label="Skip forward 10 seconds"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polygon points="5 4 15 12 5 20 5 4"></polygon>
                    <line x1="19" y1="5" x2="19" y2="19"></line>
                  </svg>
                </button>
                {muted && (
                  <button
                    type="button"
                    aria-label="Unmute video"
                    onClick={() => {
                      if (videoRef.current) videoRef.current.muted = false;
                    }}
                    className="grid size-12 place-items-center rounded-full border border-white/10 bg-black/45 text-white"
                  >
                    <VolumeX size={20} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default VideoPlayer;
