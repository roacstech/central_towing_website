"use client";

/**
 * Central Towing navbar, "hanging plate" direction.
 *
 * Idea: the logo sits on a white plate that hangs below a dark bar, like a
 * road sign on a gantry. That gives the brand real size without making the
 * bar itself tall, and the plate's slanted edge echoes a tow-truck ramp.
 *
 *  - Ink bar + white logo plate + safety orange (one accent, used sparingly)
 *  - Links centred; an orange marker glides to the hovered / active link
 *  - Scroll progress is a thin orange line on the bar's bottom edge
 *  - Services opens a light panel: pick what happened, get the right service,
 *    or call dispatch from the dark card on the right
 *
 * Sizes
 *  - Desktop bar: 80px (68px once scrolled). Logo plate: 112px (92px scrolled).
 *  - Mobile bar: 64px. Logo plate: 84px (76px scrolled).
 *  The plate overhangs the bar on purpose. Give your first section
 *  `pt-20` (desktop) / `pt-16` (mobile) plus whatever breathing room you like.
 */

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight, BatteryCharging, Bike, Car, ChevronDown, Globe, KeyRound,
  LifeBuoy, MapPin, Menu, PhoneCall, Truck, X,
} from "lucide-react";
import { CENTRAL_TOWING_INFO, SERVICES_LIST } from "@/data/centralTowingContent";
import { ES_COPY } from "@/data/translationsEs";
import { useLanguage } from "@/components/LanguageProvider";

/* -------------------------------------------------------------------------- */
/*  Config                                                                    */
/* -------------------------------------------------------------------------- */

/** "Text my location" was switched off in the previous version. Flip to true to bring it back. */
const SHARE_LOCATION_ENABLED = false;

const NAV_LINKS = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "about", label: "About", href: "/about" },
  { id: "services", label: "Services", href: "/#services" },
  { id: "reviews", label: "Reviews", href: "/#reviews" },
  { id: "faqs", label: "FAQs", href: "/#faqs" },
  { id: "contact", label: "Contact", href: "/contact" },
];

const SECTION_IDS = ["services", "reviews", "faqs"] as const;

const SITUATIONS = [
  { label: "My car needs a tow", match: /light/i },
  { label: "Flat tire or dead battery", match: /jump|tire/i },
  { label: "Locked out or out of fuel", match: /lockout|fuel/i },
  { label: "Accident or stuck", match: /accident|winch/i },
  { label: "Larger vehicle", match: /medium/i },
  { label: "Motorcycle", match: /motorcycle/i },
];

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A1F]";

function iconFor(title: string) {
  if (/motorcycle/i.test(title)) return Bike;
  if (/lockout|fuel/i.test(title)) return KeyRound;
  if (/jump|tire/i.test(title)) return BatteryCharging;
  if (/accident|winch/i.test(title)) return LifeBuoy;
  if (/medium|heavy/i.test(title)) return Truck;
  return Car;
}

const resolveService = (match: RegExp) =>
  SERVICES_LIST.find((s) => match.test(s.title)) ?? SERVICES_LIST[0];

const RESOLVED_SITUATIONS = SITUATIONS.map((item) => {
  const service = resolveService(item.match);
  return { ...item, service, Icon: iconFor(service.title) };
});

/* -------------------------------------------------------------------------- */
/*  Active link                                                               */
/* -------------------------------------------------------------------------- */

function useActiveId(pathname: string) {
  const [section, setSection] = useState("home");

  useEffect(() => {
    if (pathname !== "/") return;
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!els.length) return;

    const inBand = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) inBand.add(e.target.id);
          else inBand.delete(e.target.id);
        }
        setSection([...SECTION_IDS].reverse().find((id) => inBand.has(id)) ?? "home");
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  if (pathname === "/") return section;
  return pathname.split("/")[1] ?? "";
}

/* -------------------------------------------------------------------------- */
/*  Share location (optional, see SHARE_LOCATION_ENABLED)                     */
/* -------------------------------------------------------------------------- */

type LocationStatus = "idle" | "locating" | "denied" | "failed";

/**
 * Gets the driver's position, then opens a prefilled text to dispatch.
 * `tone`: "panel" is a bordered button for dark surfaces, "ghost" is an inline link.
 * The caller supplies width / radius / padding through `className`.
 */
function ShareLocation({
  need,
  tone = "panel",
  className = "w-full rounded-lg py-3",
}: {
  need?: string;
  tone?: "panel" | "ghost";
  className?: string;
}) {
  const [status, setStatus] = useState<LocationStatus>("idle");
  const [mapUrl, setMapUrl] = useState("");

  if (!SHARE_LOCATION_ENABLED) return null;

  const idle =
    tone === "panel"
      ? "border border-white/25 bg-white/5 text-white hover:bg-white/10"
      : "text-white/75 hover:text-white";
  const ready =
    tone === "panel" ? "bg-white text-[#0E1116] hover:bg-orange-50" : "text-[#FF8A5B] underline underline-offset-4";
  const base = `flex items-center justify-center gap-2 px-3 text-sm font-semibold transition-colors ${FOCUS} ${className}`;

  const locate = () => {
    if (!("geolocation" in navigator)) return setStatus("failed");
    setStatus("locating");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setMapUrl(`https://maps.google.com/?q=${coords.latitude},${coords.longitude}`);
        setStatus("idle");
      },
      (err) => setStatus(err.code === err.PERMISSION_DENIED ? "denied" : "failed"),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 15000 }
    );
  };

  if (mapUrl) {
    const body = `I need help${need ? ` (${need})` : ""}. My location: ${mapUrl}`;
    const number = CENTRAL_TOWING_INFO.phoneHref.replace("tel:", "");
    return (
      <a href={`sms:${number}?&body=${encodeURIComponent(body)}`} className={`${base} ${ready}`}>
        <MapPin className="h-4 w-4 shrink-0" />
        Text my location to dispatch
      </a>
    );
  }

  const label =
    status === "locating"
      ? "Finding you…"
      : status === "denied"
      ? "Location blocked. Allow it in settings"
      : status === "failed"
      ? "Location unavailable. Try again"
      : "Find my location";

  return (
    <button type="button" onClick={locate} disabled={status === "locating"} className={`${base} ${idle}`}>
      <MapPin className={`h-4 w-4 shrink-0 ${status === "locating" ? "animate-bounce" : ""}`} />
      <span aria-live="polite">{label}</span>
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*  Desktop services panel                                                    */
/* -------------------------------------------------------------------------- */

function ServicesPanel({ open, onNavigate }: { open: boolean; onNavigate: () => void }) {
  const [picked, setPicked] = useState(0);
  const need = RESOLVED_SITUATIONS[picked].label;

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-6 pb-10 pt-14">
      <div className="col-span-8">
        <p className="text-2xl font-semibold tracking-tight text-[#0E1116]">What happened?</p>
        <p className="mt-1 text-sm text-slate-500">Pick what fits and we&rsquo;ll take you to the right service.</p>

        <ul className="mt-6 grid grid-cols-2 gap-3">
          {RESOLVED_SITUATIONS.map((item, i) => (
            <li
              key={item.label}
              style={{ transitionDelay: open ? `${i * 40}ms` : "0ms" }}
              className={`transition-all duration-500 ${EASE} ${open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
            >
              <Link
                href={`/services/${item.service.slug}`}
                onMouseEnter={() => setPicked(i)}
                onFocus={() => setPicked(i)}
                onClick={onNavigate}
                className={`group flex items-center gap-4 rounded-xl border border-black/[0.07] bg-white p-4 transition-all duration-300 hover:border-[#E8500C]/60 hover:shadow-[0_12px_28px_-14px_rgba(14,17,22,0.35)] ${FOCUS}`}
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-[#0E1116] text-white transition-colors duration-300 group-hover:bg-[#E8500C]">
                  <item.Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] font-semibold text-[#0E1116]">{item.label}</span>
                  <span className="block truncate text-sm text-slate-500">{item.service.title}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#E8500C]" />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <aside className="col-span-4 flex flex-col rounded-2xl bg-[#0E1116] p-7 text-white">
        <span className="flex items-center gap-2 text-xs font-medium text-white/70">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Dispatch is live, 24 hours a day
        </span>
        <p className="mt-4 text-2xl font-semibold tracking-tight">Stuck right now?</p>
        <p className="mt-1 text-sm leading-relaxed text-white/60">
          Call and tell us what happened. We&rsquo;ll send the right truck.
        </p>

        <div className="mt-auto grid gap-3 pt-8">
          <a
            href={CENTRAL_TOWING_INFO.phoneHref}
            className={`flex items-center justify-center gap-2 rounded-lg bg-[#E8500C] py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#FF5A1F] ${FOCUS}`}
          >
            <PhoneCall className="h-4 w-4" />
            Call {CENTRAL_TOWING_INFO.phoneDisplay}
          </a>
          <ShareLocation need={need} />
          <Link
            href="/#services"
            onClick={onNavigate}
            className={`mx-auto inline-flex items-center gap-1.5 rounded text-sm font-medium text-white/60 transition-colors hover:text-white ${FOCUS}`}
          >
            View all services
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </aside>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Mobile dock                                                               */
/* -------------------------------------------------------------------------- */

function EmergencyDock({ visible }: { visible: boolean }) {
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 bg-[#0E1116] pb-[env(safe-area-inset-bottom)] shadow-[0_-12px_30px_-10px_rgba(0,0,0,0.45)] transition-transform duration-500 motion-reduce:transition-none lg:hidden ${EASE} ${
        visible ? "visible translate-y-0" : "invisible translate-y-full"
      }`}
    >
      <div className={`grid ${SHARE_LOCATION_ENABLED ? "grid-cols-2" : "grid-cols-1"}`}>
        <a
          href={CENTRAL_TOWING_INFO.phoneHref}
          className={`flex h-14 items-center justify-center gap-2 bg-[#E8500C] text-sm font-bold text-white active:bg-[#FF5A1F] ${FOCUS}`}
        >
          <PhoneCall className="h-4 w-4" />
          Call dispatch now
        </a>
        <ShareLocation tone="ghost" className="h-14 w-full rounded-none" />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Navbar                                                                    */
/* -------------------------------------------------------------------------- */

export function SiteNavbar({ mobileDock = true }: { mobileDock?: boolean }) {
  const { lang, setLang } = useLanguage();
  const pathname = usePathname();
  const activeId = useActiveId(pathname);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dockVisible, setDockVisible] = useState(false);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [marker, setMarker] = useState({ left: 0, width: 0 });

  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<Record<string, HTMLLIElement | null>>({});
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const targetId = hoverId ?? (servicesOpen ? "services" : activeId);

  const closeAll = useCallback(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, []);

  /* Marker glides to the hovered / active link */
  useEffect(() => {
    const measure = () => {
      const el = itemRefs.current[targetId];
      setMarker(el ? { left: el.offsetLeft + 16, width: Math.max(0, el.offsetWidth - 32) } : { left: 0, width: 0 });
    };
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [targetId, scrolled]);

  /* One rAF-throttled scroll handler */
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      setDockVisible(y > 480);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      navRef.current?.style.setProperty("--p", String(max > 0 ? Math.min(1, y / max) : 0));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  useEffect(() => {
    closeAll();
  }, [pathname, closeAll]);

  useEffect(() => {
    if (!servicesOpen && !mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (mobileOpen) toggleRef.current?.focus();
      closeAll();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) closeAll();
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [servicesOpen, mobileOpen, closeAll]);

  useEffect(() => {
    if (!langOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLangOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!langRef.current?.contains(e.target as Node)) setLangOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [langOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const keepOpen = () => clearTimeout(closeTimer.current);
  const scheduleClose = () => {
    keepOpen();
    closeTimer.current = setTimeout(() => setServicesOpen(false), 160);
  };

  return (
    <>
      {/* Dims the page behind the desktop services panel */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-40 hidden bg-[#0E1116]/45 backdrop-blur-[2px] transition-opacity duration-300 motion-reduce:transition-none lg:block ${
          servicesOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      <nav
        ref={navRef}
        aria-label="Main"
        className="fixed inset-x-0 top-0 z-50 motion-reduce:[&_*]:!transition-none motion-reduce:[&_*]:!animate-none"
      >
        {/* Mobile / tablet sheet (sits behind the bar, so the logo plate stays on top) */}
        <div
          id="mobile-menu"
          className={`fixed inset-0 z-0 flex flex-col overflow-y-auto overscroll-contain bg-[#0E1116] pt-[104px] text-white transition-[clip-path,opacity] duration-500 lg:hidden ${EASE} ${
            mobileOpen ? "visible opacity-100 [clip-path:inset(0)]" : "invisible opacity-0 [clip-path:inset(0_0_100%_0)]"
          }`}
        >
          <ul className="px-6">
            {NAV_LINKS.map((item, i) => {
              const active = activeId === item.id;
              return (
                <li key={item.id} className="border-b border-white/10">
                  <Link
                    href={item.href}
                    onClick={closeAll}
                    aria-current={active ? "page" : undefined}
                    style={{ transitionDelay: mobileOpen ? `${120 + i * 40}ms` : "0ms" }}
                    className={`flex items-center justify-between py-4 text-[28px] font-semibold tracking-tight transition-all duration-500 ${EASE} ${FOCUS} ${
                      active ? "text-white" : "text-white/50"
                    } ${mobileOpen ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
                  >
                    {item.label}
                    {active && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#FF5A1F]" />}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="px-6 pb-6 pt-7">
            <p className="mb-2 text-sm font-semibold text-white/80">Services</p>
            <div className="grid grid-cols-2 gap-x-3">
              {SERVICES_LIST.map((service) => {
                const Icon = iconFor(service.title);
                return (
                  <Link
                    key={service.id}
                    href={`/services/${service.slug}`}
                    onClick={closeAll}
                    className={`flex items-center gap-2.5 rounded-lg py-2.5 text-sm text-white/65 active:text-white ${FOCUS}`}
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[#FF5A1F]" />
                    {service.title}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="sticky bottom-0 mt-auto grid gap-2 border-t border-white/10 bg-[#0E1116] p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <a
              href={CENTRAL_TOWING_INFO.phoneHref}
              className={`flex items-center justify-center gap-2 rounded-lg bg-[#E8500C] py-3.5 text-sm font-bold text-white active:bg-[#FF5A1F] ${FOCUS}`}
            >
              <PhoneCall className="h-4 w-4" />
              Call 24/7 dispatch: {CENTRAL_TOWING_INFO.phoneDisplay}
            </a>
            <ShareLocation />
          </div>
        </div>

        <div
          onMouseEnter={keepOpen}
          onMouseLeave={() => {
            setHoverId(null);
            scheduleClose();
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setServicesOpen(false);
          }}
          className="relative z-10"
        >
          {/* Main bar */}
          <div
            className={`relative h-16 border-b border-white/[0.06] bg-[#0E1116]/95 backdrop-blur-xl transition-all duration-500 ${EASE} ${
              scrolled ? "shadow-[0_10px_30px_-12px_rgba(0,0,0,0.6)] lg:h-[68px]" : "lg:h-20"
            }`}
          >
            <div className="mx-auto flex h-full max-w-7xl items-center gap-6 px-4 sm:px-6">
              {/* Logo plate: hangs below the bar, slanted trailing edge */}
              <Link
                href="/#home"
                aria-label="Central Towing Service Home"
                className={`relative z-20 shrink-0 self-start ${FOCUS}`}
              >
                <span className="block drop-shadow-[0_12px_16px_rgba(0,0,0,0.35)]">
                  <span
                    className={`relative flex items-center bg-white pl-5 pr-11 transition-all duration-500 ${EASE} [clip-path:polygon(0_0,100%_0,calc(100%_-_26px)_100%,0_100%)] ${
                      scrolled ? "h-[76px] lg:h-[92px]" : "h-[84px] lg:h-[112px]"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/central-towing-logo-dark.png"
                      alt="Central Towing Logo"
                      className={`mb-1 w-auto object-contain transition-all duration-500 ${EASE} ${
                        scrolled ? "h-11 lg:h-14" : "h-[52px] lg:h-[72px]"
                      }`}
                    />
                    <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-[#E8500C]" />
                  </span>
                </span>
              </Link>

              {/* Desktop links */}
              <ul
                onMouseLeave={() => setHoverId(null)}
                className="relative hidden flex-1 items-center justify-center self-stretch lg:flex"
              >
                <li
                  aria-hidden="true"
                  style={{ width: marker.width, transform: `translateX(${marker.left}px)`, opacity: marker.width ? 1 : 0 }}
                  className={`absolute bottom-[2px] left-0 h-[3px] rounded-full bg-[#FF5A1F] transition-all duration-500 ${EASE}`}
                />
                {NAV_LINKS.map((item) => {
                  const isServices = item.id === "services";
                  const lit = targetId === item.id;
                  return (
                    <li
                      key={item.id}
                      ref={(el) => {
                        itemRefs.current[item.id] = el;
                      }}
                      onPointerEnter={(e) => {
                        if (e.pointerType !== "mouse") return;
                        setHoverId(item.id);
                        keepOpen();
                        setServicesOpen(isServices);
                      }}
                      className="relative flex items-center"
                    >
                      <Link
                        href={item.href}
                        onClick={closeAll}
                        aria-current={activeId === item.id ? "page" : undefined}
                        className={`rounded-md py-2 text-sm font-medium tracking-[0.01em] transition-colors ${FOCUS} ${
                          isServices ? "pl-4 pr-1" : "px-4"
                        } ${lit ? "text-white" : "text-white/60"}`}
                      >
                        {lang === "es"
                          ? ES_COPY.nav[item.id as keyof typeof ES_COPY.nav] ?? item.label
                          : item.label}
                      </Link>
                      {isServices && (
                        <button
                          type="button"
                          onClick={(e) => {
                            const opening = !servicesOpen;
                            setServicesOpen(opening);
                            if (opening && e.detail === 0) {
                              setTimeout(() => menuRef.current?.querySelector<HTMLElement>("a")?.focus(), 80);
                            }
                          }}
                          aria-expanded={servicesOpen}
                          aria-controls="services-menu"
                          aria-label="Show services menu"
                          className={`mr-2 rounded p-1 text-white/45 hover:text-white ${FOCUS}`}
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-300 ${servicesOpen ? "rotate-180 text-[#FF5A1F]" : ""}`}
                          />
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="ml-auto flex items-center gap-2 lg:ml-0">
                {/* Language Switcher (Globe Dropdown) */}
                <div ref={langRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setLangOpen((o) => !o)}
                    aria-label="Select language"
                    aria-expanded={langOpen}
                    aria-haspopup="menu"
                    className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/10 hover:text-white ${FOCUS}`}
                  >
                    <Globe className="h-[18px] w-[18px]" />
                  </button>

                  {langOpen && (
                    <div
                      role="menu"
                      aria-label="Language options"
                      className="absolute right-0 top-full z-50 mt-2 w-28 overflow-hidden rounded-lg border border-slate-200 bg-white py-1 text-sm text-slate-700 shadow-lg"
                    >
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setLang("en");
                          setLangOpen(false);
                        }}
                        className={`flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left transition-colors hover:bg-slate-100 ${
                          lang === "en" ? "font-semibold text-slate-950" : "text-slate-600"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <svg className="h-3.5 w-5 shrink-0 rounded-[2px]" viewBox="0 0 20 14" aria-hidden="true">
                            <rect width="20" height="14" fill="#B22234" />
                            <path d="M0 2h20M0 4.67h20M0 7.33h20M0 10h20M0 12.67h20" stroke="#fff" strokeWidth="1.08" />
                            <rect width="8.5" height="7.5" fill="#3C3B6E" />
                          </svg>
                          <span>EN</span>
                        </span>
                        {lang === "en" && <span className="text-xs text-slate-500">✓</span>}
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setLang("es");
                          setLangOpen(false);
                        }}
                        className={`flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left transition-colors hover:bg-slate-100 ${
                          lang === "es" ? "font-semibold text-slate-950" : "text-slate-600"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <svg className="h-3.5 w-5 shrink-0 rounded-[2px]" viewBox="0 0 20 14" aria-hidden="true">
                            <rect width="20" height="14" fill="#AA151B" />
                            <rect y="3.5" width="20" height="7" fill="#F1BF00" />
                          </svg>
                          <span>ES</span>
                        </span>
                        {lang === "es" && <span className="text-xs text-slate-500">✓</span>}
                      </button>
                    </div>
                  )}
                </div>

                {/* Desktop dispatch call-to-action */}
                <a
                  href={CENTRAL_TOWING_INFO.phoneHref}
                  title={`Call 24/7 dispatch: ${CENTRAL_TOWING_INFO.phoneDisplay}`}
                  className={`group hidden items-center gap-3 rounded-lg bg-[#E8500C] py-2 pl-2 pr-5 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_10px_24px_-10px_rgba(232,80,12,0.8)] transition-colors duration-300 hover:bg-[#FF5A1F] lg:flex ${FOCUS}`}
                >
                  <span className="relative grid h-10 w-10 place-items-center rounded-md bg-black/20">
                    <PhoneCall className="h-[18px] w-[18px] transition-transform duration-300 group-hover:rotate-12" />
                    <span className="absolute -right-1 -top-1 flex h-2.5 w-2.5" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-70" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-[#E8500C]" />
                    </span>
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="text-[11px] font-medium text-white/80">24/7 dispatch</span>
                    <span className="text-[15px] font-bold tracking-tight">{CENTRAL_TOWING_INFO.phoneDisplay}</span>
                  </span>
                </a>

                {/* Mobile call + menu */}
                <a
                  href={CENTRAL_TOWING_INFO.phoneHref}
                  aria-label={`Call dispatch ${CENTRAL_TOWING_INFO.phoneDisplay}`}
                  className={`grid h-11 w-11 place-items-center rounded-lg bg-[#E8500C] text-white lg:hidden ${FOCUS}`}
                >
                  <PhoneCall className="h-[18px] w-[18px]" />
                </a>
                <button
                  ref={toggleRef}
                  type="button"
                  onClick={() => setMobileOpen((v) => !v)}
                  aria-expanded={mobileOpen}
                  aria-controls="mobile-menu"
                  aria-label="Toggle navigation menu"
                  className={`relative h-11 w-11 rounded-lg bg-white/10 text-white lg:hidden ${FOCUS}`}
                >
                  <Menu className={`absolute inset-0 m-auto h-5 w-5 transition-all duration-300 ${mobileOpen ? "rotate-90 opacity-0" : ""}`} />
                  <X className={`absolute inset-0 m-auto h-5 w-5 transition-all duration-300 ${mobileOpen ? "" : "-rotate-90 opacity-0"}`} />
                </button>
              </div>
            </div>

            {/* Scroll progress along the bottom edge */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-white/[0.06]">
              <span className="block h-full origin-left bg-[#FF5A1F] [transform:scaleX(var(--p,0))]" />
            </span>
          </div>

          {/* Desktop services panel: wipes down from the bar */}
          <div
            ref={menuRef}
            id="services-menu"
            className={`absolute inset-x-0 top-full hidden bg-[#F6F4F0] shadow-[0_40px_60px_-20px_rgba(0,0,0,0.45)] transition-[clip-path,opacity] duration-500 lg:block ${EASE} ${
              servicesOpen ? "visible opacity-100 [clip-path:inset(0)]" : "invisible opacity-0 [clip-path:inset(0_0_100%_0)]"
            }`}
          >
            <ServicesPanel open={servicesOpen} onNavigate={closeAll} />
          </div>
        </div>
      </nav>

      {mobileDock && <EmergencyDock visible={dockVisible && !mobileOpen} />}
    </>
  );
}