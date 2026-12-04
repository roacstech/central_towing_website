"use client";

import React from "react";
import { ChevronDown, PhoneCall } from "lucide-react";
import {
  CENTRAL_TOWING_INFO,
  HERO_COPY,
} from "@/data/centralTowingContent";
import { SiteNavbar } from "@/components/SiteNavbar";

export function SiteNavbarHero() {
  return (
    <header id="home" className="relative bg-[#1C272B] text-white">
      <SiteNavbar />

      {/* Full-Screen Highway Video Hero Banner (top-padded for fixed navbar height) */}
      <div className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden pt-[72px] sm:pt-[80px]">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/hero-poster.jpg"
          aria-label="Central Towing flatbed loading video"
          className="absolute inset-0 h-full w-full object-cover object-center"
        >
          <source src="/videos/hero-towing-clean.mp4" type="video/mp4" />
        </video>
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#141C20]/50 via-[#141C20]/25 to-[#141C20]/55"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 py-12 text-center drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] sm:px-6 sm:py-16">
          <h1 className="font-heading text-[28px] leading-[1.15] tracking-tight text-white sm:text-[44px] md:text-[52px]">
            <span className="block font-light">{HERO_COPY.titleTop}</span>
            <span className="mt-1 block font-extrabold text-[#F95E17]">
              {HERO_COPY.titleAccent}
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-[14px] leading-relaxed font-medium text-white sm:text-[15px]">
            {HERO_COPY.subtitle}
          </p>

          <div className="mx-auto mt-7 flex max-w-sm flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <a
              href={CENTRAL_TOWING_INFO.phoneHref}
              className="inline-flex w-full items-center justify-center gap-2 bg-[#F95E17] px-6 py-3.5 text-[12.5px] font-extrabold uppercase tracking-[0.1em] text-white shadow-lg transition-colors hover:bg-[#DF4C09] sm:w-auto sm:py-3"
            >
              <PhoneCall className="h-4 w-4 shrink-0" />
              Call {CENTRAL_TOWING_INFO.phoneDisplay}
            </a>
            <a
              href="#quote"
              className="inline-flex w-full items-center justify-center gap-2 bg-[#1D5FD6] px-6 py-3.5 text-[12.5px] font-bold uppercase tracking-[0.1em] text-white shadow-lg transition-colors hover:bg-[#1749A8] sm:w-auto sm:py-3"
            >
              Request Upfront Quote
            </a>
          </div>

          <a
            href="#offer"
            aria-label="Scroll to About Central Towing"
            className="mx-auto mt-8 flex h-10 w-10 animate-bounce items-center justify-center rounded-full border border-white/40 bg-[#141C20]/30 text-white transition-colors hover:border-[#F95E17] hover:text-[#F95E17] sm:mt-10"
          >
            <ChevronDown className="h-4.5 w-4.5 translate-y-[0.5px]" />
          </a>
        </div>
      </div>
    </header>
  );
}
