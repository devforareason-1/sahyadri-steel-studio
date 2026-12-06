"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { navigation } from "@/data/navigation";
import { services } from "@/data/services";
import { site, whatsappLink, whatsappUrl } from "@/data/site";
import { buildFinishWhatsappMessage } from "@/lib/finish";
import { useFinish } from "./FinishContext";
import Wordmark from "./Wordmark";

// The navigation entry that opens the list of the four solution pages.
const SOLUTIONS_ITEM = "Spaces";

export default function Header() {
  const pathname = usePathname();
  const { pick, hasCustomized } = useFinish();
  const [menuOpen, setMenuOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const solutionsRef = useRef<HTMLLIElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  // Clear over a dark full-screen hero (the home page's film) until the page
  // scrolls past it. Re-checked after each navigation, once the new page is in.
  const watchHero = useCallback(
    (onChange: () => void) => {
      const frame = requestAnimationFrame(onChange);
      window.addEventListener("scroll", onChange, { passive: true });
      window.addEventListener("resize", onChange);
      return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("scroll", onChange);
        window.removeEventListener("resize", onChange);
      };
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps -- resubscribe per page
    [pathname]
  );
  const overHero = useSyncExternalStore(
    watchHero,
    () => {
      const hero = document.querySelector('[data-hero][data-tone="dark"]');
      const header = headerRef.current?.offsetHeight ?? 76;
      return !!hero && hero.getBoundingClientRect().bottom > header;
    },
    () => pathname === "/"
  );

  useEffect(() => {
    if (!solutionsOpen) return;
    const onPointer = (e: PointerEvent) => {
      if (!solutionsRef.current?.contains(e.target as Node)) setSolutionsOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSolutionsOpen(false);
        solutionsRef.current?.querySelector("button")?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [solutionsOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    // The menu is lg:hidden, so close it if the window grows past that,
    // or the page would stay inert behind a menu nobody can see.
    const wide = window.matchMedia("(min-width: 64rem)");
    const onWide = () => wide.matches && setMenuOpen(false);

    // Keep keyboard and screen-reader focus inside the open menu: everything
    // beside the header (page, footer, WhatsApp button) goes inert.
    const header = headerRef.current;
    const behind = Array.from(header?.parentElement?.children ?? []).filter(
      (el): el is HTMLElement =>
        el !== header &&
        el instanceof HTMLElement &&
        !["SCRIPT", "NOSCRIPT", "STYLE", "LINK", "TEMPLATE"].includes(el.tagName)
    );
    behind.forEach((el) => (el.inert = true));
    header?.querySelector<HTMLElement>("#mobile-menu a")?.focus();

    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      behind.forEach((el) => (el.inert = false));
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [menuOpen]);

  const visitHref = pathname === "/" ? "/#contact" : "/contact";
  const isCurrent = (href: string) =>
    (!href.includes("#") && href === pathname) ||
    (href.startsWith("/#") && href.replace("/#", "/") === pathname);

  return (
    <header
      ref={headerRef}
      data-solid=""
      data-over-hero={overHero && !menuOpen ? "" : undefined}
      className={`site-header fixed inset-x-0 top-0 z-50 border-b border-line text-graphite ${
        menuOpen ? "bg-ivory" : "bg-ivory/95 backdrop-blur-md"
      }`}
    >
      <div className="shell flex h-[var(--header-height)] items-center justify-between gap-2 sm:gap-6">
        <Link
          href="/"
          aria-label="Sahyadri Steel Studio, home"
          className="relative z-10 shrink-0 py-1"
          onClick={() => setMenuOpen(false)}
        >
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-5 text-[14px] font-medium xl:gap-7">
            {navigation.map((item) =>
              item.label === SOLUTIONS_ITEM ? (
                <li key={item.label} ref={solutionsRef} className="relative">
                  <button
                    type="button"
                    aria-expanded={solutionsOpen}
                    aria-controls="solutions-menu"
                    onClick={() => setSolutionsOpen((open) => !open)}
                    className="nav-link inline-flex items-center gap-1 whitespace-nowrap text-graphite transition-colors hover:text-champagne-ink"
                  >
                    Spaces
                    <ChevronDown size={14} strokeWidth={1.6} aria-hidden="true" />
                  </button>
                  <ul
                    id="solutions-menu"
                    hidden={!solutionsOpen}
                    className="absolute left-1/2 top-full mt-3 w-64 -translate-x-1/2 border border-line-strong bg-ivory p-2 text-graphite"
                  >
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          onClick={() => setSolutionsOpen(false)}
                          className="block px-3 py-3 text-graphite hover:bg-steel-tint"
                        >
                          {s.title}
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link
                        href={item.href}
                        onClick={() => setSolutionsOpen(false)}
                        className="block border-t border-line px-3 py-3 text-graphite hover:bg-steel-tint"
                      >
                        All spaces
                      </Link>
                    </li>
                  </ul>
                </li>
              ) : (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent(item.href) ? "page" : undefined}
                    className="nav-link whitespace-nowrap text-graphite transition-colors hover:text-champagne-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              )
            )}
          </ul>
        </nav>

        <div className="relative z-10 flex items-center gap-2 sm:gap-3">
          <Link
            href={visitHref}
            onClick={() => setMenuOpen(false)}
            className="btn btn-primary btn-sm whitespace-nowrap px-4 sm:px-6"
          >
            Visit
          </Link>

          <button
            ref={menuButton}
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="menu-toggle flex h-11 w-11 items-center justify-center border border-line-strong text-graphite transition-colors hover:border-graphite lg:hidden"
          >
            {menuOpen ? <X size={19} strokeWidth={1.5} /> : <Menu size={19} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="fixed inset-x-0 bottom-0 top-[var(--header-height)] overflow-y-auto bg-ivory lg:hidden"
      >
        <nav aria-label="Mobile" className="shell flex min-h-full flex-col pb-10 pt-6">
          <ul>
            {navigation.map((item, i) => (
              <li
                key={item.label}
                className="fade-up border-b border-line"
                style={{ animationDelay: `${60 + i * 45}ms` }}
              >
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  className="flex items-center justify-between py-4 font-serif text-[1.9rem] leading-tight tracking-[-0.01em]"
                >
                  {item.label}
                  <ArrowUpRight size={18} strokeWidth={1.4} className="text-champagne-ink" />
                </Link>
                {item.label === SOLUTIONS_ITEM && (
                  <ul className="-mt-1 mb-4 grid gap-0.5 pl-1">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          onClick={() => setMenuOpen(false)}
                          className="flex min-h-11 items-center text-[1.05rem] text-muted"
                        >
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <Link
              href={visitHref}
              onClick={() => setMenuOpen(false)}
              className="btn btn-primary"
            >
              Book a studio visit
              <ArrowRight size={16} />
            </Link>
            <a
              href={
                hasCustomized
                  ? whatsappLink(buildFinishWhatsappMessage(pick))
                  : whatsappUrl
              }
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              WhatsApp {site.whatsappDisplay}
            </a>
          </div>

          <p className="caption mt-auto pt-10">
            Shivamogga · Udupi · Karnataka
          </p>
        </nav>
      </div>
    </header>
  );
}
