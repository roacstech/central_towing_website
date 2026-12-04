"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, PhoneCall, X } from "lucide-react";
import {
  CENTRAL_TOWING_INFO,
  SERVICES_LIST,
} from "@/data/centralTowingContent";

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Reviews", href: "/#reviews" },
  { label: "FAQs", href: "/#faqs" },
  { label: "Contact", href: "/contact" },
];

export function SiteNavbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [dispatchRipple, setDispatchRipple] = useState({
    x: 0,
    y: 0,
    size: 320,
    active: false,
  });

  const handleDispatchHover = (
    e: React.MouseEvent<HTMLAnchorElement>,
    active: boolean
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const maxDx = Math.max(x, rect.width - x);
    const maxDy = Math.max(y, rect.height - y);
    const size = Math.ceil(Math.hypot(maxDx, maxDy) * 2) + 8;

    setDispatchRipple({ x, y, size, active });
  };

  const leftServices = SERVICES_LIST.slice(0, 3);
  const rightServices = SERVICES_LIST.slice(3, 6);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinkCls =
    "relative py-1 text-[12.5px] font-normal uppercase tracking-[0.11em] text-slate-200 transition-colors duration-200 hover:text-white after:bg-white/80 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:transition-all after:duration-300 hover:after:w-full";

  return (
    <nav
      onMouseLeave={() => setServicesOpen(false)}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
        scrolled
          ? "border-b border-white/15 bg-[#141C20]/95 shadow-[0_8px_28px_rgba(0,0,0,0.45)] backdrop-blur-lg"
          : "border-b border-white/10 bg-[#1C272B]/85 backdrop-blur-md"
      }`}
    >
      <div
        className={`mx-auto flex w-full max-w-6xl items-center justify-between px-4 transition-all duration-300 sm:px-6 ${
          scrolled ? "py-1.5" : "py-3"
        }`}
      >
        {/* Left Corner Brand Logo */}
        <Link
          href="/#home"
          onMouseEnter={() => setServicesOpen(false)}
          className="flex shrink-0 items-center transition-transform duration-300 hover:scale-[1.03] focus:outline-none"
          aria-label="Central Towing Service Home"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/central-towing-logo-dark.png"
            alt="Central Towing Logo"
            className={`w-auto object-contain transition-all duration-300 ${
              scrolled ? "h-10 sm:h-11" : "h-12 sm:h-14"
            }`}
          />
        </Link>

        {/* Right Side Navigation Links + Rounded Call Dispatch Button */}
        <div className="hidden items-center justify-end gap-5 lg:gap-7 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = item.href === pathname;
            if (item.label === "Services") {
              return (
                <div
                  key={item.href}
                  onMouseEnter={() => setServicesOpen(true)}
                  onFocus={() => setServicesOpen(true)}
                  className="py-2"
                >
                  <Link
                    href={item.href}
                    onClick={() => setServicesOpen(false)}
                    aria-expanded={servicesOpen}
                    className={`${navLinkCls} inline-flex items-center gap-1 ${
                      servicesOpen ? "text-white after:w-full" : ""
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        servicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </Link>
                </div>
              );
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setServicesOpen(false)}
                className={`${navLinkCls} ${
                  isActive ? "text-white after:w-full" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <a
            href={CENTRAL_TOWING_INFO.phoneHref}
            onMouseEnter={(e) => {
              setServicesOpen(false);
              handleDispatchHover(e, true);
            }}
            onMouseLeave={(e) => handleDispatchHover(e, false)}
            title={`Call 24/7 Dispatch: ${CENTRAL_TOWING_INFO.phoneDisplay}`}
            className="group relative inline-flex shrink-0 items-center gap-2 overflow-hidden rounded-full border border-[#F95E17] bg-[#F95E17] px-5 py-2.5 font-heading text-[11.5px] font-semibold uppercase tracking-[0.08em] text-white shadow-md transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(249,94,23,0.38)] active:translate-y-0"
          >
            <span
              aria-hidden="true"
              style={{
                left: `${dispatchRipple.x}px`,
                top: `${dispatchRipple.y}px`,
                width: `${dispatchRipple.size}px`,
                height: `${dispatchRipple.size}px`,
                transform: `translate(-50%, -50%) scale(${
                  dispatchRipple.active ? 1 : 0
                })`,
              }}
              className="pointer-events-none absolute z-0 rounded-full bg-[#1C272B] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            />
            <PhoneCall className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:rotate-12 group-hover:scale-110" />
            <span className="relative z-10">Call Dispatch</span>
          </a>
        </div>

        {/* Mobile Quick Call + Menu Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href={CENTRAL_TOWING_INFO.phoneHref}
            aria-label="Call Dispatch"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#F95E17] bg-[#F95E17] px-3.5 py-2 text-[11px] font-extrabold uppercase tracking-wider text-white transition-all duration-300 hover:bg-[#1C272B] active:scale-95"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            Call
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white transition-colors duration-200 hover:border-white/50 hover:text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Full-Width Seamless Mega Dropdown Expanding from Bottom of Navbar */}
      <div
        className={`hidden w-full overflow-hidden transition-all duration-300 ease-out md:block ${
          servicesOpen
            ? "max-h-[420px] border-t border-white/10 opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
          <div className="grid grid-cols-2 gap-x-12 gap-y-2">
            {[leftServices, rightServices].map((col, colIdx) => (
              <div key={colIdx} className="space-y-1.5">
                {col.map((service) => (
                  <Link
                    key={service.id}
                    href={`/services/${service.slug}`}
                    onClick={() => setServicesOpen(false)}
                    className="group/item flex items-center justify-between rounded-lg px-4 py-3 transition-all duration-200 hover:bg-white/10"
                  >
                    <span className="text-[13.5px] font-normal tracking-wide text-slate-200 transition-colors group-hover/item:text-white">
                      {service.title}
                    </span>
                    <ArrowRight className="ml-4 h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover/item:translate-x-1 group-hover/item:text-white" />
                  </Link>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-end border-t border-white/10 pt-4">
            <Link
              href="/#services"
              onClick={() => setServicesOpen(false)}
              className="group/all inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2 text-[12px] font-normal uppercase tracking-[0.1em] text-slate-200 transition-all duration-200 hover:border-white hover:bg-white/10 hover:text-white"
            >
              <span>View All Services</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/all:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>

      {/* Smooth Animated Mobile Drawer */}
      <div
        className={`bg-[#141C20]/98 transition-all duration-300 ease-in-out md:hidden ${
          mobileOpen
            ? "max-h-[calc(100dvh-70px)] overflow-y-auto border-t border-white/10 py-4 opacity-100"
            : "max-h-0 overflow-hidden py-0 opacity-0"
        }`}
      >
        <div className="px-4 pb-2">
          <div className="grid grid-cols-2 gap-2.5 text-center">
            {NAV_LINKS.map((item) => {
              const isActive = item.href === pathname;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded border py-2.5 text-[12px] font-normal uppercase tracking-wider transition-colors ${
                    isActive
                      ? "border-[#F95E17] text-[#F95E17]"
                      : "border-white/10 text-slate-200 hover:border-[#F95E17] hover:text-[#F95E17]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="mt-3 rounded-lg border border-white/10 bg-[#1C272B]/70 p-2.5">
            <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F95E17]">
              Services
            </div>
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {SERVICES_LIST.map((service) => (
                <Link
                  key={service.id}
                  href={`/services/${service.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded bg-[#141C20] px-3 py-2 text-[12px] font-normal text-slate-200 transition-colors hover:text-[#F95E17]"
                >
                  <span>{service.title}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                </Link>
              ))}
            </div>
          </div>
          <a
            href={CENTRAL_TOWING_INFO.phoneHref}
            className="mt-3 flex items-center justify-center gap-2 rounded-full border border-[#F95E17] bg-[#F95E17] px-3 py-2.5 text-center text-[12px] font-extrabold text-white transition-colors hover:bg-[#1C272B] sm:text-[13px]"
          >
            <PhoneCall className="h-4 w-4 shrink-0" />
            <span>Call 24/7 Dispatch: {CENTRAL_TOWING_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
