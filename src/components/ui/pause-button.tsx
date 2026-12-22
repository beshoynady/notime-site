/**
 * The small round pause/play button (D228), shared by looping videos and the endless CSS loops
 * (D244) so there is only one look: 36px, Espresso with a faint ivory ring, a pause or play icon.
 * Focused, the ring turns solid ivory inside an Espresso outline, so it shows on any photo. An
 * unseen 4px band around it makes the touch area 44×44 (D294).
 * The caller places it with `className` (inside a positioned box, or `relative` in a row) and swaps the label.
 */
import type { ComponentProps } from "react";
import { PauseIcon, PlayIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

type PauseButtonProps = Omit<ComponentProps<"button">, "children" | "type"> & {
  /** Shows the pause icon while the thing it controls is moving, the play icon while it rests. */
  playing: boolean;
  label: string;
};

export function PauseButton({ playing, label, className, ...rest }: PauseButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        "vid-toggle absolute z-[3] before:absolute before:-inset-1 before:content-[''] grid size-9 cursor-pointer place-items-center rounded-full bg-espresso/75 text-ivory ring-1 ring-ivory/35 transition-[opacity,background-color] duration-300 hover:bg-espresso/85 focus-visible:ring-3 focus-visible:ring-ivory focus-visible:outline-espresso motion-reduce:transition-none",
        className,
      )}
      {...rest}
    >
      {playing ? <PauseIcon size={14} /> : <PlayIcon size={14} />}
    </button>
  );
}
