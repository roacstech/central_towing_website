"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { SERVICES_LIST } from "@/data/centralTowingContent";
import { SectionHeader } from "@/components/SectionHeader";
import { useScrollReveal } from "@/lib/useScrollReveal";

/* -------------------------------------------------------------------------- */
/*  How it works                                                              */
/*  - Native scroll-snap does the scrolling, so touch momentum, trackpads and */
/*    keyboard behave like the platform (the old transform maths is gone).    */
/*  - Mouse drag, arrow buttons, arrow keys and #hash links are layered on.   */
/*  - Scroll position drives three things with no React re-renders:           */
/*    image parallax, the progress thumb, and the edge fades.                 */
/*  - Desktop pointers get a soft "Drag" / "View" cursor.                     */
/* -------------------------------------------------------------------------- */

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
// Lines the first card up with the page container (max-w-6xl) on wide screens
const GUTTER = "max(var(--gutter), calc((100% - 72rem) / 2 + var(--gutter)))";

const CSS = `
@keyframes svc-in { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: none; } }
.svc-in { animation: svc-in .85s cubic-bezier(.22,1,.36,1) both; }
.svc-scroller { scrollbar-width: none; -ms-overflow-style: none; }
.svc-scroller::-webkit-scrollbar { display: none; }

.svc-cursor {
  position: relative; width: 76px; height: 76px; margin: -38px 0 0 -38px;
  display: grid; place-items: center; border-radius: 9999px;
  background: rgba(28,39,43,.92); color: #fff; font-size: 13px; font-weight: 600;
  box-shadow: 0 14px 30px -12px rgba(28,39,43,.55);
  opacity: 0; transform: scale(.4);
  transition: transform .4s cubic-bezier(.22,1,.36,1), opacity .25s ease, background-color .3s ease;
}
.svc-cursor[data-mode="drag"], .svc-cursor[data-mode="view"] { opacity: 1; transform: scale(1); }
.svc-cursor[data-mode="view"] { background: #F95E17; transform: scale(1.1); }
.svc-cursor[data-pressed="true"] { transform: scale(.82); }
.svc-cursor span { position: absolute; transition: opacity .2s ease; }
.svc-cursor .svc-view { opacity: 0; }
.svc-cursor[data-mode="view"] .svc-view { opacity: 1; }
.svc-cursor[data-mode="view"] .svc-drag { opacity: 0; }

@media (prefers-reduced-motion: reduce) {
  .svc-in { animation: none; }
}
`;

const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function OurServicesSection() {
  const { ref: sectionRef, isVisible } = useScrollReveal<HTMLElement>(0.08);

  const wrapRef = useRef<HTMLDivElement | null>(null);
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const thumbRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cursorPosRef = useRef<HTMLDivElement | null>(null);
  const cursorModeRef = useRef<HTMLDivElement | null>(null);

  const drag = useRef({ active: false, moved: false, startX: 0, startScroll: 0, lastScroll: 0, lastT: 0, v: 0 });
  const dragCleanup = useRef<(() => void) | null>(null);
  const snapTimer = useRef<number | undefined>(undefined);

  const [edges, setEdges] = useState({ prev: false, next: true });
  const [dragging, setDragging] = useState(false);
  const [finePointer, setFinePointer] = useState(false);

  /* ---------------------------- scroll-driven state --------------------------- */

  const update = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const max = el.scrollWidth - el.clientWidth;
    const progress = max > 0 ? el.scrollLeft / max : 0;
    const frac = el.scrollWidth > 0 ? Math.min(1, el.clientWidth / el.scrollWidth) : 1;

    // Progress thumb: width = visible share, position = scroll progress
    const thumb = thumbRef.current;
    if (thumb) {
      thumb.style.width = `${frac * 100}%`;
      thumb.style.transform = `translate3d(${progress * (1 / frac - 1) * 100}%, 0, 0)`;
    }

    // Only re-render when an edge flips
    const prev = el.scrollLeft > 4;
    const next = el.scrollLeft < max - 4;
    setEdges((e) => (e.prev === prev && e.next === next ? e : { prev, next }));

    // Parallax: each card gets --p from -1 (left edge) to 1 (right edge)
    if (!prefersReducedMotion()) {
      const box = el.getBoundingClientRect();
      const mid = box.left + box.width / 2;
      for (const card of cardRefs.current) {
        if (!card) continue;
        const r = card.getBoundingClientRect();
        const p = Math.max(-1, Math.min(1, (r.left + r.width / 2 - mid) / (box.width / 2 + r.width / 2)));
        card.style.setProperty("--p", p.toFixed(3));
      }
    }
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    let raf = 0;
    const schedule = () => {
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          update();
        });
      }
    };

    update();
    el.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const ro = new ResizeObserver(schedule);
    ro.observe(el);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      el.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      ro.disconnect();
    };
  }, [update]);

  /* ------------------------------ #hash deep links ----------------------------- */

  useEffect(() => {
    const goToHash = (smooth: boolean) => {
      const el = scrollerRef.current;
      const id = window.location.hash.slice(1);
      if (!el || !id) return;
      const idx = SERVICES_LIST.findIndex((s) => s.id === id);
      const card = cardRefs.current[idx];
      if (idx === -1 || !card) return;
      const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
      el.scrollTo({ left: Math.max(0, card.offsetLeft - pad), behavior: smooth && !prefersReducedMotion() ? "smooth" : "auto" });
    };

    const raf = requestAnimationFrame(() => goToHash(false));
    const onHash = () => goToHash(true);
    window.addEventListener("hashchange", onHash);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  /* ------------------------------ buttons and keys ----------------------------- */

  const getStep = () => {
    const el = scrollerRef.current;
    const card = cardRefs.current[0];
    if (!el || !card) return 320;
    const gap = parseFloat(getComputedStyle(el).columnGap);
    return card.offsetWidth + (Number.isFinite(gap) ? gap : 16);
  };

  const slideBy = (dir: -1 | 1) => {
    scrollerRef.current?.scrollBy({ left: dir * getStep(), behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      slideBy(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      slideBy(1);
    }
  };

  /* ------------------------------- mouse dragging ------------------------------ */

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = scrollerRef.current;
    if (!el) return;

    dragCleanup.current?.();
    window.clearTimeout(snapTimer.current);

    const d = drag.current;
    d.active = true;
    d.moved = false;
    d.startX = e.clientX;
    d.startScroll = el.scrollLeft;
    d.lastScroll = el.scrollLeft;
    d.lastT = performance.now();
    d.v = 0;
    cursorModeRef.current?.setAttribute("data-pressed", "true");

    const onMove = (m: PointerEvent) => {
      const dx = d.startX - m.clientX;
      if (!d.moved && Math.abs(dx) > 5) {
        d.moved = true;
        setDragging(true);
        // Snap and smoothing would fight the pointer, so pause them while dragging
        el.style.scrollSnapType = "none";
        el.style.scrollBehavior = "auto";
      }
      if (!d.moved) return;
      el.scrollLeft = d.startScroll + dx;

      const now = performance.now();
      const dt = now - d.lastT;
      if (dt > 0) {
        d.v = (el.scrollLeft - d.lastScroll) / dt;
        d.lastScroll = el.scrollLeft;
        d.lastT = now;
      }
    };

    const onUp = () => {
      cleanup();
      cursorModeRef.current?.removeAttribute("data-pressed");
      d.active = false;
      if (!d.moved) return;

      setDragging(false);
      // Flick: project the release velocity, then glide to the nearest card
      const step = getStep();
      const max = el.scrollWidth - el.clientWidth;
      const projected = el.scrollLeft + d.v * 260;
      const target = Math.min(max, Math.max(0, Math.round(projected / step) * step));
      el.style.scrollBehavior = "smooth";
      el.scrollTo({ left: target });
      snapTimer.current = window.setTimeout(() => {
        el.style.scrollSnapType = "";
        el.style.scrollBehavior = "";
      }, 700);
      // Let the click that follows this mouseup be swallowed, then reset
      window.setTimeout(() => {
        d.moved = false;
      }, 0);
    };

    const cleanup = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      dragCleanup.current = null;
    };

    dragCleanup.current = cleanup;
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  };

  const onClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  useEffect(
    () => () => {
      dragCleanup.current?.();
      window.clearTimeout(snapTimer.current);
    },
    [],
  );

  /* ------------------------------ "Drag / View" cursor ------------------------------ */

  useEffect(() => {
    setFinePointer(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    const el = scrollerRef.current;
    const pos = cursorPosRef.current;
    const mode = cursorModeRef.current;
    if (!finePointer || !wrap || !el || !pos || !mode) return;

    const s = { x: 0, y: 0, tx: 0, ty: 0, raf: 0, inside: false };

    const setMode = (next: string) => {
      if (mode.dataset.mode !== next) mode.dataset.mode = next;
    };

    const tick = () => {
      s.x += (s.tx - s.x) * 0.22;
      s.y += (s.ty - s.y) * 0.22;
      pos.style.transform = `translate3d(${s.x}px, ${s.y}px, 0)`;
      s.raf = Math.abs(s.tx - s.x) + Math.abs(s.ty - s.y) > 0.1 ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = wrap.getBoundingClientRect();
      s.tx = e.clientX - r.left;
      s.ty = e.clientY - r.top;
      if (!s.inside) {
        s.inside = true;
        s.x = s.tx;
        s.y = s.ty;
      }
      const overCard = !drag.current.moved && !!(e.target as HTMLElement).closest("a");
      setMode(overCard ? "view" : "drag");
      if (!s.raf) s.raf = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      s.inside = false;
      setMode("hidden");
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      if (s.raf) cancelAnimationFrame(s.raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [finePointer]);

  /* ----------------------------------- render ---------------------------------- */

  const total = SERVICES_LIST.length;
  const arrowBtn =
    "inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-[#1C272B] transition-all duration-300 hover:border-[#F95E17] hover:bg-[#F95E17] hover:text-white active:scale-90 disabled:pointer-events-none disabled:opacity-35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F95E17]";

  return (
    <section id="services" ref={sectionRef} className="scroll-mt-20 overflow-hidden bg-white py-14 sm:py-20">
      <style>{CSS}</style>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className={`flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between ${isVisible ? "svc-in" : "opacity-0"}`}>
          <SectionHeader
            headingLight="OUR"
            headingBold="SERVICES"
            subCaption="COMPLETE LIGHT & MEDIUM-DUTY TOWING ACROSS GREATER ST. CLOUD"
            align="left"
            theme="light"
            accent="blue"
          />

          <div className="flex shrink-0 items-center gap-2">
            <button type="button" onClick={() => slideBy(-1)} disabled={!edges.prev} aria-label="Previous services" className={arrowBtn}>
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <button type="button" onClick={() => slideBy(1)} disabled={!edges.next} aria-label="Next services" className={arrowBtn}>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>

      <div ref={wrapRef} className="relative mt-4 sm:mt-6">
        <div
          ref={scrollerRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Towing services. Drag, swipe, or use the arrow keys."
          tabIndex={0}
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onClickCapture={onClickCapture}
          className={`svc-scroller relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-10 pt-4 [--gutter:1rem] sm:gap-5 sm:[--gutter:1.5rem] focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#F95E17]/50 ${
            finePointer ? "cursor-none [&_a]:cursor-none" : ""
          } ${dragging ? "select-none" : ""}`}
          style={{ paddingInline: GUTTER, scrollPaddingInline: GUTTER }}
        >
          {SERVICES_LIST.map((service, idx) => (
            <div
              key={service.id}
              id={service.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${total}`}
              style={{ animationDelay: `${idx * 70}ms` }}
              className={`w-[80vw] max-w-[340px] shrink-0 snap-start scroll-mt-24 sm:w-[320px] lg:w-[340px] ${isVisible ? "svc-in" : "opacity-0"}`}
            >
              <Link
                href={`/services/${service.slug}`}
                draggable={false}
                className={`group flex h-full flex-col rounded-[22px] border border-slate-200 bg-[#F3F5F7] p-3 transition-all duration-500 ${EASE} hover:-translate-y-1.5 hover:border-slate-300 hover:bg-white hover:shadow-[0_28px_50px_-28px_rgba(28,42,59,0.38)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F95E17]`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-200">
                  {/* Hover zoom wraps the scroll-driven parallax, so the two never fight */}
                  <div className={`h-full w-full transition-transform duration-[900ms] ${EASE} group-hover:scale-[1.06]`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={service.image}
                      alt={service.title}
                      draggable={false}
                      className="h-full w-full object-cover object-center will-change-transform"
                      style={{ transform: "translate3d(calc(var(--p, 0) * -16px), 0, 0) scale(1.12)" }}
                    />
                  </div>

                  <span
                    aria-hidden="true"
                    className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/95 text-[#1C272B] shadow-sm transition-all duration-300 group-hover:bg-[#F95E17] group-hover:text-white"
                  >
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2} />
                  </span>
                </div>

                <div className="flex flex-1 flex-col px-1.5 pb-1.5 pt-4">
                  <h3 className="font-heading text-[18px] font-bold leading-snug text-[#1C272B] transition-colors duration-300 group-hover:text-[#F95E17]">
                    {service.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-slate-600">{service.description}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[13px] font-semibold text-[#1D5FD6] transition-colors duration-300 group-hover:text-[#F95E17]">
                    <span className="relative">
                      View service details
                      <span className={`absolute -bottom-0.5 left-0 h-[1.5px] w-0 bg-[#F95E17] transition-all duration-500 ${EASE} group-hover:w-full`} />
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2.2} />
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {/* Edge fades: only show on a side that has more to scroll */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white to-transparent transition-opacity duration-500 sm:w-20 ${edges.prev ? "opacity-100" : "opacity-0"}`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent transition-opacity duration-500 sm:w-20 ${edges.next ? "opacity-100" : "opacity-0"}`}
        />

        {/* Drag / View cursor (desktop mouse only) */}
        {finePointer && (
          <div ref={cursorPosRef} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-30">
            <div ref={cursorModeRef} className="svc-cursor" data-mode="hidden">
              <span className="svc-drag">Drag</span>
              <span className="svc-view">View</span>
            </div>
          </div>
        )}
      </div>

      {/* Progress rail: thumb size = visible share, position = scroll progress */}
      <div className="mx-auto -mt-3 max-w-6xl px-4 sm:px-6">
        <div aria-hidden="true" className={`relative h-[3px] overflow-hidden rounded-full bg-slate-200 transition-opacity duration-500 ${edges.prev || edges.next ? "opacity-100" : "opacity-0"}`}>
          <div ref={thumbRef} className="absolute inset-y-0 left-0 w-1/4 rounded-full bg-[#F95E17] will-change-transform" />
        </div>
      </div>
    </section>
  );
}