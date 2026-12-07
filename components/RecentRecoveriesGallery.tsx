"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Maximize2,
  X,
} from "lucide-react";
import {
  RECENT_RECOVERIES,
  RecoveryCategory,
} from "@/data/centralTowingContent";
import { SectionHeader } from "@/components/SectionHeader";
import { useScrollReveal } from "@/lib/useScrollReveal";

const FILTER_TABS: Array<"All" | RecoveryCategory> = [
  "All",
  "Flatbed",
  "Winch-Outs",
  "Medium-Duty",
  "Roadside",
];

export function RecentRecoveriesGallery() {
  const { ref: sectionRef, isVisible } = useScrollReveal<HTMLElement>(0.06);
  const [activeCategory, setActiveCategory] = useState<"All" | RecoveryCategory>(
    "All"
  );
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleItems =
    activeCategory === "All"
      ? RECENT_RECOVERIES
      : RECENT_RECOVERIES.filter((item) => item.category === activeCategory);

  const activePhoto =
    lightboxIdx !== null ? visibleItems[lightboxIdx] ?? null : null;

  const stepLightbox = useCallback(
    (delta: -1 | 1) => {
      setLightboxIdx((prev) => {
        if (prev === null || visibleItems.length === 0) return prev;
        return (prev + delta + visibleItems.length) % visibleItems.length;
      });
    },
    [visibleItems.length]
  );

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      else if (e.key === "ArrowLeft") stepLightbox(-1);
      else if (e.key === "ArrowRight") stepLightbox(1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, stepLightbox]);

  const handleCategorySelect = (cat: "All" | RecoveryCategory) => {
    setLightboxIdx(null);
    setActiveCategory(cat);
  };

  return (
    <>
      {/* Band 7: RECENT RECOVERIES GALLERY (Completed Field Jobs) */}
      <section
        id="recoveries"
        ref={sectionRef}
        className="scroll-mt-20 overflow-hidden bg-white py-14 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div
            className={`flex flex-col gap-5 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:flex-row lg:items-end lg:justify-between ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-7 opacity-0"
            }`}
          >
            <SectionHeader
              headingLight="RECENT"
              headingBold="RECOVERIES"
              subCaption="COMPLETED TOWS & FIELD WORK ACROSS ST. CLOUD & CENTRAL MN"
              align="left"
              theme="light"
              accent="orange"
            />

            <div className="flex flex-wrap items-center gap-1.5">
              {FILTER_TABS.map((cat) => {
                const active = activeCategory === cat;
                const label = cat === "All" ? `All (${RECENT_RECOVERIES.length})` : cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategorySelect(cat)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-all duration-200 ${
                      active
                        ? "bg-[#1C272B] text-white shadow-2xs"
                        : "bg-[#F3F5F7] text-slate-600 hover:bg-slate-200/80 hover:text-[#1C272B]"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4 auto-rows-[165px] sm:auto-rows-[195px] lg:auto-rows-[210px]">
            {visibleItems.map((item, idx) => {
              const isFeatured = activeCategory === "All" && idx === 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`View recovery photo: ${item.title} — ${item.location}`}
                  style={{
                    transitionDelay: isVisible
                      ? `${Math.min(idx * 40, 320)}ms`
                      : "0ms",
                  }}
                  className={`group relative cursor-pointer overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100 text-left shadow-2xs transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-slate-300 hover:shadow-[0_14px_30px_rgba(28,39,43,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F95E17] ${
                    isFeatured
                      ? "col-span-2 row-span-1 lg:col-span-2 lg:row-span-2"
                      : "col-span-1 row-span-1"
                  } ${
                    isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-7 opacity-0"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={`${item.title} in ${item.location}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />

                  {/* Subtle top-right expand affordance */}
                  <span
                    className="pointer-events-none absolute top-3 right-3 flex h-8 w-8 translate-y-1 items-center justify-center rounded-lg bg-[#141C20]/75 text-white opacity-0 backdrop-blur-xs transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>

                  {/* Clean caption overlay (always visible on mobile, reveal on hover for >= sm) */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141C20]/90 via-[#141C20]/50 to-transparent px-3 pb-2.5 pt-10 opacity-100 transition-opacity duration-300 sm:px-4 sm:pb-3.5 sm:opacity-0 sm:group-hover:opacity-100">
                    <div className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#F95E17]">
                      {item.category}
                    </div>
                    <div className="mt-0.5 line-clamp-1 font-heading text-[13px] font-bold text-white sm:text-[14px]">
                      {item.title}
                    </div>
                    <div className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-300">
                      <MapPin className="h-3 w-3 shrink-0" />
                      <span className="truncate">{item.location}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Gallery Modal */}
      {activePhoto && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1012]/92 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-pop relative flex max-h-[90dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#141C20] shadow-2xl"
          >
            <div className="relative flex flex-1 items-center justify-center bg-black/50 p-2 sm:p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activePhoto.image}
                alt={`${activePhoto.title} — ${activePhoto.location}`}
                className="max-h-[62dvh] w-full max-w-[540px] rounded-lg object-contain sm:max-h-[70vh]"
              />

              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close recovery gallery viewer"
                className="absolute top-3 right-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#1C272B]/90 text-white transition-colors hover:bg-[#F95E17]"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => stepLightbox(-1)}
                    aria-label="Previous recovery photo"
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#141C20]/80 text-white transition-colors hover:border-[#F95E17] hover:bg-[#F95E17]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepLightbox(1)}
                    aria-label="Next recovery photo"
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#141C20]/80 text-white transition-colors hover:border-[#F95E17] hover:bg-[#F95E17]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-3.5 text-white">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded bg-[#F95E17]/20 px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-wider text-[#F95E17]">
                    {activePhoto.category}
                  </span>
                  <span className="flex items-center gap-1 text-[12px] text-slate-300">
                    <MapPin className="h-3 w-3 text-[#60A5FA]" />
                    {activePhoto.location}
                  </span>
                </div>
                <h3 className="mt-1 font-heading text-[15px] font-bold text-white">
                  {activePhoto.title}
                </h3>
              </div>

              <div className="flex items-center gap-4 text-[12px] text-slate-400">
                <span>
                  {lightboxIdx + 1} / {visibleItems.length}
                </span>
                <a
                  href="#quote"
                  onClick={() => setLightboxIdx(null)}
                  className="rounded-full bg-[#F95E17] px-4 py-1.5 text-[11.5px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#DF4C09]"
                >
                  Request Tow
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
