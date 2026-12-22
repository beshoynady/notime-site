"use client";

/**
 * Visual Production's showreel frame (D295): NO TIME's own films, the showreel on a large screen
 * in the middle and two vertical reels standing closer at its sides. They load only once the frame
 * comes near, and play one at a time, each for a few seconds, while the others rest on their frame.
 * The frame's pause button stops them (its `data-loop` box gets `data-paused`), and so does the
 * story while the frame is out of sight (`.is-off`). Under reduced motion the posters show.
 */
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Clip } from "@/content/specialty-pages";
import { useNear } from "@/hooks/use-near";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";

/** How long each film plays before the next one takes over. */
const TURN_MS = 7000;

export function ReelTrio({ main, reels }: { main: Clip; reels: [Clip, Clip] }) {
  const box = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const near = useNear(box);
  const [turn, setTurn] = useState(0);
  const [running, setRunning] = useState(false);
  const clips = [main, ...reels];

  // Runs while the frame is in sight and not paused by the visitor.
  useEffect(() => {
    const frame = box.current?.closest<HTMLElement>("[data-loop]");
    if (!frame || !near || prefersReducedMotion()) return;
    const sync = () => setRunning(!frame.classList.contains("is-off") && !frame.hasAttribute("data-paused"));
    sync();
    const watch = new MutationObserver(sync);
    watch.observe(frame, { attributes: true, attributeFilter: ["class", "data-paused"] });
    return () => watch.disconnect();
  }, [near]);

  // The film whose turn it is plays; the others rest. The turns move on while running.
  useEffect(() => {
    videos.current.forEach((video, i) => {
      if (!video) return;
      if (running && i === turn) video.play().catch(() => {});
      else video.pause();
    });
    if (!running) return;
    const next = window.setTimeout(() => setTurn((t) => (t + 1) % 3), TURN_MS);
    return () => window.clearTimeout(next);
  }, [running, turn]);

  return (
    <div ref={box} className="pv-trio">
      {clips.map((clip, i) => (
        // Each film is a layer at its depth: the screen behind, the two reels closer.
        <div key={clip.video} className="depth-layer pv-l" style={{ "--z": i ? 12 : 3 } as CSSProperties}>
          <div className={`pv-film pv-film-${i}`} data-on={i === turn || undefined}>
            <video
              ref={(el) => {
                videos.current[i] = el;
              }}
              src={near ? clip.video : undefined}
              poster={near ? clip.poster : undefined}
              muted
              loop
              playsInline
              preload={near ? "metadata" : "none"}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
