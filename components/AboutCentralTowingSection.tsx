"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeftRight, ArrowRight, BadgeDollarSign, CalendarCheck, Clock } from "lucide-react";
import { ABOUT_SECTION } from "@/data/centralTowingContent";
import { SectionHeader } from "@/components/SectionHeader";
import { useLanguage } from "@/components/LanguageProvider";
import { ES_COPY } from "@/data/translationsEs";
import { useScrollReveal } from "@/lib/useScrollReveal";

/* -------------------------------------------------------------------------- */
/*  What's new                                                                */
/*  1. Photo stack: tap the small photo (or "Swap photos") and the two cards  */
/*     trade places with one smooth transform animation.                      */
/*  2. Reading reveal: the copy brightens word by word as you scroll to it.   */
/*  3. The orange stripe wipes in from the top once, and the dark photo       */
/*     panel drifts slowly with the scroll.                                   */
/*  4. Three quick facts, taken from the copy, under the text.                */
/* -------------------------------------------------------------------------- */

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const CSS = `
@keyframes abt-in  { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
@keyframes abt-cap { from { opacity: 0; transform: translateY(8px); }  to { opacity: 1; transform: none; } }
.abt-in  { animation: abt-in .9s cubic-bezier(.22,1,.36,1) both; }
.abt-cap { animation: abt-cap .5s cubic-bezier(.22,1,.36,1) both; }
/* --rp is reading progress (0..1) set on the text block; --w is each word's position (0..1) */
.abt-w { opacity: clamp(0.3, calc((var(--rp, 0) - var(--w, 0)) * 14 + 0.3), 1); transition: opacity .25s linear; }
@media (prefers-reduced-motion: reduce) {
  .abt-in, .abt-cap { animation: none; }
  .abt-w { opacity: 1; transition: none; }
}
`;

type Front = "team" | "truck";

const PHOTOS: Record<Front, { src: string; alt: string; caption: string; other: string }> = {
  team: {
    src: "/images/about-central-towing.jpg",
    alt: "Central Towing Service ribbon-cutting ceremony with St. Cloud team and community leaders",
    caption: "Ribbon-cutting with our St. Cloud team and community leaders",
    other: "Show the ribbon-cutting photo larger",
  },
  truck: {
    src: "/images/central-towing-truck.jpg",
    alt: "Central Towing flatbed truck on dispatch",
    caption: "Our flatbed truck, ready for dispatch",
    other: "Show the flatbed truck photo larger",
  },
};

const HIGHLIGHTS = [
  { icon: CalendarCheck, title: "Since 2022", text: "Serving St. Cloud" },
  { icon: Clock, title: "24/7/365", text: "Dispatch on duty" },
  { icon: BadgeDollarSign, title: "Upfront pricing", text: "When conditions allow" },
];

// Both cards share one box. The main one sits at full size, the other is scaled down into the corner.
const MAIN = "translate3d(0, 0, 0) rotate(-2deg) scale(1)";
const INSET = "translate3d(-2%, 75%, 0) rotate(2deg) scale(0.42)";

function PhotoStack() {
  const [front, setFront] = useState<Front>("team");
  const swap = () => setFront((f) => (f === "team" ? "truck" : "team"));

  return (
    <div className="relative mx-auto max-w-[540px] lg:mx-0">
      <div className="relative aspect-[100/78] w-full">
        {/* Static dark backing card */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 aspect-[3/2] translate-x-2 translate-y-1 rotate-1 rounded-2xl bg-[#1C2A3B]/90 shadow-lg" />

        {(["team", "truck"] as Front[]).map((key) => {
          const isMain = front === key;
          const photo = PHOTOS[key];
          return (
            <div
              key={key}
              className="absolute left-0 top-0 w-full origin-top-left will-change-transform"
              style={{
                transform: isMain ? MAIN : INSET,
                zIndex: isMain ? 10 : 20,
                // z-index flips halfway through so the cards pass each other cleanly
                transition: "transform 1s cubic-bezier(0.22, 1, 0.36, 1), z-index 0s 0.4s",
              }}
            >
              <div
                role={isMain ? undefined : "button"}
                tabIndex={isMain ? -1 : 0}
                aria-label={isMain ? undefined : photo.other}
                onClick={isMain ? undefined : swap}
                onKeyDown={
                  isMain
                    ? undefined
                    : (e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          swap();
                        }
                      }
                }
                className={`overflow-hidden rounded-2xl border-[6px] border-white bg-white shadow-[0_24px_50px_rgba(15,23,42,0.22)] transition-all duration-500 ${EASE} ${
                  isMain
                    ? ""
                    : "cursor-pointer hover:scale-[1.06] hover:shadow-[0_30px_60px_rgba(15,23,42,0.35)] focus-visible:outline focus-visible:outline-[6px] focus-visible:outline-[#F95E17]"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo.src} alt={photo.alt} draggable={false} className="aspect-[3/2] w-full object-cover object-center" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex items-center justify-between gap-4">
        <p key={front} aria-live="polite" className="abt-cap text-sm text-slate-600">
          {PHOTOS[front].caption}
        </p>
        <button
          type="button"
          onClick={swap}
          className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-[13px] font-semibold text-[#1C272B] transition-all duration-300 hover:border-[#F95E17] hover:text-[#F95E17] active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F95E17]"
        >
          <ArrowLeftRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-180" />
          Swap photos
        </button>
      </div>
    </div>
  );
}

export function AboutCentralTowingSection() {
  const { lang } = useLanguage();
  const isEs = lang === "es";
  const { ref: sectionRef, isVisible } = useScrollReveal<HTMLElement>(0.16);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);

  // One rAF-throttled scroll handler writes two CSS variables, so React never re-renders on scroll
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const root = rootRef.current;
      if (root) {
        const r = root.getBoundingClientRect();
        const sp = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)));
        root.style.setProperty("--sp", sp.toFixed(3));
      }
      const text = textRef.current;
      if (text) {
        const r = text.getBoundingClientRect();
        const start = vh * 0.85; // block top reaches here: reading begins
        const end = vh * 0.6; // block bottom reaches here: fully read
        const p = (start - r.top) / (start - end + r.height);
        text.style.setProperty("--rp", (Math.max(0, Math.min(1, p)) * 1.08).toFixed(3));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const paragraphWords = (isEs ? ES_COPY.aboutHome.paragraphs : ABOUT_SECTION.paragraphs).map((p) => p.split(" "));
  const totalWords = paragraphWords.reduce((sum, w) => sum + w.length, 0);
  let wordIndex = 0;

  const reveal = (delay: number) => ({
    className: isVisible ? "abt-in" : "opacity-0",
    style: { animationDelay: `${delay}ms` } as React.CSSProperties,
  });

  return (
    <section id="offer" ref={sectionRef} className="relative overflow-hidden bg-[#F7F9FB] py-16 sm:py-24">
      <style>{CSS}</style>

      <div ref={rootRef} className="relative">
        <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14">
          {/* Left: swappable photo stack */}
          <div className={`lg:col-span-6 ${isVisible ? "abt-in" : "opacity-0"}`} style={{ animationDelay: "80ms" }}>
            <PhotoStack />
          </div>

          {/* Right: header, reading-reveal copy, quick facts, CTA */}
          <div className="space-y-6 lg:col-span-6">
            <div {...reveal(120)}>
              <SectionHeader
                headingLight={ABOUT_SECTION.headingLight}
                headingBold={ABOUT_SECTION.headingBold}
                subCaption={ABOUT_SECTION.subCaption}
                align="left"
                theme="light"
                accent="blue"
              />
            </div>

            <div ref={textRef} className="space-y-4" style={{ "--rp": 0 } as React.CSSProperties}>
              {paragraphWords.map((words, pIdx) => (
                <p key={pIdx} className="text-[16.5px] leading-[1.75] text-slate-600 sm:text-[17.5px]">
                  {words.map((word) => {
                    const w = (wordIndex++ / totalWords).toFixed(3);
                    return (
                      <React.Fragment key={wordIndex}>
                        <span className="abt-w" style={{ "--w": w } as React.CSSProperties}>
                          {word}
                        </span>{" "}
                      </React.Fragment>
                    );
                  })}
                </p>
              ))}
            </div>

            <ul className="grid gap-3 sm:grid-cols-3">
              {HIGHLIGHTS.map(({ icon: Icon, title, text }, i) => (
                <li
                  key={title}
                  {...reveal(300 + i * 90)}
                  className={`${reveal(0).className} group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/70 p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F95E17]/40 hover:bg-white hover:shadow-[0_16px_32px_-20px_rgba(28,42,59,0.4)] sm:flex-col sm:items-start`}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF1E7] text-[#E8500C] transition-colors duration-300 group-hover:bg-[#F95E17] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-[15px] font-bold text-[#1C272B]">{title}</span>
                    <span className="block text-[13px] text-slate-500">{text}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-1">
              <div {...reveal(520)}>
              <Link
                href="/about"
                className="btn-inter group/btn inline-flex items-center gap-2.5 rounded-full bg-[#F95E17] px-7 py-3.5 text-[14px] font-semibold text-white shadow-[0_12px_26px_rgba(249,94,23,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#DF4C09] hover:shadow-[0_16px_30px_rgba(249,94,23,0.42)]"
              >
                <span>View Full About Page</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
              </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}