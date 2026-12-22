"use client";

/**
 * Visual Production's showreel frame (D295): NO TIME's own films, the showreel on a large screen
 * in the middle and two vertical reels standing closer at its sides. They load only once the frame
 * comes near, and play one at a time, each for a few seconds, while the others rest on their frame.
 * The frame's pause button stops them (its `data-loop` box gets `data-paused`), and so does the
 * story while the frame is out of sight (`.is-off`). Under reduced motion only the posters load.
 */
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { loopsRunning } from "@/components/motion/loops";
import type { Clip } from "@/content/specialty-pages";
import { useNear } from "@/hooks/use-near";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";

/** How long each film plays before the next one takes over. */
const TURN_MS = 7000;

export function ReelTrio({ main, reels }: { main: Clip; reels: [Clip, Clip] }) {
  const box = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  // Under reduced motion nothing plays, so only the posters load (`near` is false until hydrated).
  const near = useNear(box);
  const playable = near && !prefersReducedMotion();
  const [turn, setTurn] = useState(0);
  const [running, setRunning] = useState(false);
  const clips = [main, ...reels];

  // Runs while the frame is in sight and not paused by the visitor.
  useEffect(() => {
    const frame = box.current?.closest<HTMLElement>("[data-loop]");
    if (!frame || !playable) return;
    const sync = () => setRunning(loopsRunning(frame));
    sync();
    const watch = new MutationObserver(sync);
    watch.observe(frame, { attributes: true, attributeFilter: ["class", "data-paused"] });
    return () => watch.disconnect();
  }, [playable]);

  // The film whose turn it is plays; the others rest. The turns move on while running.
  useEffect(() => {
    videos.current.forEach((video, i) => {
      if (!video) return;
      if (running && i === turn) video.play().catch(() => {});
      else video.pause();
    });
    if (!running) return;
    const next = window.setTimeout(() => setTurn((t) => (t + 1) % clips.length), TURN_MS);
    return () => window.clearTimeout(next);
  }, [running, turn, clips.length]);

  return (
    <div ref={box} className="pv-trio">
      {clips.map((clip, i) => (
        // Each film is a layer at its depth: the screen behind, the two reels closer.
        <div key={clip.video} className="depth-layer depth-box" style={{ "--z": i ? 12 : 3 } as CSSProperties}>
          <div className={`pv-film pv-film-${i}`} data-on={i === turn || undefined}>
            <video
              ref={(el) => {
                videos.current[i] = el;
              }}
              src={playable ? clip.video : undefined}
              poster={near ? clip.poster : undefined}
              muted
              loop
              playsInline
              preload="metadata"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
