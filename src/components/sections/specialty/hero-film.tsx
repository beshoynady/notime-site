"use client";

/**
 * The hero's film (D202): a clip that plays once when it comes into view and holds its last frame,
 * while the captions take turns over it (the last one stays). "Play the scene again" starts it
 * over. A pause button stops the clip and its captions while they run (WCAG 2.2.2, D228's look),
 * beside the replay button. The clip loads only once it is near the screen. Under reduced motion
 * nothing plays by itself: the poster shows with the last caption. The film is decorative, so it
 * is hidden from screen readers; its buttons are not.
 */
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { PauseButton } from "@/components/ui/pause-button";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";
import { revealDelay } from "@/lib/reveal";

interface HeroFilmProps {
  video: string;
  poster: string;
  captions: string[];
  replayLabel: string;
}

/** "still" before the first play and on the last frame, "running" while the scene plays, "paused" by the visitor. */
type FilmState = "still" | "running" | "paused";

export function HeroFilm({ video, poster, captions, replayLabel }: HeroFilmProps) {
  const t = useTranslations("video");
  const film = useRef<HTMLDivElement>(null);
  const clip = useRef<HTMLVideoElement>(null);
  const replay = useRef<HTMLButtonElement>(null);
  const [near, setNear] = useState(false);
  const [state, setState] = useState<FilmState>("still");
  // Each request to play the scene from the top (the first view, every replay) bumps this.
  const [takes, setTakes] = useState(0);

  /** Asks for the scene from the top; the clip's source is set first if it wasn't yet. */
  const playScene = () => {
    setNear(true);
    setTakes((n) => n + 1);
  };

  // Plays the scene from the top: the captions restart and the clip runs from 0.
  useEffect(() => {
    const el = film.current;
    const v = clip.current;
    if (!takes || !el || !v) return;
    // Drop the playing mark, let the browser see that, then set it again: the captions restart.
    el.removeAttribute("data-play");
    void el.offsetWidth;
    el.setAttribute("data-play", "");
    v.currentTime = 0;
    v.play().catch(() => {});
    setState("running");
  }, [takes]);

  // Loads the clip when it comes near, and plays the scene once, the first time it is well in view.
  useEffect(() => {
    const v = clip.current;
    if (!v || prefersReducedMotion()) return;
    const approach = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setNear(true);
        approach.disconnect();
      },
      { rootMargin: "300px 0px" },
    );
    const view = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        view.disconnect();
        setTakes((n) => n + 1);
      },
      { threshold: 0.35 },
    );
    approach.observe(v);
    view.observe(v);
    return () => {
      approach.disconnect();
      view.disconnect();
    };
  }, []);

  const running = state === "running";

  /** Pauses the running scene, or lets a paused one carry on. */
  const togglePause = () => {
    if (running) clip.current?.pause();
    else clip.current?.play().catch(() => {});
    setState(running ? "paused" : "running");
  };

  /** The clip has ended on its last frame. The pause button goes, so its focus moves to replay. */
  const ended = () => {
    if (replay.current?.parentElement?.contains(document.activeElement)) replay.current.focus();
    setState("still");
  };

  return (
    <div className="sp-film-w sp-in" style={revealDelay(0.18)}>
      <div ref={film} className="sp-film" data-paused={state === "paused" || undefined} aria-hidden="true">
        <video ref={clip} src={near ? video : undefined} poster={poster} muted playsInline preload={near ? "auto" : "none"} onEnded={ended} className="sp-film-video" />
        <div className="sp-cap">
          {captions.map((caption, i) => (
            <p key={i}>{caption}</p>
          ))}
        </div>
      </div>
      {/* The line that stays, for screen readers (the film itself is hidden from them). */}
      <p className="sr-only">{captions[captions.length - 1]}</p>
      <div className="sp-film-btns">
        {state !== "still" && <PauseButton playing={running} label={running ? t("pause") : t("play")} onClick={togglePause} className="static" />}
        <button ref={replay} type="button" className="sp-replay" onClick={playScene}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
            <path d="M3 3v5h5" />
          </svg>
          {replayLabel}
        </button>
      </div>
    </div>
  );
}
