"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

import logo from "@/assets/images/tsas-logo-light.png";
import { services, serviceHref } from "@/content/services";
import { navLinks, site } from "@/content/site";

const isServicePath = (p: string | null) => !!p && services.some((s) => p === serviceHref(s.slug) || `${p}/` === serviceHref(s.slug));
const samePath = (p: string | null, href: string) => !!p && (p === href || `${p}/` === href);

/** Reads the pathname for active states. Wrapped in Suspense by the layout. */
export function RoutedHeader() {
  const pathname = usePathname();
  useScrollToTopOnNavigate(pathname);
  return <Header pathname={pathname} />;
}

// Next.js re-renders synchronously inside its own popstate handler, so back/forward can't be
// told apart from a link click by the time the pathname changes. Instead, remember when a
// same-site link (to another page, not an in-page #anchor) was clicked, and only reset
// scroll for those navigations. Back/forward keeps the browser's restored position.
let lastLinkClick = -Infinity;
if (typeof window !== "undefined") {
  document.addEventListener(
    "click",
    (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!(a instanceof HTMLAnchorElement) || a.target === "_blank" || a.origin !== location.origin) return;
      if (a.hash && a.pathname === location.pathname) return; // in-page anchor
      lastLinkClick = performance.now();
    },
    { capture: true },
  );
}

/**
 * Next's <Link> scrolls to the top of the new *page* segment, which sits below the sticky
 * header in the layout, so visitors land one header-height down. Reset to the very top on
 * every route change instead, except for back/forward (keep the browser's restored position)
 * and links to an in-page anchor.
 */
function useScrollToTopOnNavigate(pathname: string | null) {
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (performance.now() - lastLinkClick > 5000) return; // not from a link click (e.g. back/forward)
    lastLinkClick = -Infinity;
    if (window.location.hash) return; // e.g. /#services: let the browser scroll to the anchor
    // Run after Next's own scroll handling for the new segment.
    const id = requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: "instant" }));
    return () => cancelAnimationFrame(id);
  }, [pathname]);
}

export function Header({ pathname }: { pathname: string | null }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  // Close menus whenever the route changes. (Routes stay mounted under Activity.)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
    setServicesOpen(false);
  }

  const onServicePage = isServicePath(pathname);

  return (
    <header className="sticky top-0 z-50">
      {/* Blur lives on its own layer: backdrop-filter on <header> would trap the fixed mobile drawer inside it. */}
      <div
        className="absolute inset-0 -z-10 border-b border-white/[.08] bg-[rgba(12,12,12,.92)] backdrop-blur-[10px]"
        aria-hidden
      />
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-brand px-5 py-3 font-semibold text-[#111] focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3 px-6 py-3.5 sm:gap-5">
        <Link href="/" className="shrink-0 rounded-md" aria-label="Torbay Sweeps & Stoves — home">
          <Image
            src={logo}
            alt=""
            className="h-[38px] w-auto sm:h-[44px]"
            sizes="120px"
            loading="eager"
            fetchPriority="high"
          />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-base">
            {navLinks.map((l) =>
              "hasMenu" in l ? (
                <li key={l.label}>
                  <ServicesDropdown
                    open={servicesOpen}
                    setOpen={setServicesOpen}
                    active={onServicePage}
                    pathname={pathname}
                  />
                </li>
              ) : (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    aria-current={samePath(pathname, l.href) ? "page" : undefined}
                    className={
                      samePath(pathname, l.href)
                        ? "font-medium text-brand"
                        : "text-soft-dark-2 transition-colors hover:text-white"
                    }
                  >
                    {l.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <a
            href={site.phoneHref}
            className="grid size-10 place-items-center rounded-full border border-white/15 text-white sm:flex sm:size-auto sm:gap-2 sm:border-0 sm:text-base sm:font-medium sm:hover:text-brand"
            aria-label={`Call ${site.phone}`}
          >
            <Phone className="size-4 text-brand" strokeWidth={2} aria-hidden />
            <span className="hidden sm:inline">{site.phone}</span>
          </a>
          <Link
            href="/quote/"
            className="rounded-full bg-brand px-4 py-2.5 text-[15px] font-semibold whitespace-nowrap text-[#111] transition-colors hover:bg-brand-hover sm:px-[22px] sm:py-3 sm:text-base"
          >
            Free Quote
          </Link>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-white/15 text-white lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <MobileNav pathname={pathname} onServicePage={onServicePage} onClose={() => setMobileOpen(false)} />
      )}
    </header>
  );
}

function ServicesDropdown({
  open,
  setOpen,
  active,
  pathname,
}: {
  open: boolean;
  setOpen: (o: boolean) => void;
  active: boolean;
  pathname: string | null;
}) {
  const menuId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  /** When hover opened the menu; a click right after (or the synthetic mouse events of a tap) shouldn't close it again. */
  const hoverOpenedAt = useRef(0);
  /** Set while we move focus back to the button ourselves, so focus doesn't reopen the menu. */
  const restoringFocus = useRef(false);

  const items = () => Array.from(wrapRef.current?.querySelectorAll<HTMLAnchorElement>("[data-menu-item]") ?? []);

  const focusItem = useCallback((index: number) => {
    const list = items();
    if (!list.length) return;
    list[(index + list.length) % list.length]?.focus();
  }, []);

  // Close on outside click.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open, setOpen]);

  const onKeyDown = (e: KeyboardEvent) => {
    const list = items();
    const current = list.indexOf(document.activeElement as HTMLAnchorElement);
    switch (e.key) {
      case "Escape":
        if (open) {
          e.preventDefault();
          setOpen(false);
          restoringFocus.current = true;
          buttonRef.current?.focus();
          restoringFocus.current = false;
        }
        break;
      case "ArrowDown":
      case "ArrowUp": {
        e.preventDefault();
        const target = e.key === "ArrowDown" ? current + 1 : current < 0 ? -1 : current - 1;
        if (open) focusItem(target);
        else {
          setOpen(true);
          // Wait for the menu to render before moving focus into it.
          requestAnimationFrame(() => focusItem(target));
        }
        break;
      }
      case "Home":
        if (open && current >= 0) {
          e.preventDefault();
          focusItem(0);
        }
        break;
      case "End":
        if (open && current >= 0) {
          e.preventDefault();
          focusItem(-1);
        }
        break;
    }
  };

  return (
    <div
      ref={wrapRef}
      className="relative flex items-center"
      onMouseEnter={() => {
        if (!open) hoverOpenedAt.current = performance.now();
        setOpen(true);
      }}
      onMouseLeave={() => setOpen(false)}
      onKeyDown={onKeyDown}
      onBlur={(e) => {
        if (!wrapRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => {
          if (open && performance.now() - hoverOpenedAt.current < 500) return;
          setOpen(!open);
        }}
        onFocus={(e) => {
          if (!restoringFocus.current && e.currentTarget.matches(":focus-visible")) setOpen(true);
        }}
        className={`flex items-center gap-1.5 ${active ? "font-medium text-brand" : "text-soft-dark-2 transition-colors hover:text-white"}`}
      >
        Services
        <ChevronDown className={`size-3 transition-transform ${open ? "rotate-180" : ""}`} strokeWidth={2.5} aria-hidden />
      </button>
      <div id={menuId} hidden={!open} className="absolute top-full -left-5 z-[60] pt-4">
        <ul className="flex min-w-[290px] flex-col rounded-[14px] border border-[#2a2a2a] bg-[#141414] p-2 shadow-dropdown">
          {services.map((s) => {
            const current = samePath(pathname, serviceHref(s.slug));
            return (
              <li key={s.slug}>
                <Link
                  data-menu-item
                  href={serviceHref(s.slug)}
                  aria-current={current ? "page" : undefined}
                  className={`flex items-center justify-between gap-3 rounded-lg px-3.5 py-[11px] text-[15px] whitespace-nowrap transition-colors hover:bg-[#1f1f1f] hover:text-white focus-visible:bg-[#1f1f1f] ${current ? "text-white" : "text-soft-dark"}`}
                >
                  {s.navTitle}
                  <span className={`size-1.5 rounded-full ${current ? "bg-brand" : "bg-transparent"}`} aria-hidden />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function MobileNav({
  pathname,
  onServicePage,
  onClose,
}: {
  pathname: string | null;
  onServicePage: boolean;
  onClose: () => void;
}) {
  const [servicesOpen, setServicesOpen] = useState(onServicePage);
  const panelRef = useRef<HTMLDivElement>(null);

  // Lock page scroll, close on Escape and keep focus inside the drawer.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !panelRef.current) return;
      const f = Array.from(panelRef.current.querySelectorAll<HTMLElement>("a,button"));
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && onClose();
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [onClose]);

  const linkCls = (current: boolean) =>
    `block py-3 font-heading text-[22px] ${current ? "text-brand" : "text-white"}`;

  return (
    <div
      id="mobile-nav"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-x-0 top-[69px] bottom-0 overflow-y-auto border-t border-white/[.08] bg-black sm:top-[73px] lg:hidden"
    >
      <nav aria-label="Mobile" className="mx-auto flex max-w-[1240px] flex-col px-6 pt-4 pb-10">
        <ul className="flex flex-col divide-y divide-white/[.08]">
          {navLinks.map((l) =>
            "hasMenu" in l ? (
              <li key={l.label}>
                <button
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-controls="mobile-services"
                  onClick={() => setServicesOpen((o) => !o)}
                  className={`flex w-full items-center justify-between ${linkCls(onServicePage)}`}
                >
                  Services
                  <ChevronDown className={`size-5 transition-transform ${servicesOpen ? "rotate-180" : ""}`} aria-hidden />
                </button>
                <ul id="mobile-services" hidden={!servicesOpen} className="flex flex-col pb-3">
                  {services.map((s) => {
                    const current = samePath(pathname, serviceHref(s.slug));
                    return (
                      <li key={s.slug}>
                        <Link
                          href={serviceHref(s.slug)}
                          onClick={onClose}
                          aria-current={current ? "page" : undefined}
                          className={`flex items-center gap-3 py-2.5 pl-1 text-[17px] ${current ? "text-white" : "text-soft-dark"}`}
                        >
                          <span className={`size-1.5 rounded-full ${current ? "bg-brand" : "bg-[#3a3a3a]"}`} aria-hidden />
                          {s.navTitle}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </li>
            ) : (
              <li key={l.label}>
                <Link
                  href={l.href}
                  onClick={onClose}
                  aria-current={samePath(pathname, l.href) ? "page" : undefined}
                  className={linkCls(samePath(pathname, l.href))}
                >
                  {l.label}
                </Link>
              </li>
            ),
          )}
        </ul>
        <div className="mt-8 flex flex-col gap-3">
          <Link
            href="/quote/"
            onClick={onClose}
            className="rounded-full bg-brand px-6 py-4 text-center font-semibold text-[#111] hover:bg-brand-hover"
          >
            Get a free quote
          </Link>
          <a
            href={site.phoneHref}
            className="flex items-center justify-center gap-2 rounded-full border border-[#3a3a3a] px-6 py-4 font-medium text-white"
          >
            <Phone className="size-4 text-brand" aria-hidden />
            Call {site.phone}
          </a>
        </div>
      </nav>
    </div>
  );
}
