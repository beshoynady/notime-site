"use client";

/**
 * The site header (owner, 2026-12-22). From 1024px: logo, nav with the Services mega menu, the
 * language link and the quote button. Below 1024px: logo, the EN | ع switch and the menu button for
 * the phone menu. At the top of the page the bar has no ground; after 60px of scroll it floats as an
 * Ivory capsule with the NO mark. It hides on the way down and comes back on the way up, but never
 * while a menu is open. The bar's looks live in `site-header.css`.
 */
import "./site-header.css";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { buttonClass } from "@/components/ui/button-link";
import { ChevronIcon, MenuIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/logo";
import { NoGlyph } from "@/components/ui/no-mark";
import { companyLinks, currentNavItem } from "@/config/nav";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { HEADER_FLOAT_AT, HEADER_HIDE_DELTA, nextHeaderHidden } from "@/lib/header-hide";
import { LangLink, LangSwitch } from "./lang-switch";
import { MegaMenu } from "./mega-menu";
import { MobileMenu } from "./mobile-menu";

/**
 * Follows the scroll: `floating` past 60px, `hidden` on the way down (unless `locked`), and `ready`
 * once the first position is known, so a page opened halfway down doesn't animate into the capsule.
 * It also keeps `--sy` on the header (the scroll, up to 60px): how far the header comes down from
 * the place it sticks at to show the capsule or the open mega menu.
 */
function useHeaderScroll(header: React.RefObject<HTMLElement | null>, locked: boolean) {
  const [hidden, setHidden] = useState(false);
  const [floating, setFloating] = useState(false);
  const [ready, setReady] = useState(false);
  const state = useRef({ y: 0, hidden: false });
  const lockedRef = useRef(locked);

  useEffect(() => {
    lockedRef.current = locked;
  }, [locked]);

  // One listener for the header's life; React only hears about real changes.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      header.current?.style.setProperty("--sy", `${Math.min(Math.max(y, 0), HEADER_FLOAT_AT)}px`);
      setFloating(y > HEADER_FLOAT_AT);
      const next = lockedRef.current ? false : nextHeaderHidden(state.current, y, { headerH: 80, delta: HEADER_HIDE_DELTA });
      // Remember the position only when it moved enough to count, so slow scrolls still add up.
      if (Math.abs(y - state.current.y) > HEADER_HIDE_DELTA || next !== state.current.hidden) {
        if (next !== state.current.hidden) setHidden(next);
        state.current = { y, hidden: next };
      }
    };
    onScroll();
    const frame = requestAnimationFrame(() => setReady(true));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [header]);

  // An open menu always shows the header.
  return { hidden: hidden && !locked, floating, ready };
}

/** How long the pointer may be away from the open mega menu before it closes (ms). */
const CLOSE_DELAY = 320;

/** The logo link: the full logo at the top of the page, the NO mark alone in the capsule. */
function HomeLink({ logoWidth, onClick }: { logoWidth: number; onClick?: () => void }) {
  const t = useTranslations("header");
  return (
    <Link href="/" onClick={onClick} aria-label={t("home")} className="hdr-logo hdr-start leading-none">
      <Logo width={logoWidth} alt="" />
      <span className="hdr-mark">
        <NoGlyph />
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const t = useTranslations();
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOriginX, setMenuOriginX] = useState(0);
  const [primed, setPrimed] = useState(false);
  // The nav item under the pointer or keyboard focus, and how many times the pill has appeared.
  const [hovered, setHovered] = useState<number | null>(null);
  const [pillShows, setPillShows] = useState(0);
  const header = useRef<HTMLElement>(null);
  const { hidden, floating, ready } = useHeaderScroll(header, megaOpen || mobileOpen);
  const trigger = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const closeMega = useCallback(() => setMegaOpen(false), []);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  // The Espresso pill: on Services while the mega menu is open, else under the pointer or focus,
  // else on the current page's item.
  const current = currentNavItem(pathname);
  const pillAt = megaOpen ? 0 : (hovered ?? current);

  /** Puts the pill on item `i`; a pill that wasn't showing starts afresh there rather than sliding in. */
  const hover = (i: number) => {
    if (pillAt === null) setPillShows((n) => n + 1);
    setHovered(i);
  };
  const unhover = () => setHovered(null);
  /** Nav item `i`'s column, pill state and pointer and focus handlers. */
  const itemProps = (i: number) => ({
    style: { gridColumn: i + 1 },
    "data-on": pillAt === i || undefined,
    onMouseEnter: () => hover(i),
    onMouseLeave: unhover,
    onFocus: () => hover(i),
    onBlur: unhover,
  });

  /** Opens or closes the mega menu after a short pause, the way the prototype's hover does. */
  const later = (open: boolean, ms: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMegaOpen(open), ms);
  };

  // Esc closes the mega menu and gives focus back to its trigger. Without preventScroll the browser
  // scrolls to the trigger's place in the stuck header (60px above the screen), the page jumps to
  // the top and the menu reopens under the pointer.
  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMegaOpen(false);
      trigger.current?.focus({ preventScroll: true });
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [megaOpen]);

  // Scrolling the page closes the mega menu (it fits the screen, so nothing in it needs a scroll).
  useEffect(() => {
    if (!megaOpen) return;
    const from = window.scrollY;
    const onScroll = () => Math.abs(window.scrollY - from) > 24 && setMegaOpen(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [megaOpen]);

  useEffect(() => () => clearTimeout(timer.current), []);

  // The phone menu only exists below 1024px: widening the window past it closes the menu.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => e.matches && setMobileOpen(false);
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  /** Opens the phone menu as a circle that grows from the menu button. */
  const openMobile = (button: HTMLButtonElement) => {
    const r = button.getBoundingClientRect();
    setMenuOriginX(r.left + r.width / 2);
    setMobileOpen(true);
  };

  return (
    <>
      <header
        ref={header}
        className="site-header"
        data-open={megaOpen || undefined}
        // The open mega menu keeps the wide bar, so it looks as it always has.
        data-float={(floating && !megaOpen) || undefined}
        data-hidden={hidden || undefined}
        data-ready={ready || undefined}
        onMouseEnter={() => setPrimed(true)}
        // The backdrop is inside the header: while the menu is open, the pointer on it counts as
        // having left, and anywhere else in the header as being back. (Only while open, so it
        // never cancels the pause before the menu opens.)
        onMouseOver={(e) => {
          if (!megaOpen) return;
          if ((e.target as Element).closest(".mega-backdrop")) later(false, CLOSE_DELAY);
          else clearTimeout(timer.current);
        }}
        onFocus={() => setPrimed(true)}
        onMouseLeave={() => megaOpen && later(false, CLOSE_DELAY)}
        // Keyboard users leaving the header close the mega menu too.
        onBlur={(e) => {
          if (megaOpen && !e.currentTarget.contains(e.relatedTarget as Node | null)) setMegaOpen(false);
        }}
      >
        <span className="hdr-ground" aria-hidden="true" />
        {/* Phones and tablets */}
        <div className="hdr-bar hdr-phone">
          <HomeLink logoWidth={116} />
          <div className="hdr-end flex items-center gap-2">
            <LangSwitch />
            <button
              type="button"
              onClick={(e) => openMobile(e.currentTarget)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={t("mobileMenu.open")}
              className="flex size-11 items-center justify-center rounded-lg text-espresso"
            >
              <MenuIcon />
            </button>
          </div>
        </div>

        {/* Desktop */}
        <div className="hdr-bar hdr-desk">
          <HomeLink logoWidth={156} onClick={closeMega} />
          <nav aria-label={t("nav.label")} className="hdr-nav">
            <span key={pillShows} className="hdr-pill" data-on={pillAt !== null || undefined} style={{ "--at": pillAt ?? 0 } as React.CSSProperties} aria-hidden="true" />
            <button
              ref={trigger}
              type="button"
              aria-expanded={megaOpen}
              aria-controls="mega-menu"
              onClick={() => {
                clearTimeout(timer.current);
                setMegaOpen((open) => !open);
              }}
              {...itemProps(0)}
              onMouseEnter={() => {
                hover(0);
                later(true, 120);
              }}
              className="hdr-item"
            >
              {t("nav.services")}
              <ChevronIcon className={cn("transition-transform duration-500 ease-out", megaOpen && "rotate-180")} />
            </button>
            {/* The mega menu follows its button, so Tab goes from Services into the open menu. It is
                placed against the header (absolute), so leaving the header, or resting on the menu's
                backdrop, closes it. */}
            <MegaMenu id="mega-menu" primed={primed} onClose={closeMega} />
            {companyLinks.map((item, i) => (
              <Link key={item.href} href={item.href} aria-current={current === i + 1 ? "page" : undefined} onClick={closeMega} {...itemProps(i + 1)} className="hdr-item">
                {t(`nav.${item.key}`)}
              </Link>
            ))}
          </nav>
          <div className="hdr-end flex items-center gap-3">
            <LangLink />
            <Link href="/contact" onClick={closeMega} className={buttonClass("solid", "header", "btn-fill")}>
              {t("header.quote")}
            </Link>
          </div>
        </div>
      </header>
      <MobileMenu id="mobile-menu" open={mobileOpen} originX={menuOriginX} onClose={closeMobile} />
    </>
  );
}
