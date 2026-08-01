"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type Hls from "hls.js";
import { media, timecode } from "@/lib/media";
import Icon from "./Icon";

/**
 * HLS-backed lazy video.
 *
 * Only a poster (with an inlined blur placeholder) ships with the page.
 * The stream is cut into ~2s segments server-side; hls.js (or native HLS in
 * Safari) pulls segments on demand, so playback starts near-instantly and
 * the page load stays light.
 *
 * mode="ambient" — muted, loops, auto-plays while visible (hero, decorative)
 * mode="click"   — poster + play button, sound on, pauses other players;
 *                  segments start pre-buffering on hover / first touch.
 */

let activeClickVideo: HTMLVideoElement | null = null;

type Props = {
  id: string;
  mode?: "ambient" | "click";
  className?: string;
  rounded?: string;
  showDuration?: boolean;
  label?: string;
  /** override the source aspect ratio, e.g. "9 / 16" */
  aspect?: string;
  /**
   * How the picture sits in the box when `aspect` disagrees with the source.
   * "cover" crops to fill; "contain" letterboxes so the whole frame shows —
   * use it whenever the clip may not share the box's shape.
   */
  fit?: "cover" | "contain";
};

export default function SmartVideo({
  id,
  mode = "click",
  className = "",
  rounded = "rounded-3xl",
  showDuration = true,
  label,
  aspect,
  fit = "cover",
}: Props) {
  const entry = media(id);
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const attachedRef = useRef(false);
  const startedLoadRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const [visible, setVisible] = useState(false);

  const attach = useCallback(async (autoStart: boolean) => {
    const video = videoRef.current;
    if (!video || !entry || attachedRef.current) return;
    attachedRef.current = true;
    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = entry.src;
      video.preload = autoStart ? "auto" : "metadata";
    } else {
      const { default: HlsMod } = await import("hls.js");
      if (!HlsMod.isSupported()) {
        video.src = entry.src;
        return;
      }
      const hls = new HlsMod({
        maxBufferLength: 12,
        backBufferLength: 8,
        capLevelToPlayerSize: true,
        autoStartLoad: autoStart,
      });
      hlsRef.current = hls;
      hls.loadSource(entry.src);
      hls.attachMedia(video);
    }
  }, [entry]);

  /** Pre-buffer first segments on intent (hover / touchstart) */
  const warm = useCallback(() => {
    if (startedLoadRef.current) return;
    startedLoadRef.current = true;
    if (!attachedRef.current) {
      void attach(true);
    } else {
      hlsRef.current?.startLoad();
    }
  }, [attach]);

  /* visibility tracking */
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => setVisible(e.isIntersecting),
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* ambient: attach + play while visible */
  useEffect(() => {
    if (mode !== "ambient") return;
    const video = videoRef.current;
    if (!video) return;
    if (visible) {
      void attach(true).then(() => {
        hlsRef.current?.startLoad();
        video.play().catch(() => {});
      });
    } else {
      video.pause();
    }
  }, [visible, mode, attach]);

  /* click mode: pause when scrolled away */
  useEffect(() => {
    if (mode !== "click" || visible) return;
    const video = videoRef.current;
    if (video && !video.paused) video.pause();
  }, [visible, mode]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onPlay = () => {
      setPlaying(true);
      if (mode === "click") {
        if (activeClickVideo && activeClickVideo !== video) {
          activeClickVideo.pause();
        }
        activeClickVideo = video;
      }
    };
    const onPause = () => setPlaying(false);
    const onWaiting = () => setBuffering(true);
    const onReady = () => setBuffering(false);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    video.addEventListener("waiting", onWaiting);
    video.addEventListener("playing", onReady);
    video.addEventListener("canplay", onReady);
    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("waiting", onWaiting);
      video.removeEventListener("playing", onReady);
      video.removeEventListener("canplay", onReady);
    };
  }, [mode]);

  useEffect(
    () => () => {
      hlsRef.current?.destroy();
      hlsRef.current = null;
      if (activeClickVideo === videoRef.current) activeClickVideo = null;
    },
    []
  );

  const toggle = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      warm();
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [warm]);

  if (!entry) {
    return (
      <div
        className={`${rounded} ${className} grid place-items-center bg-cinema-2 text-bone-2`}
      >
        <Icon name="film" className="h-8 w-8 opacity-40" />
      </div>
    );
  }

  const isClick = mode === "click";

  return (
    <div
      ref={wrapRef}
      className={`group/v relative isolate overflow-hidden bg-cinema ${rounded} ${className}`}
      style={{ aspectRatio: aspect ?? `${entry.width} / ${entry.height}` }}
      onMouseEnter={isClick ? warm : undefined}
      onTouchStart={isClick ? warm : undefined}
    >
      {/* blur placeholder under everything */}
      <div
        aria-hidden
        className="absolute inset-0 scale-110 bg-cover bg-center"
        style={{ backgroundImage: `url(${entry.blur})` }}
      />
      <video
        ref={videoRef}
        className={`absolute inset-0 h-full w-full ${
          fit === "contain" ? "object-contain" : "object-cover"
        }`}
        poster={entry.poster}
        muted={mode === "ambient"}
        loop={mode === "ambient"}
        playsInline
        preload="none"
        onClick={isClick ? toggle : undefined}
      />
      {isClick && (
        <>
          {/* soft vignette for control legibility */}
          <div
            aria-hidden
            className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-cinema/60 via-transparent to-transparent transition-opacity duration-300 ${
              playing ? "opacity-0 group-hover/v:opacity-100" : "opacity-100"
            }`}
          />
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause" : "Play"}
            className={`absolute inset-0 z-10 grid place-items-center transition-opacity duration-300 ${
              playing ? "opacity-0 group-hover/v:opacity-100" : "opacity-100"
            }`}
          >
            <span className="grid h-16 w-16 place-items-center rounded-full bg-cream/95 text-ink shadow-lift backdrop-blur transition-transform duration-200 group-hover/v:scale-110">
              {buffering && !playing ? (
                <span className="h-6 w-6 animate-spin rounded-full border-2 border-ink/25 border-t-ink" />
              ) : (
                <Icon
                  name={playing ? "pause" : "play"}
                  className="ms-0.5 h-6 w-6"
                />
              )}
            </span>
          </button>
          {showDuration && !playing && (
            <span className="kicker absolute bottom-3 left-3 z-10 rounded-full bg-cinema/70 px-2.5 py-1 text-bone backdrop-blur">
              {timecode(entry.duration)}
            </span>
          )}
          {label && !playing && (
            <span className="absolute bottom-3 right-3 z-10 max-w-[60%] truncate rounded-full bg-cream/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur">
              {label}
            </span>
          )}
        </>
      )}
    </div>
  );
}
