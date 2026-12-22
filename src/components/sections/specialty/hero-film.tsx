"use client";

/**
 * The hero's film (D202, D264): it plays once when it comes into view and holds its last frame,
 * while the captions take turns over it (the last one stays). "Play the scene again" starts it
 * over. A pause button stops the film and its captions while they run (WCAG 2.2.2, D228's look),
 * beside the replay button. The film is a clip (`video`), loaded only once it is near the screen,
 * or a scene drawn in code (`scene`, from the page's own module), which ends when its part marked
 * `data-scene-end` finishes. Under reduced motion nothing plays by itself: the clip shows its
 * poster, a scene its final state, with the last line. The film is decorative, so it is hidden from
 * screen readers; its buttons are not, and its last line is read once.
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
  /** The film's kind, on the film as `data-kind`, so its CSS can time the captions. */
  kind: FilmData["kind"];
  /** The clip, for a `video` film. */
  video?: { src: string; poster: string };
  /** The scene, for a film drawn in code. */
  scene?: ReactNode;
  captions: string[];
  replayLabel: string;
}

/** "still" before the first play and on the last frame, "running" while the scene plays, "paused" by the visitor. */
type FilmState = "still" | "running" | "paused";

export function HeroFilm({ kind, video, scene, captions, replayLabel }: HeroFilmProps) {
  // The pause button names what it stops: the clip, or the drawn scene's animation.
  const t = useTranslations(scene ? "loops" : "video");
  const film = useRef<HTMLDivElement>(null);
  const clip = useRef<HTMLVideoElement>(null);
  const replay = useRef<HTMLButtonElement>(null);
  const [state, setState] = useState<FilmState>("still");
  // Each request to play the scene from the top (the first view, every replay) bumps this.
  const [takes, setTakes] = useState(0);
  // The clip loads once it is near (never by itself under reduced motion), or as soon as the scene
  // is asked for. `near` is false until after hydration, so the media query is read on the client only.
  const near = useNear(film);
  const loaded = takes > 0 || (near && !prefersReducedMotion());

  /** Asks for the scene from the top. A drawn scene stays in its final state under reduced motion. */
  const playScene = () => {
    if (!video && prefersReducedMotion()) return;
    setTakes((n) => n + 1);
  };

  // Plays the scene from the top: the captions (and a drawn scene) restart, and the clip runs from 0.
  useEffect(() => {
    const el = film.current;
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
    const el = film.current;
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

  const running = state === "running";

  /** Pauses the running scene, or lets a paused one carry on (CSS pauses everything drawn). */
  const togglePause = () => {
    if (running) clip.current?.pause();
    else clip.current?.play().catch(() => {});
    setState(running ? "paused" : "running");
  };

  /** The film has reached its last frame. The pause button goes, so its focus moves to replay. */
  const ended = () => {
    if (replay.current?.parentElement?.contains(document.activeElement)) replay.current.focus();
    setState("still");
  };

  /** A drawn scene ends when its last moving part does. */
  const sceneMoved = (e: AnimationEvent) => {
    if (e.target instanceof Element && e.target.hasAttribute("data-scene-end")) ended();
  };

  return (
    <div className="sp-film-w sp-in" data-scene={scene ? "" : undefined} style={revealDelay(0.18)}>
      <div
        ref={film}
        className="sp-film"
        data-kind={kind}
        data-paused={state === "paused" || undefined}
        // A drawn scene on its last frame after a play: whatever still moves holds (its camera). A clip's
        // captions finish on their own timing.
        data-ended={(scene && takes > 0 && state === "still") || undefined}
        onAnimationEnd={scene ? sceneMoved : undefined}
        aria-hidden="true"
      >
        {video && (
          <video
            ref={clip}
            src={loaded ? video.src : undefined}
            poster={video.poster}
            muted
            playsInline
            preload={loaded ? "auto" : "none"}
            onEnded={ended}
            className="sp-film-video"
          />
        )}
        {scene}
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
          <ReplayIcon />
          {replayLabel}
        </button>
      </div>
    </div>
  );
}
