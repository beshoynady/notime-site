/**
 * The site's icons, drawn as inline SVG in one stroke weight (from the prototype). Directional
 * icons (arrows) take `flip` so they point the reading way in Arabic.
 */
import type { SVGProps } from "react";
import { cn } from "@/lib/cn";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

/** Shared SVG frame: 24×24 view box, hidden from screen readers (the link or button names it). */
function Svg({ size = 20, className, children, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" className={className} {...rest}>
      {children}
    </svg>
  );
}

/** Arrow pointing forward in the reading direction (right in English, left in Arabic). */
export function ArrowIcon({ className, ...rest }: IconProps) {
  return (
    <Svg strokeWidth={1.8} className={cn("rtl:-scale-x-100", className)} {...rest}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Svg>
  );
}

/** Small chevron for the Services trigger; turns over when the mega menu opens. */
export function ChevronIcon(props: IconProps) {
  return (
    <Svg size={12} strokeWidth={2} {...props}>
      <path d="M6 9l6 6 6-6" />
    </Svg>
  );
}

/** Arrow pointing up, for "back to top". */
export function ArrowUpIcon(props: IconProps) {
  return (
    <Svg size={14} strokeWidth={2} {...props}>
      <path d="M12 19V5M6 11l6-6 6 6" />
    </Svg>
  );
}

/** A circling arrow, for "Play the scene again" on the specialty hero's film. */
export function ReplayIcon(props: IconProps) {
  return (
    <Svg size={16} strokeWidth={1.8} {...props}>
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </Svg>
  );
}

/** The close cross of the sheet and the mobile menu. */
export function CloseIcon(props: IconProps) {
  return (
    <Svg strokeWidth={1.8} {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </Svg>
  );
}

/** The three-line menu button on phones. */
export function MenuIcon(props: IconProps) {
  return (
    <Svg size={24} strokeWidth={1.8} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Svg>
  );
}

/** The WhatsApp mark (filled). */
export function WhatsAppIcon(props: IconProps) {
  return (
    <Svg fill="currentColor" stroke="none" {...props}>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z" />
    </Svg>
  );
}

/** The WhatsApp speech bubble alone, without the handset (the About close's button). */
export function ChatIcon(props: IconProps) {
  return (
    <Svg fill="currentColor" stroke="none" {...props}>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z" />
    </Svg>
  );
}

/** The Instagram mark (outline). */
export function InstagramIcon(props: IconProps) {
  return (
    <Svg strokeWidth={1.7} {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.9" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </Svg>
  );
}

/** The Facebook mark (filled). */
export function FacebookIcon(props: IconProps) {
  return (
    <Svg fill="currentColor" stroke="none" {...props}>
      <path d="M13.4 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.7v3h2.6V21z" />
    </Svg>
  );
}

/** An envelope (outline), for the email button. */
export function MailIcon(props: IconProps) {
  return (
    <Svg strokeWidth={1.7} strokeLinejoin="round" {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m3.8 6.5 8.2 6.3 8.2-6.3" />
    </Svg>
  );
}

/** Solid play triangle, for the video pause/play toggle. */
export function PlayIcon(props: IconProps) {
  return (
    <Svg stroke="none" fill="currentColor" {...props}>
      <path d="M8 5v14l11-7z" />
    </Svg>
  );
}

/** Two solid bars, for the video pause/play toggle. */
export function PauseIcon(props: IconProps) {
  return (
    <Svg stroke="none" fill="currentColor" {...props}>
      <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
    </Svg>
  );
}
