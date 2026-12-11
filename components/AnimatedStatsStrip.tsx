"use client";

import React, { useEffect, useRef, useState } from "react";
import { STATS_ITEMS } from "@/data/centralTowingContent";
import { useLanguage } from "@/components/LanguageProvider";
import { ES_COPY } from "@/data/translationsEs";

const STAT_FORMATTERS: Record<string, (progress: number) => string> = {
  since: (p) => `${Math.round(2005 + 17 * p)}`,
  rating: (p) => `${(3.6 + 1.1 * p).toFixed(1)}★`,
  capacity: (p) => `${Math.round(12 + 14 * p)}K lbs`,
  availability: () => "24/7",
};

export function AnimatedStatsStrip() {
  const { lang } = useLanguage();
  const isEs = lang === "es";
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState<number>(1);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let rafId = 0;
    let hasCounted = false;

    const startCountUp = () => {
      if (rafId) cancelAnimationFrame(rafId);
      const durationMs = 900;
      const startTime = performance.now();
      setProgress(0);

      const tick = (now: number) => {
        const raw = Math.min(1, (now - startTime) / durationMs);
        const eased = 1 - Math.pow(1 - raw, 3);
        setProgress(eased);
        if (raw < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setProgress(1);
          rafId = 0;
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (!hasCounted) {
              hasCounted = true;
              startCountUp();
            }
          } else if (
            entry.boundingClientRect.top >
            (typeof window !== "undefined" ? window.innerHeight * 0.92 : 800)
          ) {
            if (rafId) {
              cancelAnimationFrame(rafId);
              rafId = 0;
            }
            hasCounted = false;
            setIsVisible(false);
          }
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section ref={sectionRef} className="overflow-hidden bg-[#F6F6F6] py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-t border-slate-200/90 pt-9 sm:pt-11">
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 text-center md:grid-cols-4 md:gap-8">
            {STATS_ITEMS.map((stat, idx) => {
              const formatter = STAT_FORMATTERS[stat.id];
              const displayValue = formatter ? formatter(progress) : stat.value;

              return (
                <div
                  key={stat.id}
                  className="group/stat flex cursor-default flex-col items-center justify-center rounded-xl px-2 py-2 transition-transform duration-300 ease-out hover:-translate-y-1"
                >
                  <div
                    style={{
                      transitionDelay: isVisible ? `${idx * 75}ms` : "0ms",
                    }}
                    className={`flex flex-col items-center transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isVisible
                        ? "translate-y-0 opacity-100"
                        : "translate-y-7 opacity-0"
                    }`}
                  >
                    <div className="font-heading text-[42px] sm:text-[52px] font-bold leading-none tabular-nums tracking-tight text-[#F95E17] transition-all duration-300 ease-out group-hover/stat:scale-105 group-hover/stat:text-[#DF4C09]">
                      {displayValue}
                    </div>
                    <div className="mt-2.5 text-[14px] sm:text-[15px] font-medium text-slate-700 transition-colors duration-300 group-hover/stat:text-[#1C272B]">
                      {isEs
                        ? ES_COPY.stats.find((s) => s.id === stat.id)?.label ?? stat.label
                        : stat.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
