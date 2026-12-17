"use client";

/**
 * The site header. From 1024px: logo, nav with the Services mega menu, the EN | ع switch and the
 * quote button. Below 1024px: logo, the switch and the menu button for the phone menu. It sticks
 * to the top, hides while scrolling down and comes back on the way up, but never while a menu is open.
 */
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { buttonClass } from "@/components/ui/button-link";
import { ChevronIcon, MenuIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/logo";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { nextHeaderHidden } from "@/lib/header-hide";
import { LangSwitch } from "./lang-switch";
import { MegaMenu } from "./mega-menu";
import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";

/** Hides the header on the way down and shows it on the way up, unless `locked`. */
function useAutoHide(locked: boolean) {
  const [hidden, setHidden] = useState(false);
  const state = useRef({ y: 0, hidden: false });

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const next = locked ? false : nextHeaderHidden(state.current, y, { headerH: 80, delta: 8 });
      // Remember the position only when it moved enough to count, so slow scrolls still add up.
      if (Math.abs(y - state.current.y) > 8 || next !== state.current.hidden) state.current = { y, hidden: next };
      setHidden(next);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [locked]);

  return hidden;
}

export function SiteHeader() {
  const t = useTranslations();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOriginX, setMenuOriginX] = useState(0);
  const hidden = useAutoHide(megaOpen || mobileOpen);
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const closeMega = useCallback(() => setMegaOpen(false), []);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  /** Opens or closes the mega menu after a short pause, the way the prototype's hover does. */
  const later = (open: boolean, ms: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMegaOpen(open), ms);
  };

  // Esc closes the mega menu and gives focus back to its trigger.
  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMegaOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [megaOpen]);

  useEffect(() => () => clearTimeout(timer.current), []);

  /** Opens the phone menu as a circle that grows from the menu button. */
  const openMobile = (button: HTMLButtonElement) => {
    const r = button.getBoundingClientRect();
    setMenuOriginX(r.left + r.width / 2);
    setMobileOpen(true);
  };

  const nav = [
    { href: "/work", label: t("nav.work") },
    { href: "/about", label: t("nav.about") },
    { href: "/contact", label: t("nav.contact") },
  ];

  return (
    <>
      <header
        ref={header}
        data-open={megaOpen || undefined}
        onMouseEnter={() => clearTimeout(timer.current)}
        onMouseLeave={() => megaOpen && later(false, 320)}
        // Keyboard users leaving the header close the mega menu too.
        onBlur={(e) => {
          if (megaOpen && !header.current?.contains(e.relatedTarget as Node | null)) setMegaOpen(false);
        }}
        className={cn(
          "sticky top-0 z-50 border-b border-espresso/10 bg-ivory transition-transform duration-500 ease-out motion-reduce:transition-none",
          hidden && "-translate-y-full",
        )}
      >
        {/* Phones and tablets */}
        <div className="flex h-[68px] items-center justify-between gap-3 px-5 lg:hidden">
          <Link href="/" aria-label={t("header.home")} className="leading-none">
            <Logo width={116} alt="NO TIME Creative House" priority />
          </Link>
          <div className="flex items-center gap-2">
            <LangSwitch size="mobile" />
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
        <div className="container-site hidden h-20 items-center justify-between gap-6 py-[18px] lg:flex">
          <Link href="/" aria-label={t("header.home")} className="block leading-none">
            <Logo width={150} alt="NO TIME Creative House" priority />
          </Link>
          <nav aria-label={t("nav.label")} className="flex items-center gap-8 text-[15px]">
            <button
              ref={trigger}
              type="button"
              aria-expanded={megaOpen}
              aria-controls="mega-menu"
              onClick={() => {
                clearTimeout(timer.current);
                setMegaOpen((open) => !open);
              }}
              onMouseEnter={() => later(true, 120)}
              className={cn("flex min-h-11 cursor-pointer items-center gap-1.5", megaOpen && "font-semibold")}
            >
              {t("nav.services")}
              <ChevronIcon className={cn("transition-transform duration-500 ease-out", megaOpen && "rotate-180")} />
            </button>
            {nav.map((item) => (
              <NavLink key={item.href} href={item.href} onClick={closeMega} className="aria-[current=page]:font-semibold">
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <LangSwitch size="desktop" />
            <Link href="/contact" onClick={closeMega} className={buttonClass("solid", "header")}>
              {t("header.quote")}
            </Link>
          </div>
        </div>

        {/* The mega menu lives in the header so leaving the header closes it. Desktop only. */}
        <div className="hidden lg:block">
          <div className="mega-backdrop" aria-hidden="true" onClick={closeMega} />
          <MegaMenu id="mega-menu" onNavigate={closeMega} />
        </div>
      </header>
      <MobileMenu id="mobile-menu" open={mobileOpen} originX={menuOriginX} onClose={closeMobile} />
    </>
  );
}
