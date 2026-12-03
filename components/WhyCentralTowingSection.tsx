"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { WHY_CENTRAL_TOWING } from "@/data/centralTowingContent";
import { SectionHeader } from "@/components/SectionHeader";
import { useScrollReveal } from "@/lib/useScrollReveal";

export function WhyCentralTowingSection() {
  const { ref: sectionRef, isVisible } = useScrollReveal<HTMLElement>(0.1);

  return (
    <section
      id="why-central"
      ref={sectionRef}
      className="overflow-hidden border-t border-slate-200 bg-gradient-to-br from-[#F4F7FB] via-[#F9FBFD] to-[#EDF2F7] py-16 text-[#1C272B] sm:py-20"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Consistent Header, Value Copy & CTA */}
        <div
          className={`lg:col-span-5 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <SectionHeader
            headingLight={WHY_CENTRAL_TOWING.headingLight}
            headingBold={WHY_CENTRAL_TOWING.headingBold}
            subCaption={`${WHY_CENTRAL_TOWING.eyebrow} — ${WHY_CENTRAL_TOWING.subCaption}`}
            align="left"
            theme="light"
            accent="blue"
          />

          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-slate-600">
            {WHY_CENTRAL_TOWING.lead}
          </p>

          <div className="mt-7">
            <a
              href="#services"
              className="group/btn inline-flex items-center gap-2.5 rounded-lg bg-[#1C272B] px-6 py-3 text-[13.5px] font-bold text-white shadow-[0_10px_22px_rgba(28,39,43,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F95E17] hover:shadow-[0_14px_26px_rgba(249,94,23,0.28)]"
            >
              <span>Learn More</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
            </a>
          </div>
        </div>

        {/* Right Column: 3 Slanted Parallel Image Panels with Hover Animations */}
        <div
          style={{
            transitionDelay: isVisible ? "120ms" : "0ms",
          }}
          className={`lg:col-span-7 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="group/gallery flex items-center justify-center gap-2.5 px-4 sm:gap-3.5 sm:px-8">
            {WHY_CENTRAL_TOWING.pillars.map((pillar, idx) => {
              const isCenter = idx === 1;
              return (
                <div
                  key={pillar.id}
                  style={{
                    transitionDelay: isVisible ? `${idx * 90}ms` : "0ms",
                  }}
                  className={`group/panel relative shrink-0 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-30 ${
                    isCenter ? "z-10 w-[36%]" : "w-[30%]"
                  } ${
                    isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-8 opacity-0"
                  }`}
                >
                  <article
                    className={`relative w-full -skew-x-[10deg] overflow-hidden bg-slate-900 shadow-[0_16px_34px_rgba(15,23,42,0.16)] transform-gpu transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/gallery:opacity-80 group-hover/panel:-translate-y-3 group-hover/panel:scale-[1.03] group-hover/panel:!opacity-100 group-hover/panel:shadow-[0_26px_46px_rgba(15,23,42,0.28)] ${
                      isCenter
                        ? "h-[270px] sm:h-[365px]"
                        : "h-[230px] sm:h-[305px]"
                    }`}
                  >
                    {/* Un-skewed Image Container so Vehicles Keep Natural Geometry */}
                    <div className="absolute inset-y-0 -inset-x-[22%] skew-x-[10deg] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={pillar.image}
                        alt={pillar.alt}
                        className={`h-full w-full object-cover ${pillar.imagePos} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/panel:scale-110`}
                      />
                    </div>

                    {/* Subtle Light Sheen Sweep on Hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover/panel:translate-x-full"
                    />

                    {/* Bottom Contrast Overlay + Hover Expandable Copy */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/55 to-transparent px-3.5 pt-12 pb-3.5 text-white transition-colors duration-300 group-hover/panel:from-[#0F172A]/95 sm:px-5 sm:pb-4">
                      <div className="skew-x-[10deg]">
                        <div className="mb-1.5 h-[2.5px] w-6 bg-[#F95E17] transition-all duration-300 group-hover/panel:w-10" />
                        <h3 className="font-heading text-[12px] font-extrabold leading-tight tracking-wide text-white sm:text-[14px]">
                          {pillar.title}
                        </h3>
                        <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-300 ease-out group-hover/panel:mt-1.5 group-hover/panel:grid-rows-[1fr] group-hover/panel:opacity-100">
                          <p className="overflow-hidden text-[11px] leading-snug text-slate-200 sm:text-[11.5px]">
                            {pillar.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
