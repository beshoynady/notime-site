"use client";

/**
 * The hero's film (D202, D264): it plays once when it comes into view and holds its last frame,
 * while the captions take turns over it (the last one stays). "Play the scene again" starts it
 * over. A pause button stops the film and its captions while they run (WCAG 2.2.2, D228's look),
 * beside the replay button. The film is a clip (kind `video`), loaded only once it is near the
 * screen, or a scene drawn in code (any other kind, drawn by the page's own module as `scene`),
 * which ends when its part marked `data-scene-end` finishes. A scene with a part marked
 * `data-floats` keeps floating gently after its end, so its pause button stays. Under reduced motion nothing plays by
 * itself: the clip shows its poster, a scene its final state (and offers no replay, specialty.css),
 * with the last line. The film is decorative, so it is hidden from screen readers; its buttons are
 * not, and its last line is read once.
 */
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, type AnimationEvent, type ReactNode } from "react";
import { ReplayIcon } from "@/components/ui/icons";
import { PauseButton } from "@/components/ui/pause-button";
import type { FilmData } from "@/content/specialty-pages";
import { useNear } from "@/hooks/use-near";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";
import { revealDelay } from "@/lib/reveal";

interface HeroFilmProps {
  film: FilmData;
  /** A drawn film's scene, from the page's own module. */
  scene?: ReactNode;
  captions: string[];
  replayLabel: string;
}

/**
 * "still" before the first play and on the last frame, "running" while the scene plays, "floating"
 * after the end of a scene that keeps floating, "paused" by the visitor.
 */
type FilmState = "still" | "running" | "floating" | "paused";

export function HeroFilm({ film, scene, captions, replayLabel }: HeroFilmProps) {
  const clipData = film.kind === "video" ? film : undefined;
  // The pause button names what it stops: the clip, or the drawn scene's animation.
  const t = useTranslations(clipData ? "video" : "loops");
  const box = useRef<HTMLDivElement>(null);
  const clip = useRef<HTMLVideoElement>(null);
  const replay = useRef<HTMLButtonElement>(null);
  const [state, setState] = useState<FilmState>("still");
  // Each request to play the scene from the top (the first view, every replay) bumps this.
  const [takes, setTakes] = useState(0);
  // What a paused film goes back to: the scene, or its floating after the end.
  const resumeTo = useRef<FilmState>("running");
  // The clip loads once it is near (never by itself under reduced motion), or as soon as the scene
  // is asked for. `near` is false until after hydration, so the media query is read on the client only.
  const near = useNear(clip);
  const loaded = takes > 0 || (near && !prefersReducedMotion());

  // Plays the scene from the top: the captions (and a drawn scene) restart, and the clip runs from 0.
  useEffect(() => {
    const el = box.current;
    if (!takes || !el) return;
    // Drop the playing mark, let the browser see that, then set it again: the animations restart.
    el.removeAttribute("data-play");
    void el.offsetWidth;
    el.setAttribute("data-play", "");
    const v = clip.current;
    if (v) {
      v.currentTime = 0;
      v.play().catch(() => {});
    }
    setState("running");
  }, [takes]);

  // Plays the scene once, the first time it is well in view.
  useEffect(() => {
    const el = box.current;
    if (!el || prefersReducedMotion()) return;
    const view = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        view.disconnect();
        setTakes((n) => n + 1);
      },
      { threshold: 0.35 },
    );
    view.observe(el);
    return () => view.disconnect();
  }, []);

  const running = state === "running" || state === "floating";

  /** Pauses the running scene, or lets a paused one carry on (CSS pauses everything drawn). */
  const togglePause = () => {
    if (running) {
      clip.current?.pause();
      resumeTo.current = state;
      setState("paused");
    } else {
      clip.current?.play().catch(() => {});
      setState(resumeTo.current);
    }
  };

  /** The film has reached its last frame. Unless the scene floats on, the pause button goes, so its focus moves to replay. */
  const ended = () => {
    if (box.current?.querySelector("[data-floats]")) return setState("floating");
    if (replay.current?.parentElement?.contains(document.activeElement)) replay.current.focus();
    setState("still");
  };

  /** A drawn scene ends when its last moving part does. */
  const sceneMoved = (e: AnimationEvent) => {
    if (e.target instanceof Element && e.target.hasAttribute("data-scene-end")) ended();
  };

  return (
    <div className="sp-film-w sp-in" style={revealDelay(0.18)}>
      {/* A loop section like the frames' (globals.css): the visitor's pause stops everything in it. */}
      <div
        ref={box}
        className="sp-film"
        data-kind={film.kind}
        data-loop
        data-paused={state === "paused" || undefined}
        // A drawn scene on its last frame after a play: whatever still moves holds (its camera). A clip's
        // captions finish on their own timing.
        data-ended={(!clipData && takes > 0 && (state === "still" || state === "floating")) || undefined}
        onAnimationEnd={clipData ? undefined : sceneMoved}
        aria-hidden="true"
      >
        {clipData ? (
          <video
            ref={clip}
            src={loaded ? clipData.video : undefined}
            poster={clipData.poster}
            muted
            playsInline
            preload={loaded ? "auto" : "none"}
            onEnded={ended}
            className="sp-film-video"
          />
        ) : (
          scene
        )}
        <div className="sp-cap">
          {captions.map((caption, i) => (
            <p key={i}>{caption}</p>
          ))}
        </div>
      </div>
      {/* The line that stays, for screen readers (the film itself is hidden from them). */}
      <p className="sr-only">{captions[captions.length - 1]}</p>
      <div className="sp-film-btns">
        {state !== "still" && <PauseButton playing={running} label={running ? t("pause") : t("play")} onClick={togglePause} className="relative" />}
        <button ref={replay} type="button" className="sp-replay" onClick={() => setTakes((n) => n + 1)}>
          <ReplayIcon />
          {replayLabel}
        </button>
      </div>
    </div>
  );
}
