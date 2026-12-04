"use client";

import React, { useEffect, useRef } from "react";
import { Star } from "lucide-react";
import { TESTIMONIALS, TestimonialItem } from "@/data/centralTowingContent";
import { RecentRecoveriesGallery } from "@/components/RecentRecoveriesGallery";
import { SectionHeader } from "@/components/SectionHeader";
import { useScrollReveal } from "@/lib/useScrollReveal";

function ReviewCard({
  item,
  onHoverChange,
}: {
  item: TestimonialItem;
  onHoverChange: (hovered: boolean) => void;
}) {
  return (
    <article
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      className="group/card relative flex h-[224px] w-[280px] shrink-0 cursor-pointer flex-col justify-between rounded-2xl bg-white p-5 text-left shadow-[0_12px_30px_rgba(0,0,0,0.28)] transform-gpu transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:h-[294px] hover:pt-7 hover:pb-8 hover:shadow-[0_24px_48px_rgba(0,0,0,0.44)] sm:h-[232px] sm:w-[345px] sm:p-6"
    >
      <div>
        {/* Animated Header: Horizontal at rest -> Stacked Vertically on hover */}
        <div className="relative h-10 transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:h-[82px]">
          <div className="h-10 w-10 overflow-hidden rounded-lg border border-slate-200 bg-slate-100 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.avatar}
              alt={`${item.author} avatar`}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="absolute top-0 left-0 inline-flex items-center whitespace-nowrap rounded-md bg-slate-100 px-2.5 py-1 text-[12px] translate-x-[52px] translate-y-[6px] transform-gpu transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:translate-x-0 group-hover/card:translate-y-[50px]">
            <span className="font-semibold text-[#1C272B]">{item.author},</span>
            <span className="ml-1 text-slate-500">{item.sourceLabel}</span>
          </div>
        </div>

        {/* Review Text: Uniform clamp + muted at rest -> High contrast on hover */}
        <blockquote className="mt-4 line-clamp-3 text-[13.5px] leading-relaxed text-slate-500 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:mt-5 group-hover/card:line-clamp-4 group-hover/card:text-[#1C272B]">
          &ldquo;{item.quote}&rdquo;
        </blockquote>
      </div>

      {/* Star Rating Footer */}
      <div className="flex items-center justify-between pt-3">
        <div
          className="flex items-center gap-0.5 text-[#F95E17]"
          aria-label="5 out of 5 stars"
        >
          {Array.from({ length: 5 }).map((_, starIdx) => (
            <Star
              key={starIdx}
              className="h-3.5 w-3.5 fill-[#F95E17] text-[#F95E17]"
            />
          ))}
        </div>
        <span className="text-[11px] font-medium text-slate-400 transition-colors duration-300 group-hover/card:text-slate-600">
          Verified Review
        </span>
      </div>
    </article>
  );
}

export function BlogAndTestimonialsSection() {
  const { ref: reviewsRef, isVisible } = useScrollReveal<HTMLElement>(0.08);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const isPausedRef = useRef(false);
  const offsetRef = useRef(0);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 56;

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      const track = trackRef.current;
      if (track && !isPausedRef.current) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          offsetRef.current =
            (offsetRef.current + speedPxPerSec * dt) % halfWidth;
          track.style.transform = `translate3d(-${offsetRef.current.toFixed(
            2
          )}px, 0, 0)`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleCardHover = (hovered: boolean) => {
    isPausedRef.current = hovered;
  };

  return (
    <>
      {/* Band 7: RECENT RECOVERIES GALLERY */}
      <RecentRecoveriesGallery />

      {/* Band 8: Dark #1C272B Auto-Scrolling Reviews Marquee (Equal White Cards + Expand-Down Hover) */}
      <section
        id="reviews"
        ref={reviewsRef}
        className="scroll-mt-20 relative overflow-hidden bg-[#1C272B] py-16 text-white sm:py-20"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, rgba(249,94,23,0.38) 0, transparent 42%), radial-gradient(circle at 80% 70%, rgba(29,95,214,0.42) 0, transparent 45%), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 100% 100%, 72px 72px, 72px 72px",
          }}
          aria-hidden="true"
        />

        <div
          className={`relative z-10 mx-auto max-w-6xl px-4 sm:px-6 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"
          }`}
        >
          <SectionHeader
            headingLight="CUSTOMER"
            headingBold="REVIEWS"
            subCaption="4.7★ EXPERIENCES ACROSS ST. CLOUD & CENTRAL MINNESOTA"
            align="left"
            theme="dark"
            accent="orange"
          />
        </div>

        {/* Continuous Smooth Auto-Scrolling Cards Track (Pauses only while hovering a card) */}
        <div
          style={{ transitionDelay: isVisible ? "120ms" : "0ms" }}
          className={`relative z-10 mt-10 w-full overflow-x-clip py-2 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div
            ref={trackRef}
            className="flex min-h-[280px] w-max items-start will-change-transform sm:min-h-[304px]"
          >
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                aria-hidden={dupIdx === 1}
                className="flex shrink-0 items-start gap-5 pr-5"
              >
                {TESTIMONIALS.map((item) => (
                  <ReviewCard
                    key={`${dupIdx}-${item.id}`}
                    item={item}
                    onHoverChange={handleCardHover}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
