/** The pieces Websites & Apps' hero scene and its services screens are built from. */
import { getMessages } from "next-intl/server";
import Image from "next/image";
import type { ReactNode } from "react";
import { getSpecialtyCopy, type Blur, type ScreenWords } from "@/content/specialty-pages";
import { cn } from "@/lib/cn";
import { FRAME_SIZES } from "../frame-parts";

/** The width a photo asks for when it fills the window. */
export const WINDOW_SIZES = "(min-width: 1024px) 1200px, 100vw";

/** The page's copy in one language, for the screens that show words from another story or language. */
export async function copyIn(locale: string) {
  return getSpecialtyCopy(await getMessages({ locale }), "software-digital");
}

/**
 * The photo the interface is drawn on, pushing in slowly, with the screen moving as one with it. The
 * hero film's photo comes with its `blur` copy and loads at once.
 */
export function Cam({ src, sizes = FRAME_SIZES, blur, children }: { src: string; sizes?: string; blur?: Blur; children: ReactNode }) {
  return (
    <div className="sw-view" aria-hidden="true">
      <div className="sw-cam">
        <Image src={src} alt="" fill sizes={sizes} loading={blur ? "eager" : undefined} placeholder={blur} className="object-cover" />
        {children}
      </div>
    </div>
  );
}

/** A small photo inside a drawn screen, filling its box. */
export function Shot({ src, className, sizes = "160px" }: { src: string; className?: string; sizes?: string }) {
  return (
    <span className={cn("sw-shot", className)}>
      <Image src={src} alt="" fill sizes={sizes} className="object-cover" />
    </span>
  );
}

/**
 * One service on the stage: what fills the browser window, the phone standing in front of it, and
 * anything else drawn over both. It is one picture to screen readers, described by `alt`.
 */
export function Screens({ alt, className, window, phone, children }: { alt: string; className?: string; window: ReactNode; phone?: ReactNode; children?: ReactNode }) {
  return (
    <div className={cn("sws", className)} role="img" aria-label={alt}>
      <div className="sws-win">{window}</div>
      {phone && <Phone className="sws-front">{phone}</Phone>}
      {children}
    </div>
  );
}

/** A phone, its screen's text sized by its own width (`--mw`). */
export function Phone({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("sws-phone", className)}>
      <div className="sws-phone-in">{children}</div>
    </div>
  );
}

/** The example app's events list, scrolling, over its tab bar; on the apps and UX screens. */
export function AppFeed({ words, feed }: { words: ScreenWords<"app">; feed: string[] }) {
  const events = [1, 2, 3, 4, 5] as const;
  return (
    <>
      <div className="sws-pad">
        <strong className="sws-big">{words.title}</strong>
        <div className="sws-feed">
          {events.map((n, i) => (
            <figure key={n}>
              <Shot src={feed[i]} sizes="200px" />
              <figcaption>
                <strong>{words[`event${n}`]}</strong>
                <small>{words[`time${n}`]}</small>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <AppTabs words={words} />
    </>
  );
}

/** The app's tab bar, with the open tab (`on`) marked. */
export function AppTabs({ words, on = "home" }: { words: ScreenWords<"app">; on?: "home" | "bookings" }) {
  return (
    <div className="sws-tabs">
      {(["home", "bookings", "account"] as const).map((tab) => (
        <small key={tab} data-on={tab === on || undefined}>
          {words[tab]}
        </small>
      ))}
    </div>
  );
}
