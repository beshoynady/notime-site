/** The small pieces the scenes of PR & Influencers' sections share: photos, signs and the platforms' icons. */
import Image from "next/image";
import type { ReactNode } from "react";
import type { CampaignPhoto } from "@/content/specialty-pages/pr-influencers";
import { cn } from "@/lib/cn";

/** A photo filling its box, cut around the part that matters. */
export function Photo({ photo, sizes, className }: { photo: CampaignPhoto; sizes: string; className?: string }) {
  return (
    <span className={cn("pk-photo", className)}>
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

export type PlatformName = "instagram" | "tiktok" | "snapchat" | "youtube";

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
};

/** A platform's icon. */
export function Platform({ name }: { name: PlatformName }) {
  return (
    <svg viewBox="0 0 32 32" className={`pk-platform pk-${name}`} aria-hidden="true">
      {PLATFORMS[name]}
    </svg>
  );
}
