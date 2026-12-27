"use client";

/**
 * A muted, looping video that loads only when it comes near the screen and always pauses when
 * it leaves. `play="auto"` plays whenever it is in view (the first reel, the film).
 * `play="hover"` plays while the pointer is over its `[data-video-hover]` parent; on touch
 * screens, which have no hover, it plays while it is mostly in view instead. Under reduced motion
 * nothing plays by itself: the poster shows, and hover still plays. The poster and the source
 * both wait until the video comes near.
 *
 * Every video has a small pause/play button (WCAG 2.2.2, D228). A visitor's choice wins: a video
 * they paused stays paused, and one they started plays whenever it is in view. The parent places
 * the button with `toggleClassName` (it must be a positioned box). With `followLoop`, the video has no
 * button of its own: it pauses with its `data-loop` section's pause button (LoopToggle), so one
 * button stops everything that moves in a frame.
 */
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { PauseButton } from "@/components/ui/pause-button";
import { useNear } from "@/hooks/use-near";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";

/** A screen with no hover (touch), where hover videos play in view instead. Client only. */
const isTouch = () => window.matchMedia("(hover: none)").matches;

interface InViewVideoProps {
  src: string;
  /** Left out when the parent draws the first frame itself. */
  poster?: string;
  play?: "auto" | "hover";
  toggleClassName?: string;
  /** Pause with the enclosing `data-loop` section's button instead of showing one. */
  followLoop?: boolean;
}

export function InViewVideo({ src, poster, play = "auto", toggleClassName, followLoop = false }: InViewVideoProps) {
  const t = useTranslations("video");
  const ref = useRef<HTMLVideoElement>(null);
  // A hover-only video fetches just its metadata until it is first hovered (or played).
  const [warm, setWarm] = useState(play === "auto");
  const near = useNear(ref);
  const [playing, setPlaying] = useState(false);
  // The visitor's choice from the button: true plays, false pauses, null leaves it to the rules.
  const choice = useRef<boolean | null>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const touch = isTouch();
    const playsInView = !prefersReducedMotion() && (play === "auto" || touch);
    let visible = false;
    let hovered = false;
    const loop = followLoop ? video.closest<HTMLElement>("[data-loop]") : null;

    /** Plays or pauses to match visibility, hover, the visitor's choice and a paused frame. */
    const sync = () => {
      const wanted = (choice.current ?? (playsInView || hovered)) && !loop?.hasAttribute("data-paused");
      if (visible && wanted) video.play().catch(() => {});
      else video.pause();
    };

    const view = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        sync();
      },
      { threshold: play === "auto" ? 0.25 : 0.6 },
    );
    view.observe(video);

    const host = play === "hover" && !touch ? video.closest<HTMLElement>("[data-video-hover]") : null;
    const enter = () => {
      hovered = true;
      setWarm(true);
      sync();
    };
    const leave = () => {
      hovered = false;
      sync();
    };
    host?.addEventListener("mouseenter", enter);
    host?.addEventListener("mouseleave", leave);
    // The source arrives after the first intersection: start once it can play.
    video.addEventListener("canplay", sync);
    // The frame's pause button marks its section; follow it.
    const paused = loop ? new MutationObserver(sync) : null;
    if (loop) paused?.observe(loop, { attributeFilter: ["data-paused"] });

    return () => {
      view.disconnect();
      paused?.disconnect();
      host?.removeEventListener("mouseenter", enter);
      host?.removeEventListener("mouseleave", leave);
      video.removeEventListener("canplay", sync);
    };
  }, [play, followLoop]);

  /** The button: pauses a playing video, or plays a paused one, and remembers the choice. */
  const toggle = () => {
    choice.current = !playing;
    if (playing) ref.current?.pause();
    else ref.current?.play().catch(() => {});
  };

  return (
    <>
      <video
        ref={ref}
        src={near ? src : undefined}
        // Posters are fetched at once, so the poster waits for the approach too.
        poster={near ? poster : undefined}
        muted
        loop
        playsInline
        // Touch screens play in view, so once the video is near they need the whole file.
        preload={!near ? "none" : warm || isTouch() ? "auto" : "metadata"}
        aria-hidden="true"
        // Marks a playing video (and its button), so a play badge can step aside.
        data-playing={playing || undefined}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="block size-full object-cover"
      />
      {!followLoop && <PauseButton playing={playing} label={playing ? t("pause") : t("play")} onClick={toggle} data-playing={playing || undefined} className={toggleClassName} />}
    </>
  );
}
