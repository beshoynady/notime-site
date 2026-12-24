/** The line icons inside Websites & Apps' drawn screens, in one stroke; decorative, sized in the text's own `em`. */
import type { ReactNode } from "react";

const ICONS = {
  leaf: <path d="M12 21V9M12 9c0-4 3-6 7-6 0 4-3 6-7 6zM12 13c0-3-3-5-7-5 0 3 3 5 7 5z" />,
  sun: (
    <>
      <circle cx="12" cy="10" r="4" />
      <path d="M2 19c4-4 7-4 10-1s6 3 10-1" />
    </>
  ),
  run: <path d="M3 17c5 0 6-9 11-9 3 0 4 3 7 3M3 21h18" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-4-4" />
    </>
  ),
  cart: (
    <>
      <path d="M3 4h2l2.4 11h10.2L20 7H6" />
      <circle cx="9" cy="20" r="1.3" />
      <circle cx="17" cy="20" r="1.3" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7" />,
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1-5 4-7 8-7s7 2 8 7" />
    </>
  ),
  home: <path d="M4 11l8-7 8 7v9H4z" />,
  calendar: (
    <>
      <rect x="4" y="5" width="16" height="16" rx="2" />
      <path d="M4 10h16M8 3v4M16 3v4" />
    </>
  ),
  chat: <path d="M4 5h16v11H10l-5 4v-4H4z" />,
  bell: <path d="M6 17V11a6 6 0 0112 0v6l2 2H4zM10 21h4" />,
  menu: <path d="M5 6h14M5 12h14M5 18h14" />,
  pin: (
    <>
      <path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  file: <path d="M6 3h8l4 4v14H6zM14 3v4h4" />,
  bars: <path d="M5 20V11M12 20V5M19 20v-6" />,
  team: (
    <>
      <circle cx="9" cy="9" r="3.5" />
      <circle cx="17" cy="10" r="2.5" />
      <path d="M2.5 20c.6-4 3-6 6.5-6s6 2 6.5 6M16 14.5c3 0 5 1.5 5.5 4.5" />
    </>
  ),
  box: <path d="M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9" />,
  truck: (
    <>
      <path d="M2 6h12v11H2zM14 10h4l4 4v3h-8z" />
      <circle cx="7" cy="18" r="1.8" />
      <circle cx="17" cy="18" r="1.8" />
    </>
  ),
  camera: (
    <>
      <path d="M4 8h4l2-3h4l2 3h4v11H4z" />
      <circle cx="12" cy="13" r="3.2" />
    </>
  ),
  spark: <path d="M12 3l2 6 6 3-6 3-2 6-2-6-6-3 6-3z" />,
  back: <path d="M15 5l-7 7 7 7" />,
} satisfies Record<string, ReactNode>;

export type LineIconName = keyof typeof ICONS;

/** One icon, as big as 1.3 lines of the text beside it. */
export function LineIcon({ name }: { name: LineIconName }) {
  return (
    <svg viewBox="0 0 24 24" className="sws-ic" data-icon={name} aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}
