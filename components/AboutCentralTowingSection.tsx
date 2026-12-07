"use client";

import React from "react";
import { ABOUT_SECTION } from "@/data/centralTowingContent";
import { SectionHeader } from "@/components/SectionHeader";
import { useScrollReveal } from "@/lib/useScrollReveal";

export function AboutCentralTowingSection() {
  const { ref: sectionRef, isVisible } = useScrollReveal<HTMLElement>(0.1);

  return (
    <section
      id="offer"
      ref={sectionRef}
      className="overflow-hidden bg-white py-16 sm:py-20"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <div
          className={`lg:col-span-6 transform-gpu transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/about-central-towing.jpg"
              alt="Central Towing Service ribbon-cutting ceremony with St. Cloud team and community leaders"
              className="aspect-[3/2] w-full object-cover object-center"
            />
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <div
            style={{ transitionDelay: isVisible ? "90ms" : "0ms" }}
            className={`transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-7 opacity-0"
            }`}
          >
            <SectionHeader
              headingLight={ABOUT_SECTION.headingLight}
              headingBold={ABOUT_SECTION.headingBold}
              subCaption={ABOUT_SECTION.subCaption}
              align="left"
              theme="light"
              accent="orange"
            />
          </div>

          <div className="space-y-4">
            {ABOUT_SECTION.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                style={{
                  transitionDelay: isVisible ? `${170 + idx * 90}ms` : "0ms",
                }}
                className={`text-[15px] sm:text-[15.5px] leading-[1.75] text-slate-600 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
