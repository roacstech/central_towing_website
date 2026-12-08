"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Maximize2,
  Pause,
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

const SLIDE_MS = 6500;
const pad = (n: number) => String(n).padStart(2, "0");

export function RecentRecoveriesGallery() {
  const { ref: sectionRef, isVisible } = useScrollReveal<HTMLElement>(0.06);
  const [activeCategory, setActiveCategory] = useState<"All" | RecoveryCategory>("All");
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [paused, setPaused] = useState(false);

  // sliding tab indicator
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [pill, setPill] = useState({ left: 0, width: 0 });
  // thumbnail rail
  const railRef = useRef<HTMLDivElement>(null);
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const visibleItems =
    activeCategory === "All"
      ? RECENT_RECOVERIES
      : RECENT_RECOVERIES.filter((item) => item.category === activeCategory);

  const total = visibleItems.length;
  const current = visibleItems[activeIdx] ?? visibleItems[0] ?? null;

  const step = useCallback(
    (delta: -1 | 1) => {
      setActiveIdx((prev) => (total === 0 ? 0 : (prev + delta + total) % total));
    },
    [total]
  );

  const countFor = (cat: "All" | RecoveryCategory) =>
    cat === "All"
      ? RECENT_RECOVERIES.length
      : RECENT_RECOVERIES.filter((i) => i.category === cat).length;

  const selectCategory = (cat: "All" | RecoveryCategory) => {
    setActiveCategory(cat);
    setActiveIdx(0);
    setLightboxOpen(false);
  };

// Position the sliding pill under the active tab
useLayoutEffect(() => {
  const measure = () => {
    const el = tabRefs.current[FILTER_TABS.indexOf(activeCategory)];
    if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth });
  };
  measure();
  window.addEventListener("resize", measure);
  // re-measure once web fonts have loaded, since they change text widths
  document.fonts?.ready.then(measure);
  return () => window.removeEventListener("resize", measure);
}, [activeCategory]);

  // Keep the active thumbnail visible inside the rail (without scrolling the page)
  useEffect(() => {
    const rail = railRef.current;
    const thumb = thumbRefs.current[activeIdx];
    if (!rail || !thumb) return;
    rail.scrollTo({
      left: thumb.offsetLeft - rail.clientWidth / 2 + thumb.clientWidth / 2,
      top: thumb.offsetTop - rail.clientHeight / 2 + thumb.clientHeight / 2,
      behavior: "smooth",
    });
  }, [activeIdx, activeCategory]);

  // Keyboard controls for the fullscreen viewer
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "ArrowRight") step(1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxOpen, step]);

  const reveal = isVisible ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0";

  return (
    <>
      <style>{`
        @keyframes rr-progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes rr-fade { from { opacity: 0; transform: scale(1.04); } to { opacity: 1; transform: scale(1); } }
        @keyframes rr-rise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .rr-progress { transform-origin: left; animation: rr-progress ${SLIDE_MS}ms linear forwards; }
        .rr-fade { animation: rr-fade 900ms cubic-bezier(0.22,1,0.36,1) both; }
        .rr-rise { animation: rr-rise 600ms cubic-bezier(0.22,1,0.36,1) 150ms both; }
        .rr-rail { scrollbar-width: thin; scrollbar-color: rgba(28,39,43,0.28) transparent; }
        @media (prefers-reduced-motion: reduce) {
          .rr-progress, .rr-fade, .rr-rise { animation: none; }
        }
      `}</style>

      <section
        id="recoveries"
        ref={sectionRef}
        className="relative scroll-mt-20 overflow-hidden bg-[#F3F5F7] py-16 sm:py-24"
      >
        {/* soft ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 right-[-10%] h-[420px] w-[420px] rounded-full bg-[#F95E17]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          {/* Header + filters */}
          <div
            className={`flex flex-col gap-6 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:flex-row lg:items-end lg:justify-between ${reveal}`}
          >
            <SectionHeader
              headingLight="RECENT"
              headingBold="RECOVERIES"
              subCaption="COMPLETED TOWS & FIELD WORK ACROSS ST. CLOUD & CENTRAL MN"
              align="left"
              theme="light"
              accent="orange"
            />

  <div className="w-full lg:w-auto">
  <div
    role="tablist"
    aria-label="Filter recoveries by service"
    className="relative flex w-full items-center rounded-full border border-slate-200 bg-white p-1 shadow-sm sm:inline-flex sm:w-auto"
  >
    <span
      aria-hidden="true"
      className="absolute bottom-1 top-1 rounded-full bg-[#F95E17] shadow-[0_6px_18px_rgba(249,94,23,0.35)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{ left: pill.left, width: pill.width }}
    />
    {FILTER_TABS.map((cat, i) => {
      const active = activeCategory === cat;
      return (
        <button
          key={cat}
          ref={(el) => {
            tabRefs.current[i] = el;
          }}
          role="tab"
          aria-selected={active}
          aria-label={`${cat}, ${countFor(cat)} photos`}
          type="button"
          onClick={() => selectCategory(cat)}
          className={`relative z-10 min-w-0 flex-auto cursor-pointer whitespace-nowrap rounded-full px-1.5 py-2.5 text-center text-[11.5px] font-medium transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F95E17] sm:flex-none sm:px-4 sm:py-2 sm:text-[12.5px] ${
            active ? "text-white" : "text-slate-600 hover:text-[#1C272B]"
          }`}
        >
          {cat}
          <span
            className={`ml-1.5 hidden text-[11px] tabular-nums sm:inline ${
              active ? "text-white/80" : "text-slate-400"
            }`}
          >
            {countFor(cat)}
          </span>
        </button>
      );
    })}
  </div>
</div>
          </div>

          {/* Stage + rail */}
          {current ? (
            <div
              className={`mt-10 grid gap-3 transform-gpu transition-all delay-150 duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-4 ${reveal}`}
            >
              {/* STAGE */}
              <div
                className="group relative h-[340px] overflow-hidden rounded-2xl border border-slate-200 bg-black shadow-[0_30px_60px_-28px_rgba(28,39,43,0.45)] sm:h-[460px] lg:h-[560px]"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
              >
                {/* blurred backdrop fills any letterbox space */}
                <img
                  key={`bg-${current.id}`}
                  src={current.image}
                  alt=""
                  aria-hidden="true"
                  className="rr-fade absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl"
                />
                <div className="absolute inset-0 bg-black/30" />

                {/* sharp photo */}
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`Open full-size photo: ${current.title}`}
                  className="absolute inset-0 cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F95E17]"
                >
                  <img
                    key={current.id}
                    src={current.image}
                    alt={`${current.title} in ${current.location}`}
                    className="rr-fade h-full w-full object-contain"
                  />
                </button>

                {/* bottom info */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1012] via-[#0B1012]/70 to-transparent px-5 pb-6 pt-24 sm:px-7">
                  <div key={`cap-${current.id}`} className="rr-rise">
                    <span className="inline-flex items-center rounded-full border border-[#F95E17]/40 bg-[#F95E17]/15 px-2.5 py-1 text-[11px] font-semibold text-[#FF8A55]">
                      {current.category}
                    </span>
                    <h3 className="mt-2.5 line-clamp-2 max-w-xl font-heading text-xl font-bold leading-tight text-white sm:text-2xl">
                      {current.title}
                    </h3>
                    <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-slate-300">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#60A5FA]" />
                      {current.location}
                    </p>
                  </div>
                </div>

                {/* top-right controls */}
                <div className="absolute right-3 top-3 flex items-center gap-2">
                  {paused && (
                    <span className="flex h-8 items-center gap-1.5 rounded-full bg-black/55 px-3 text-[11px] text-white/80 backdrop-blur">
                      <Pause className="h-3 w-3" /> Paused
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="View full screen"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white backdrop-blur transition-colors hover:bg-[#F95E17]"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>

                {/* counter */}
                <div className="absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1.5 text-[12px] font-medium tabular-nums text-white backdrop-blur">
                  {pad(activeIdx + 1)}
                  <span className="text-white/45"> / {pad(total)}</span>
                </div>

                {/* arrows */}
                {total > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur transition-all hover:border-[#F95E17] hover:bg-[#F95E17] sm:opacity-0 sm:group-hover:opacity-100"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur transition-all hover:border-[#F95E17] hover:bg-[#F95E17] sm:opacity-0 sm:group-hover:opacity-100"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}

                {/* auto-advance progress */}
                {total > 1 && !lightboxOpen && (
                  <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/10">
                    <div
                      key={`${current.id}-${activeCategory}`}
                      className="rr-progress h-full bg-[#F95E17]"
                      style={{ animationPlayState: paused ? "paused" : "running" }}
                      onAnimationEnd={() => step(1)}
                    />
                  </div>
                )}
              </div>

              {/* THUMBNAIL RAIL (fixed: uniform square tiles, scrolls inside its own box) */}
              <div
                ref={railRef}
                className="rr-rail relative flex gap-2 overflow-x-auto p-1 lg:grid lg:h-[560px] lg:auto-rows-min lg:grid-cols-3 lg:content-start lg:gap-2 lg:overflow-x-hidden lg:overflow-y-auto"
              >
                {visibleItems.map((item, idx) => {
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      ref={(el) => {
                        thumbRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-label={`Show ${item.title} — ${item.location}`}
                      aria-current={active}
                      className={`relative block h-[68px] w-[92px] shrink-0 cursor-pointer overflow-hidden rounded-lg transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F95E17] lg:h-auto lg:w-full lg:shrink lg:self-start lg:aspect-square ${
                        active
                          ? "ring-2 ring-[#F95E17] ring-offset-2 ring-offset-[#F3F5F7]"
                          : "opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={item.image}
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <p className="mt-10 text-slate-500">No recoveries in this category yet.</p>
          )}
        </div>
      </section>

      {/* Fullscreen viewer */}
      {lightboxOpen && current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1012]/95 p-3 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-pop relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#141C20] shadow-2xl"
          >
            <div className="relative flex min-h-0 flex-1 items-center justify-center bg-black/60 p-2 sm:p-4">
              <img
                key={current.id}
                src={current.image}
                alt={`${current.title} — ${current.location}`}
                className="rr-fade max-h-[66dvh] w-full rounded-lg object-contain sm:max-h-[72dvh]"
              />
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close viewer"
                className="absolute right-3 top-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#1C272B]/90 text-white transition-colors hover:bg-[#F95E17]"
              >
                <X className="h-4 w-4" />
              </button>
              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#141C20]/80 text-white transition-colors hover:border-[#F95E17] hover:bg-[#F95E17]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next photo"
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
                  <span className="rounded bg-[#F95E17]/20 px-2 py-0.5 text-[11px] font-semibold text-[#FF8A55]">
                    {current.category}
                  </span>
                  <span className="flex items-center gap-1 text-[12px] text-slate-300">
                    <MapPin className="h-3 w-3 text-[#60A5FA]" />
                    {current.location}
                  </span>
                </div>
                <h3 className="mt-1 font-heading text-[15px] font-bold">{current.title}</h3>
              </div>
              <div className="flex items-center gap-4 text-[12px] text-slate-400">
                <span className="tabular-nums">
                  {pad(activeIdx + 1)} / {pad(total)}
                </span>
                <a
                  href="#quote"
                  onClick={() => setLightboxOpen(false)}
                  className="rounded-full bg-[#F95E17] px-4 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#DF4C09]"
                >
                  Request a tow
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}