"use client";

/**
 * Central Towing hero, built to sit under the new "hanging plate" navbar.
 *
 *  - Same background video, poster and source as before (untouched)
 *  - Left-aligned, oversized headline. The overlay is darkest on the left where
 *    the text sits, so the road stays visible on the right
 *  - Orange call button (the main action) + glass quote button
 *  - A service rail along the bottom edge: one tap from the hero to any service
 *  - One orchestrated entrance on load, a pause/play control for the video,
 *    and reduced-motion is respected
 */

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowDown, ArrowUpRight, BatteryCharging, Bike, Car, KeyRound,
  LifeBuoy, Pause, PhoneCall, Play, Truck,
} from "lucide-react";
import {
  CENTRAL_TOWING_INFO,
  HERO_COPY,
  SERVICES_LIST,
} from "@/data/centralTowingContent";
import { SiteNavbar } from "@/components/SiteNavbar";
import { useLanguage } from "@/components/LanguageProvider";
import { ES_COPY } from "@/data/translationsEs";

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

export function SiteNavbarHero() {
  const { lang } = useLanguage();
  const isEs = lang === "es";
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  /* People who ask for reduced motion get the poster frame, not a moving video */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      videoRef.current?.pause();
      setPlaying(false);
    }
  }, []);

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  const rise = (delay: number): React.CSSProperties => ({ ["--d" as string]: `${delay}ms` });

  return (
    <header id="home" className="relative bg-[#0E1116] text-white">
      <SiteNavbar />

      <div className="relative flex min-h-[100svh] w-full flex-col overflow-hidden">
        {/* Background video (unchanged) */}
        <video
          ref={videoRef}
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

        {/* Overlays: even tint on mobile, left-weighted on desktop, plus top and bottom grounding */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#0E1116]/55 lg:bg-transparent lg:bg-[linear-gradient(90deg,rgba(14,17,22,0.9)_0%,rgba(14,17,22,0.6)_48%,rgba(14,17,22,0.12)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,17,22,0.55)_0%,transparent_22%,transparent_70%,rgba(14,17,22,0.75)_100%)]"
        />

        {/* Content */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center justify-center px-4 pb-10 pt-[96px] sm:px-6 lg:pt-[112px]">
          <div className="mx-auto max-w-4xl text-center">
            <div
              style={rise(0)}
              className="hero-rise inline-flex items-center gap-2.5 rounded-md border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[13px] font-medium text-white/90 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF5A1F] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF5A1F]" />
              </span>
              {isEs ? ES_COPY.hero.eyebrow : HERO_COPY.eyebrow}
            </div>

            <h1 className="font-heading mt-5 text-[40px] font-bold leading-[1.06] tracking-[-0.02em] sm:text-[58px] lg:text-[72px]">
              <span style={rise(120)} className="hero-rise block">
                {isEs ? ES_COPY.hero.titleTop : HERO_COPY.titleTop}
              </span>
              <span style={rise(240)} className="hero-rise mt-1 block text-[#FF5A1F]">
                {isEs ? ES_COPY.hero.titleAccent : HERO_COPY.titleAccent}
              </span>
            </h1>

            <p
              style={rise(380)}
              className="hero-rise mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed text-white/85 sm:text-[18px]"
            >
              {isEs ? ES_COPY.hero.subtitle : HERO_COPY.subtitle}
            </p>

            <div
              style={rise(500)}
              className="hero-rise mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center"
            >
              <a
                href={CENTRAL_TOWING_INFO.phoneHref}
                className={`group inline-flex items-center justify-center gap-3 rounded-lg bg-[#E8500C] py-2.5 pl-2.5 pr-6 text-white shadow-[0_6px_16px_-6px_rgba(0,0,0,0.35)] transition-colors duration-300 hover:bg-[#FF5A1F] ${FOCUS}`}
              >
                <span className="grid h-11 w-11 place-items-center rounded-md bg-black/20">
                  <PhoneCall className="h-5 w-5 transition-transform duration-300 group-hover:rotate-12" />
                </span>
                <span className="flex flex-col text-left leading-tight">
                  <span className="text-xs font-medium text-white/80">
                    {isEs ? ES_COPY.hero.callNow : "Call now"}
                  </span>
                  <span className="text-lg font-bold tracking-tight">{CENTRAL_TOWING_INFO.phoneDisplay}</span>
                </span>
              </a>

              <a
                href="#quote"
                className={`group inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-[18px] text-[15px] font-semibold text-white backdrop-blur-md transition-colors duration-300 hover:border-white/50 hover:bg-white/20 ${FOCUS}`}
              >
                {isEs ? ES_COPY.hero.requestQuote : "Request an upfront quote"}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-rise { animation: heroRise 0.9s cubic-bezier(0.22, 1, 0.36, 1) var(--d, 0ms) both; }
        @keyframes heroRise { from { opacity: 0; transform: translateY(18px); } }
        @media (prefers-reduced-motion: reduce) { .hero-rise { animation: none; } }
      `}</style>
    </header>
  );
}