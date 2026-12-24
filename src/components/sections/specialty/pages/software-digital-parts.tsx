/** The pieces Websites & Apps' hero scene and its services screens are built from. */
import { getMessages } from "next-intl/server";
import Image from "next/image";
import type { ReactNode } from "react";
import { getSpecialtyCopy, type Blur } from "@/content/specialty-pages";
import { cn } from "@/lib/cn";
import { FRAME_SIZES } from "../frame-parts";
import { LineIcon, type LineIconName } from "./software-digital-icons";

/** The width a photo asks for when it fills the window. */
export const WINDOW_SIZES = "(min-width: 1024px) 1200px, 100vw";

/** The page's copy in one language, for the screens that show words from another story or language. */
export async function copyIn(locale: string) {
  return getSpecialtyCopy(await getMessages({ locale }), "software-digital");
}

/**
 * The photo the hero's interface is drawn on, pushing in slowly, with the screen moving as one with
 * it. It comes with its `blur` copy and loads at once.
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

/** The invented clients whose products the screens show; each has its own colours (`data-client`, in the devices CSS). */
export type Client = "restaurant" | "trips" | "catering" | "sports" | "clinic" | "camp";

/**
 * One service on the stage: what fills the browser window, the phone standing in front of it, and
 * anything else drawn over both. It is one picture to screen readers, described by `alt`.
 */
export function Screens({
  alt,
  client,
  className,
  window,
  phone,
  children,
}: {
  alt: string;
  client: Client;
  className?: string;
  window: ReactNode;
  phone: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className={cn("sws", className)} data-client={client} role="img" aria-label={alt}>
      <div className="sws-win">{window}</div>
      <Phone className="sws-front">{phone}</Phone>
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

/** A client's logo: its mark and its name. */
export function Brand({ icon, name }: { icon: LineIconName; name: string }) {
  return (
    <strong className="sws-brand">
      <LineIcon name={icon} />
      {name}
    </strong>
  );
}

/** The bar at the top of a phone's screen: the client's logo, and what stands at its other end. */
export function PhoneBar({ children }: { children: ReactNode }) {
  return <div className="sws-bar">{children}</div>;
}
