"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { SERVICES_LIST } from "@/data/centralTowingContent";
import { SectionHeader } from "@/components/SectionHeader";
import { useScrollReveal } from "@/lib/useScrollReveal";

export function OurServicesSection() {
  const { ref: sectionRef, isVisible } = useScrollReveal<HTMLElement>(0.08);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const activeIndexRef = useRef(0);
  const maxIndexRef = useRef(3);
  const translatePxRef = useRef(0);
  const maxOffsetRef = useRef(0);
  const stepPxRef = useRef(350);

  const dragMovedRef = useRef(false);
  const dragCleanupRef = useRef<(() => void) | null>(null);
  const wheelSnapTimerRef = useRef<number | null>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(3);
  const [translatePx, setTranslatePx] = useState(0);

  const measureMetrics = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return null;

    const firstCard = track.firstElementChild as HTMLElement | null;
    if (!firstCard) return null;

    const computedGap = Number.parseFloat(
      window.getComputedStyle(track).columnGap ||
        window.getComputedStyle(track).gap ||
        "20"
    );
    const gapPx = Number.isFinite(computedGap) ? computedGap : 20;
    const stepPx = firstCard.offsetWidth + gapPx;
    const maxOffset = Math.max(0, track.scrollWidth - viewport.clientWidth);
    const computedMaxIdx =
      stepPx > 0 ? Math.max(0, Math.ceil((maxOffset - 4) / stepPx)) : 0;

    stepPxRef.current = stepPx;
    maxOffsetRef.current = maxOffset;
    maxIndexRef.current = computedMaxIdx;

    return { stepPx, maxOffset, computedMaxIdx };
  }, []);

  const syncToIndex = useCallback(
    (targetIdx: number) => {
      const metrics = measureMetrics();
      if (!metrics) return;

      const { stepPx, maxOffset, computedMaxIdx } = metrics;
      const clampedIdx = Math.min(Math.max(0, targetIdx), computedMaxIdx);
      const nextOffset = Math.min(clampedIdx * stepPx, maxOffset);

      activeIndexRef.current = clampedIdx;
      translatePxRef.current = nextOffset;
      setMaxIndex(computedMaxIdx);
      setActiveIndex(clampedIdx);
      setTranslatePx(nextOffset);
    },
    [measureMetrics]
  );

  const setContinuousOffset = useCallback(
    (rawOffset: number) => {
      const metrics = measureMetrics();
      const maxOffset = metrics ? metrics.maxOffset : maxOffsetRef.current;
      const stepPx = metrics ? metrics.stepPx : stepPxRef.current;
      const computedMaxIdx = metrics ? metrics.computedMaxIdx : maxIndexRef.current;

      const clampedOffset = Math.min(Math.max(0, rawOffset), maxOffset);
      const nearestIdx =
        clampedOffset >= maxOffset - 4
          ? computedMaxIdx
          : Math.min(computedMaxIdx, Math.round(clampedOffset / stepPx));

      translatePxRef.current = clampedOffset;
      activeIndexRef.current = nearestIdx;
      setMaxIndex(computedMaxIdx);
      setActiveIndex(nearestIdx);
      setTranslatePx(clampedOffset);
      return clampedOffset;
    },
    [measureMetrics]
  );

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const onHashChange = () => {
      const id = window.location.hash.replace("#", "");
      if (!id) {
        syncToIndex(activeIndexRef.current);
        return;
      }
      const idx = SERVICES_LIST.findIndex((s) => s.id === id);
      if (idx !== -1) {
        syncToIndex(idx);
      } else {
        syncToIndex(activeIndexRef.current);
      }
    };

    const layoutRaf = requestAnimationFrame(onHashChange);
    const resizeObserver = new ResizeObserver(() =>
      syncToIndex(activeIndexRef.current)
    );
    resizeObserver.observe(viewport);

    // Allow horizontal trackpad swipes & Shift+MouseWheel to scroll cards smoothly without any scrollbar
    const onWheel = (e: WheelEvent) => {
      const hasHorizontalDelta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2;
      const isShiftWheel = e.shiftKey && Math.abs(e.deltaY) > 2;
      if (!hasHorizontalDelta && !isShiftWheel) return;

      const delta = hasHorizontalDelta ? e.deltaX : e.deltaY;
      const prev = translatePxRef.current;
      const next = setContinuousOffset(prev + delta);
      if (next !== prev) {
        e.preventDefault();
      }

      if (wheelSnapTimerRef.current !== null) {
        window.clearTimeout(wheelSnapTimerRef.current);
      }
      wheelSnapTimerRef.current = window.setTimeout(() => {
        wheelSnapTimerRef.current = null;
        syncToIndex(activeIndexRef.current);
      }, 150);
    };

    viewport.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("hashchange", onHashChange);

    return () => {
      cancelAnimationFrame(layoutRaf);
      if (wheelSnapTimerRef.current !== null) {
        window.clearTimeout(wheelSnapTimerRef.current);
      }
      dragCleanupRef.current?.();
      resizeObserver.disconnect();
      viewport.removeEventListener("wheel", onWheel);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [setContinuousOffset, syncToIndex]);

  const slideBy = (delta: -1 | 1) => {
    syncToIndex(activeIndex + delta);
  };

  // Mouse click-and-drag scrolling
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;

    dragCleanupRef.current?.();
    const startX = e.clientX;
    const startOffset = translatePxRef.current;
    dragMovedRef.current = false;

    const onMouseMove = (moveEvt: MouseEvent) => {
      const dx = startX - moveEvt.clientX;
      if (Math.abs(dx) > 5 && !dragMovedRef.current) {
        dragMovedRef.current = true;
        setIsDragging(true);
      }
      if (dragMovedRef.current) {
        setContinuousOffset(startOffset + dx);
      }
    };

    const cleanup = () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      dragCleanupRef.current = null;
    };

    const onMouseUp = () => {
      cleanup();
      if (dragMovedRef.current) {
        setIsDragging(false);
        const deltaOffset = translatePxRef.current - startOffset;
        const step = stepPxRef.current || 350;
        const startIdx = Math.round(startOffset / step);
        const targetIdx =
          Math.abs(deltaOffset) > 36
            ? deltaOffset > 0
              ? Math.max(startIdx + 1, Math.round(translatePxRef.current / step))
              : Math.min(startIdx - 1, Math.round(translatePxRef.current / step))
            : Math.round(translatePxRef.current / step);
        syncToIndex(targetIdx);
        requestAnimationFrame(() => {
          dragMovedRef.current = false;
        });
      }
    };

    dragCleanupRef.current = cleanup;
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };

  // Axis-locked touch swipe scrolling (keeps vertical page scroll silky on mobile)
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    const startX = touch.clientX;
    const startY = touch.clientY;
    const startOffset = translatePxRef.current;
    let axisLocked: "x" | "y" | null = null;

    const el = viewportRef.current;
    if (!el) return;

    dragCleanupRef.current?.();

    const cleanup = () => {
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
      dragCleanupRef.current = null;
    };

    const onTouchMove = (moveEvt: TouchEvent) => {
      const t = moveEvt.touches[0];
      if (!t) return;
      const dx = startX - t.clientX;
      const dy = startY - t.clientY;

      if (!axisLocked && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
        axisLocked = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      }

      if (axisLocked === "x") {
        setIsDragging(true);
        setContinuousOffset(startOffset + dx);
      }
    };

    const onTouchEnd = () => {
      cleanup();
      if (axisLocked === "x") {
        setIsDragging(false);
        const deltaOffset = translatePxRef.current - startOffset;
        const step = stepPxRef.current || 320;
        const startIdx = Math.round(startOffset / step);
        const targetIdx =
          Math.abs(deltaOffset) > 32
            ? deltaOffset > 0
              ? Math.max(startIdx + 1, Math.round(translatePxRef.current / step))
              : Math.min(startIdx - 1, Math.round(translatePxRef.current / step))
            : Math.round(translatePxRef.current / step);
        syncToIndex(targetIdx);
      }
    };

    dragCleanupRef.current = cleanup;
    el.addEventListener("touchmove", onTouchMove, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("touchcancel", onTouchEnd, { passive: true });
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragMovedRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      slideBy(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      slideBy(1);
    }
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="scroll-mt-20 overflow-hidden bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className={`flex flex-col gap-5 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:flex-row sm:items-end sm:justify-between ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"
          }`}
        >
          <SectionHeader
            headingLight="OUR"
            headingBold="SERVICES"
            subCaption="COMPLETE LIGHT & MEDIUM-DUTY TOWING ACROSS GREATER ST. CLOUD"
            align="left"
            theme="light"
            accent="blue"
          />

          <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end">
            <div
              className="flex items-center gap-1.5 sm:hidden"
              aria-hidden="true"
            >
              {Array.from({ length: maxIndex + 1 }).map((_, dotIdx) => (
                <span
                  key={dotIdx}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    dotIdx === activeIndex
                      ? "w-5 bg-[#F95E17]"
                      : "w-1.5 bg-slate-300"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => slideBy(-1)}
                disabled={activeIndex <= 0}
                aria-label="Scroll services left"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white text-[#1C272B] shadow-2xs transition-all duration-200 hover:border-[#F95E17] hover:bg-[#F95E17] hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-slate-300 disabled:hover:bg-white disabled:hover:text-[#1C272B]"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={() => slideBy(1)}
                disabled={activeIndex >= maxIndex}
                aria-label="Scroll services right"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white text-[#1C272B] shadow-2xs transition-all duration-200 hover:border-[#F95E17] hover:bg-[#F95E17] hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-slate-300 disabled:hover:bg-white disabled:hover:text-[#1C272B]"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive drag / trackpad / touch / keyboard viewport (zero native scrollbar) */}
        <div
          ref={viewportRef}
          tabIndex={0}
          role="region"
          aria-label="Towing services carousel — drag, swipe, or use arrow keys"
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          onClickCapture={handleClickCapture}
          onKeyDown={handleKeyDown}
          className={`mt-5 touch-pan-y overflow-x-clip py-3 focus:outline-none sm:mt-6 sm:py-4 ${
            isDragging ? "cursor-grabbing select-none" : "cursor-grab"
          }`}
        >
          <div
            ref={trackRef}
            style={{ transform: `translate3d(-${translatePx}px, 0, 0)` }}
            className={`flex gap-4 transform-gpu sm:gap-5 ${
              isDragging
                ? "transition-none"
                : "transition-transform duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            }`}
          >
            {SERVICES_LIST.map((service, idx) => (
              <div
                key={service.id}
                id={service.id}
                style={{
                  transitionDelay: isVisible ? `${idx * 75}ms` : "0ms",
                }}
                className={`scroll-mt-24 w-[86%] shrink-0 sm:w-[calc((100%-20px)/2.15)] lg:w-[calc((100%-40px)/3.18)] transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
              >
                <Link
                  href={`/services/${service.slug}`}
                  draggable={false}
                  className="group flex h-full flex-col rounded-2xl border border-slate-300/75 bg-[#E7ECEF] p-3.5 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-[0_16px_34px_rgba(28,39,43,0.1)]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={service.image}
                      alt={service.title}
                      draggable={false}
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-2.5 right-2.5 flex h-9 w-9 items-center justify-center rounded-lg bg-white/95 text-[#1C272B] shadow-sm transition-all duration-300 ease-out group-hover:scale-105 group-hover:rotate-6 group-hover:bg-[#F95E17] group-hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col px-1.5 pt-4 pb-1.5">
                    <h3 className="font-heading text-[16px] font-bold leading-snug text-[#1C272B] transition-colors duration-200 group-hover:text-[#F95E17]">
                      {service.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                    <div className="mt-auto pt-3 inline-flex items-center gap-1 text-[12px] font-bold text-[#1D5FD6] transition-colors duration-200 group-hover:text-[#F95E17]">
                      <span>View Service Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
