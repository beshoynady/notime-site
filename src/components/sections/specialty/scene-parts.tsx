/** The small pieces the services' scenes share (PR & Influencers', Marketing's): photos, signs and the platforms' icons. */
import Image from "next/image";
import type { ReactNode } from "react";
import type { ScenePhoto } from "@/content/specialty-pages/media";
import { cn } from "@/lib/cn";

/** A photo filling its box, cut around the part that matters. */
export function Photo({ photo, sizes, className }: { photo: ScenePhoto; sizes: string; className?: string }) {
  return (
    <span className={cn("pk-photo", !photo.cutout && "pk-ground", className)}>
      <Image src={photo.src} alt="" fill sizes={sizes} className="object-cover" style={{ objectPosition: photo.focus }} />
    </span>
  );
}

const SIGNS = {
  check: "M5 12.5l4.5 4.5L19 7",
  cross: "M6 6l12 12M18 6L6 18",
  heart: "M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z",
  comment: "M4 5h16v11H9l-5 4z",
  send: "M21 4L3 11l7 3 3 7z",
  video: "M9 3h6a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zM10.5 9l4 3-4 3z",
  place: "M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16.5 16.5L21 21",
  person: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c1-5 4-7 8-7s7 2 8 7",
  home: "M4 11l8-7 8 7v9H4z",
  plus: "M12 5v14M5 12h14",
  play: "M8 5l11 7-11 7z",
  evening: "M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10z",
};

/** A line-drawn sign, at the size and in the colour of the text around it. */
export function Sign({ name }: { name: keyof typeof SIGNS }) {
  return (
    <svg viewBox="0 0 24 24" className="pk-sign" aria-hidden="true">
      <path d={SIGNS[name]} />
    </svg>
  );
}

/** A coloured pill with a check: approved, sent, posted. */
export function Done({ children, className }: { children: string; className?: string }) {
  return (
    <span className={cn("pk-done", className)}>
      <Sign name="check" />
      {children}
    </span>
  );
}

export type PlatformName = "instagram" | "tiktok" | "snapchat" | "youtube" | "x" | "facebook" | "linkedin" | "website";

const PLATFORMS: Record<PlatformName, ReactNode> = {
  instagram: (
    <g fill="none" stroke="#fff" strokeWidth={2.2}>
      <rect x={7.5} y={7.5} width={17} height={17} rx={5} />
      <circle cx={16} cy={16} r={4.2} />
      <circle cx={21} cy={11} r={0.4} />
    </g>
  ),
  tiktok: <path d="M17.5 7v12.6a3.6 3.6 0 1 1-3.6-3.6M17.5 8c.5 3 2.7 4.7 5.5 4.9" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" />,
  snapchat: (
    <path
      d="M16 7.5c3.3 0 5 2.3 5 5v2.3l2 .7-1.7 1.6c.6 1.9 1.8 2.9 3.2 3.3-.4 1-1.8 1.2-2.9 1.4l-.6 1.3c-1.7-.3-2.7.1-5 1.5-2.3-1.4-3.3-1.8-5-1.5l-.6-1.3c-1.1-.2-2.5-.4-2.9-1.4 1.4-.4 2.6-1.4 3.2-3.3L9 15.5l2-.7v-2.3c0-2.7 1.7-5 5-5z"
      fill="#fff"
      stroke="#2e2017"
      strokeWidth={1.3}
      strokeLinejoin="round"
    />
  ),
  youtube: <path d="M12.5 10.5l9 5.5-9 5.5z" fill="#fff" />,
  x: <path d="M9 9l14 14M23 9L9 23" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" />,
  facebook: <path d="M17.5 26V16.5h3l.5-3.6h-3.500v-2c0-1.2.5-1.9 1.9-1.900H21V5.800c-.5-.1-1.5-.2-2.6-.2-2.8 0-4.6 1.6-4.6 4.600v2.700h-3v3.600h3V26z" fill="#fff" />,
  linkedin: (
    <path
      d="M9 13h3.200v10.500H9zM10.6 8a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.800zM14.5 13h3v1.500c.6-1 1.7-1.8 3.3-1.8 3 0 3.7 1.9 3.7 4.700v6.100h-3.200v-5.500c0-1.4-.2-2.5-1.7-2.500s-1.9 1.1-1.9 2.500v5.500h-3.200z"
      fill="#fff"
    />
  ),
  website: <path d="M16 6.500a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19zM6.5 16h19M16 6.500c5 5.5 5 13.5 0 19M16 6.500c-5 5.5-5 13.5 0 19" fill="none" stroke="#fff" strokeWidth={2} />,
};

/** A platform's icon, or a globe for the client's own website. */
export function Platform({ name }: { name: PlatformName }) {
  return (
    <svg viewBox="0 0 32 32" className={`pk-platform pk-${name}`} aria-hidden="true">
      {PLATFORMS[name]}
    </svg>
  );
}
