"use client";

/**
 * A services stage's opening scene (`service-pages.md`): it plays once when the stage is well in
 * view, then the stage becomes the page's services. The page draws the scene in CSS and tells its
 * moments apart by the stage's `data-scene`:
 * - `wait`: its first frame, until the visitor arrives and its pictures have loaded;
 * - `play`: the animations run, until the one on the part marked `data-scene-end` ends;
 * - `done`: the services, which is also what shows without script, under reduced motion, and to a
 *   visitor whose link names a service.
 * The stage is a `data-loop` section, so the scene pauses off screen and with its pause button.
 */
import { useCallback, useEffect, useRef, useState, type AnimationEvent } from "react";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";
import { hashTarget } from "@/lib/hash-target";
import { cn } from "@/lib/cn";
import { ReplayIcon } from "./icons";
import { LoopToggle } from "./loop-toggle";

export type SceneState = "wait" | "play" | "done";

/** How much of the stage is on screen when its scene starts. */
const IN_VIEW = 0.6;

/** The longest the scene waits for its pictures, so a slow connection still plays it. */
const PICTURES_MS = 3000;

/** Resolves once the pictures in `el` that are on their way have loaded, or after `PICTURES_MS`. */
function picturesReady(el: HTMLElement): Promise<unknown> {
  const loads = Array.from(el.querySelectorAll("img"), (img) => (img.complete ? null : img.decode().catch(() => {})));
  return Promise.race([Promise.all(loads), new Promise((resolve) => setTimeout(resolve, PICTURES_MS))]);
}

/**
 * The scene's state for the stage whose element takes `stageProps`. `finish` ends the scene at once
 * (call it when the visitor chooses a service), and `replay` plays it again from the start.
 */
export function useStageScene<T extends HTMLElement>() {
  const stage = useRef<T>(null);
  const [state, setState] = useState<SceneState>("done");

  useEffect(() => {
    const el = stage.current;
    if (!el || prefersReducedMotion() || el.contains(hashTarget())) return;
    let first = true;
    let gone = false;
    const view = new IntersectionObserver(
      ([entry]) => {
        const arrived = entry.isIntersecting && entry.intersectionRatio >= IN_VIEW;
        if (arrived) view.disconnect();
        // A visitor who is at the stage before the script starts keeps the services they see.
        if (first && !arrived) setState("wait");
        // Only from "wait": they may choose a service while the pictures load.
        else if (!first && arrived) picturesReady(el).then(() => !gone && setState((was) => (was === "wait" ? "play" : was)));
        first = false;
      },
      { threshold: [0, IN_VIEW] },
    );
    view.observe(el);
    return () => {
      gone = true;
      view.disconnect();
    };
  }, []);

  /** Ends or restarts the scene, letting go of a pause (its button starts afresh each time). */
  const go = useCallback((next: SceneState) => {
    stage.current?.removeAttribute("data-paused");
    setState(next);
  }, []);
  const finish = useCallback(() => go("done"), [go]);
  const replay = useCallback(() => go("play"), [go]);

  /** The scene ends when its last moving part does. */
  const onAnimationEnd = (event: AnimationEvent<T>) => {
    if (event.target instanceof Element && event.target.hasAttribute("data-scene-end")) finish();
  };

  return { state, finish, replay, stageProps: { ref: stage, "data-scene": state, "data-loop": "", onAnimationEnd } };
}

/**
 * The scene's one button, on the picture: pause while it plays (WCAG 2.2.2), then replay. The page
 * places it with `className`. Keyboard focus stays on it when one takes the other's place. Without
 * motion there is nothing to replay, so it is hidden.
 */
export function SceneButton({ state, onReplay, label, className }: { state: SceneState; onReplay: () => void; label: string; className?: string }) {
  const box = useRef<HTMLSpanElement>(null);
  const focused = useRef(false);

  useEffect(() => {
    if (focused.current && !box.current?.contains(document.activeElement)) box.current?.querySelector("button")?.focus();
  }, [state]);

  return (
    <span
      ref={box}
      className={cn("stg-scene-btn", className)}
      onFocus={() => (focused.current = true)}
      // A button leaving the page as the scene changes keeps the focus here; one the visitor leaves doesn't.
      onBlur={(event) => (focused.current = !event.target.isConnected)}
    >
      {state === "done" ? (
        <button type="button" className="stg-replay" onClick={onReplay}>
          <ReplayIcon />
          {label}
        </button>
      ) : (
        <LoopToggle className="relative" />
      )}
    </span>
  );
}
