"use client";

/**
 * A muted, looping video that loads only when it comes near the screen and always pauses when
 * it leaves. `play="auto"` plays whenever it is in view (the first reel, the film).
 * `play="hover"` plays while the pointer is over its `[data-video-hover]` parent; on touch
 * screens, which have no hover, it plays while it is mostly in view instead. Under reduced motion
 * nothing plays by itself: the poster shows, and hover still plays. The poster and the source
 * both wait until the video comes near.
 */
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";

export function InViewVideo({ src, poster, play = "auto" }: { src: string; poster: string; play?: "auto" | "hover" }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  // A hover-only video fetches just its metadata until it is first hovered.
  const [warm, setWarm] = useState(play === "auto");

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const touch = window.matchMedia("(hover: none)").matches;
    const playsInView = !prefersReducedMotion() && (play === "auto" || touch);
    let visible = false;
    let hovered = false;

    /** Plays or pauses to match the current visibility and hover. */
    const sync = () => {
      if (visible && (playsInView || hovered)) video.play().catch(() => {});
      else video.pause();
    };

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

  return (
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
      // Marks a playing video, so a play badge can step aside.
      onPlaying={(e) => (e.currentTarget.dataset.playing = "")}
      onPause={(e) => delete e.currentTarget.dataset.playing}
      className="block size-full object-cover"
    />
  );
}
