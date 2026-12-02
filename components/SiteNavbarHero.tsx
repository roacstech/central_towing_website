"use client";

import React, { useEffect, useState } from "react";
import { ChevronDown, Clock, Menu, PhoneCall, ShieldCheck, X } from "lucide-react";
import { CENTRAL_TOWING_INFO, HERO_COPY } from "@/data/centralTowingContent";

const LEFT_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#offer" },
  { label: "Services", href: "#services" },
];

const RIGHT_LINKS = [
  { label: "Reviews", href: "#reviews" },
  { label: "FAQs", href: "#faqs" },
  { label: "Contact", href: "#quote" },
];

export function SiteNavbarHero() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinkCls = (isRight?: boolean) =>
    `relative py-1 text-[12.5px] font-semibold uppercase tracking-[0.1em] text-slate-200 transition-colors duration-200 ${
      isRight
        ? "hover:text-[#60A5FA] after:bg-[#1D5FD6]"
        : "hover:text-[#F95E17] after:bg-[#F95E17]"
    } after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:transition-all after:duration-300 hover:after:w-full`;

  return (
    <header id="home" className="relative bg-[#1C272B] text-white">
      {/* Fixed Navigation Bar with Smooth Scroll Transition */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
          scrolled
            ? "border-b border-[#F95E17]/40 bg-[#141C20]/95 shadow-[0_8px_28px_rgba(0,0,0,0.45)] backdrop-blur-lg"
            : "border-b border-white/10 bg-[#1C272B]/80 backdrop-blur-md"
        }`}
      >
        <div
          className={`mx-auto flex max-w-6xl items-center justify-between px-4 transition-all duration-300 sm:px-6 ${
            scrolled ? "py-1.5" : "py-3"
          }`}
        >
          {/* Left Desktop Links */}
          <div className="hidden items-center gap-7 md:flex">
            {LEFT_LINKS.map((item) => (
              <a key={item.href} href={item.href} className={navLinkCls(false)}>
                {item.label}
              </a>
            ))}
          </div>

          {/* Centered Brand Logo (Uploaded Image 2) */}
          <a
            href="#home"
            className="flex items-center justify-center transition-transform duration-300 hover:scale-[1.03] focus:outline-none"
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
          </a>

          {/* Right Desktop Links */}
          <div className="hidden items-center gap-7 md:flex">
            {RIGHT_LINKS.map((item) => (
              <a key={item.href} href={item.href} className={navLinkCls(true)}>
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-white/15 text-white transition-colors duration-200 hover:border-[#F95E17] hover:text-[#F95E17] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Smooth Animated Mobile Drawer */}
        <div
          className={`overflow-hidden bg-[#141C20]/98 transition-all duration-300 ease-in-out md:hidden ${
            mobileOpen
              ? "max-h-80 border-t border-white/10 py-4 opacity-100"
              : "max-h-0 py-0 opacity-0"
          }`}
        >
          <div className="px-4">
            <div className="grid grid-cols-2 gap-3 text-center">
              {[...LEFT_LINKS, ...RIGHT_LINKS].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded border border-white/10 py-2 text-[12px] font-semibold uppercase tracking-wider text-slate-200 transition-colors hover:border-[#F95E17] hover:text-[#F95E17]"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <a
              href={CENTRAL_TOWING_INFO.phoneHref}
              className="mt-3 flex items-center justify-center gap-2 rounded bg-[#F95E17] py-2.5 text-[13px] font-extrabold text-white transition-colors hover:bg-[#DF4C09]"
            >
              <PhoneCall className="h-4 w-4" />
              Call 24/7 Dispatch: {CENTRAL_TOWING_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </nav>

      {/* Atmospheric Dark Hero Banner (top-padded for fixed navbar height) */}
      <div className="relative flex min-h-[510px] sm:min-h-[580px] items-center justify-center overflow-hidden pt-[72px] sm:pt-[80px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero-towing.jpg"
          alt="Central Towing operator assisting on St. Cloud highway"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#141C20]/85 via-[#1C272B]/75 to-[#141C20]/90"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#60A5FA]/45 bg-[#1D5FD6]/25 px-3.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#93C5FD]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#F95E17]" />
            {HERO_COPY.eyebrow}
          </div>

          <h1 className="font-heading text-[28px] sm:text-[42px] md:text-[48px] leading-[1.15] tracking-wide uppercase text-white">
            <span className="block font-light">{HERO_COPY.titleTop}</span>
            <span className="mt-1 block font-extrabold text-[#F95E17]">
              {HERO_COPY.titleAccent}
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-[14px] sm:text-[15px] leading-relaxed text-slate-200">
            {HERO_COPY.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={CENTRAL_TOWING_INFO.phoneHref}
              className="inline-flex items-center gap-2 bg-[#F95E17] px-6 py-3 text-[12.5px] font-extrabold uppercase tracking-[0.1em] text-white shadow-lg transition-colors hover:bg-[#DF4C09]"
            >
              <PhoneCall className="h-4 w-4" />
              Call {CENTRAL_TOWING_INFO.phoneDisplay}
            </a>
            <a
              href="#quote"
              className="inline-flex items-center gap-2 bg-[#1D5FD6] px-6 py-3 text-[12.5px] font-bold uppercase tracking-[0.1em] text-white shadow-lg transition-colors hover:bg-[#1749A8]"
            >
              Request Upfront Quote
            </a>
          </div>

          <a
            href="#offer"
            aria-label="Scroll to What We Offer"
            className="mt-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white/80 transition-colors hover:border-[#F95E17] hover:text-[#F95E17]"
          >
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </div>

      {/* 3-Segment Angled Orange (#F95E17) / Charcoal (#1C272B) / Blue (#1D5FD6) Dispatch Strip */}
      <div className="relative bg-gradient-to-r from-[#F95E17] via-[#1C272B] to-[#1D5FD6] text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center md:grid-cols-3">
          {/* Left #F95E17 Orange Highlight */}
          <div className="flex items-center justify-center gap-3 bg-[#F95E17] px-4 py-4 md:justify-start">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-white/40 bg-white/15">
              <Clock className="h-4.5 w-4.5 text-white" />
            </div>
            <div>
              <div className="font-heading text-[12.5px] font-extrabold uppercase tracking-wider text-white">
                24/7 Emergency Dispatch
              </div>
              <div className="text-[11px] font-semibold text-white/90">
                St. Cloud, Sartell, Sauk Rapids &amp; Waite Park
              </div>
            </div>
          </div>

          {/* Center Angled #1C272B Charcoal Trapezoid Phone Number */}
          <div className="relative flex justify-center bg-[#1C272B] md:bg-transparent">
            <a
              href={CENTRAL_TOWING_INFO.phoneHref}
              className="clip-trapezoid flex w-full max-w-[380px] flex-col items-center justify-center bg-[#1C272B] px-10 py-4 text-center text-white transition-colors hover:bg-[#141C20]"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F95E17]">
                Immediate 24/7 Dispatch Line
              </span>
              <span className="font-heading text-[22px] sm:text-[26px] font-extrabold tracking-wide text-white">
                {CENTRAL_TOWING_INFO.phoneDisplay}
              </span>
            </a>
          </div>

          {/* Right Brand Blue Highlight */}
          <div className="flex items-center justify-center gap-3 bg-[#1D5FD6] px-4 py-4 md:justify-end">
            <div className="text-center md:text-right">
              <div className="font-heading text-[12.5px] font-extrabold uppercase tracking-wider text-white">
                Transparent Upfront Quotes
              </div>
              <div className="text-[11px] font-semibold text-white/90">
                Open 24 Hours • Nights, Weekends &amp; Holidays
              </div>
            </div>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-white/40 bg-white/15">
              <PhoneCall className="h-4.5 w-4.5 text-white" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
