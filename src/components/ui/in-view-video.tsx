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
 * the button with `toggleClassName` (it must be a positioned box).
 */
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "@/components/ui/icons";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/cn";

type Choice = "paused" | "playing" | null;

export function InViewVideo({ src, poster, play = "auto", toggleClassName }: { src: string; poster: string; play?: "auto" | "hover"; toggleClassName?: string }) {
  const t = useTranslations("video");
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  // A hover-only video fetches just its metadata until it is first hovered (or played).
  const [warm, setWarm] = useState(play === "auto");
  const [playing, setPlaying] = useState(false);
  // The visitor's own choice from the button, and the effect's sync, for the click handler.
  const choice = useRef<Choice>(null);
  const syncRef = useRef<() => void>(() => {});

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const touch = window.matchMedia("(hover: none)").matches;
    const playsInView = !prefersReducedMotion() && (play === "auto" || touch);
    let visible = false;
    let hovered = false;

    /** Plays or pauses to match visibility, hover and the visitor's choice. */
    const sync = () => {
      const wanted = choice.current === "playing" || (choice.current !== "paused" && (playsInView || hovered));
      if (visible && wanted) video.play().catch(() => {});
      else video.pause();
    };
    syncRef.current = sync;

    const approach = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      setNear(true);
      if (touch) setWarm(true); // touch screens play in view, so they need the whole file
      approach.disconnect();
    }, { rootMargin: "300px 0px" });
    const view = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    }, { threshold: play === "auto" ? 0.25 : 0.6 });
    approach.observe(video);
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

    return () => {
      approach.disconnect();
      view.disconnect();
      host?.removeEventListener("mouseenter", enter);
      host?.removeEventListener("mouseleave", leave);
      video.removeEventListener("canplay", sync);
    };
  }, [play]);

  /** The button: pauses a playing video, or plays a paused one, and remembers the choice. */
  const toggle = () => {
    choice.current = playing ? "paused" : "playing";
    if (!playing) setWarm(true);
    syncRef.current();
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
        preload={!near ? "none" : warm ? "auto" : "metadata"}
        aria-hidden="true"
        // Marks a playing video, so a play badge can step aside and the button shows pause.
        onPlaying={(e) => {
          e.currentTarget.dataset.playing = "";
          setPlaying(true);
        }}
        onPause={(e) => {
          delete e.currentTarget.dataset.playing;
          setPlaying(false);
        }}
        className="block size-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? t("pause") : t("play")}
        className={cn(
          "vid-toggle absolute z-[3] grid size-9 cursor-pointer place-items-center rounded-full bg-espresso/60 text-ivory ring-1 ring-ivory/35 backdrop-blur-sm transition-[opacity,background-color] duration-300 hover:bg-espresso/85 focus-visible:outline-ivory motion-reduce:transition-none",
          toggleClassName,
        )}
      >
        {playing ? <PauseIcon size={14} /> : <PlayIcon size={14} />}
      </button>
    </>
  );
}
