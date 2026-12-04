"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Minus, PhoneCall, Plus } from "lucide-react";
import {
  ABOUT_PAGE_CONTENT,
  CENTRAL_TOWING_INFO,
  SERVICES_LIST,
} from "@/data/centralTowingContent";
import { ServiceDetailSpec } from "@/data/serviceDetailData";
import { useScrollReveal } from "@/lib/useScrollReveal";
import { CoverageAreaSection } from "@/components/CoverageAreaSection";

export function ServiceHeroSection({ service }: { service: ServiceDetailSpec }) {
  return (
    <section className="relative flex min-h-[260px] items-center overflow-hidden bg-[#17232C] pt-24 pb-10 text-[#F5F6F7] sm:min-h-[300px] sm:pt-32 sm:pb-16">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={service.heroImage}
        alt={service.heroAlt}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#17232C]/92 via-[#17232C]/82 to-[#17232C]/60"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h1 className="text-[30px] font-bold leading-[1.12] tracking-tight text-[#F5F6F7] sm:text-[48px] lg:text-[54px]">
          {service.title}
        </h1>
      </div>
    </section>
  );
}

export function ServiceIntroSection({
  service,
}: {
  service: ServiceDetailSpec;
}) {
  const { ref: introRef, isVisible: introVisible } =
    useScrollReveal<HTMLElement>(0.08);

  return (
    <section
      ref={introRef}
      className="overflow-hidden bg-white py-14 text-[#17232C] sm:py-24"
    >
      <div
        className={`mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          introVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={service.introImage}
              alt={service.introAlt}
              className="aspect-[4/3] w-full object-cover object-center"
            />
          </div>
        </div>

        <div className="space-y-5 lg:col-span-6">
          <div>
            <div className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#2767C9]">
              <span className="h-[2px] w-7 bg-[#2767C9]" />
              <span>Service Overview</span>
            </div>
            <h2 className="mt-3 text-[24px] font-bold leading-tight tracking-tight text-[#17232C] sm:text-[34px]">
              {service.introHeading}
            </h2>
          </div>

          <div className="space-y-4">
            {service.introParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-[15.5px] leading-[1.78] text-slate-600"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="rounded-lg border border-slate-200 bg-[#F5F6F7] p-4">
            <p className="text-[13.5px] font-semibold leading-relaxed text-[#17232C]">
              {service.introHighlight}
            </p>
            <div className="mt-1.5 text-[12px] text-slate-500">
              Dispatched 24/7 from {CENTRAL_TOWING_INFO.address}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceHelpSection({ service }: { service: ServiceDetailSpec }) {
  const { ref: helpRef, isVisible: helpVisible } =
    useScrollReveal<HTMLElement>(0.08);

  return (
    <section
      ref={helpRef}
      className="overflow-hidden bg-[#17232C] py-14 text-[#F5F6F7] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className={`flex flex-col justify-between gap-5 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:gap-6 lg:flex-row lg:items-end ${
            helpVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-7 opacity-0"
          }`}
        >
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#F26724]">
              <span className="h-[2px] w-7 bg-[#F26724]" />
              <span>What We Can Help With</span>
            </div>
            <h2 className="mt-3 text-[24px] font-bold leading-tight tracking-tight text-[#F5F6F7] sm:text-[36px]">
              {service.helpHeading}
            </h2>
          </div>

          <p className="max-w-md text-[14.5px] leading-relaxed text-slate-300">
            {service.helpLead}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {service.helpItems.map((item, idx) => {
            const isFeatured = idx < 2;
            const numLabel = String(idx + 1).padStart(2, "0");

            return (
              <article
                key={item.title}
                style={{
                  transitionDelay: helpVisible
                    ? `${(idx < 2 ? idx : idx - 2) * 75}ms`
                    : "0ms",
                }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-lg border border-white/15 bg-white text-[#17232C] shadow-sm transform-gpu transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(0,0,0,0.32)] ${
                  isFeatured
                    ? "p-6 sm:col-span-1 sm:p-7 lg:col-span-6"
                    : "p-6 sm:col-span-1 lg:col-span-3"
                } ${
                  helpVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
              >
                {/* Top-left flush orange indicator tab */}
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-[4px] w-7 bg-[#F26724] transition-all duration-300 ease-out group-hover:w-14"
                />

                <div>
                  <div className="text-[22px] font-bold leading-none tabular-nums text-[#F26724] sm:text-[24px]">
                    {numLabel}
                  </div>

                  {item.badge && (
                    <div className="mt-3.5">
                      <span className="inline-block rounded-full border border-slate-300 bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-600">
                        {item.badge}
                      </span>
                    </div>
                  )}

                  <h3
                    className={`font-bold leading-snug tracking-tight text-[#17232C] ${
                      isFeatured
                        ? "mt-3.5 text-[19px] sm:text-[20px]"
                        : "mt-4 text-[16.5px]"
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p
                    className={`mt-2 leading-relaxed text-slate-600 ${
                      isFeatured ? "text-[13.5px]" : "text-[13px]"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-1">
                  <span className="inline-block rounded bg-[#F26724]/12 px-2.5 py-1 text-[11px] font-semibold text-[#C84E14]">
                    {item.footerTag}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ServiceEquipmentProcessSection({
  service,
}: {
  service: ServiceDetailSpec;
}) {
  const { ref: eqRef, isVisible: eqVisible } =
    useScrollReveal<HTMLElement>(0.08);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const el = timelineRef.current;
    if (!el) return;

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const startY = vh * 0.85;
      const endY = vh * 0.34;
      const raw = (startY - rect.top) / Math.max(1, startY - endY);
      const next = Math.max(0, Math.min(1, raw));
      setScrollProgress((prev) =>
        Math.abs(prev - next) > 0.002 ? next : prev
      );
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={eqRef}
      className="overflow-hidden bg-[#F5F6F7] py-14 text-[#17232C] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className={`flex flex-col justify-between gap-5 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:gap-6 lg:flex-row lg:items-end ${
            eqVisible ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"
          }`}
        >
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#F26724]">
              <span className="h-[2px] w-7 bg-[#F26724]" />
              <span>Equipment &amp; Process</span>
            </div>
            <h2 className="mt-3 text-[24px] font-bold leading-tight tracking-tight text-[#17232C] sm:text-[36px]">
              {service.equipmentHeading}
            </h2>
          </div>

          <p className="max-w-md text-[14.5px] leading-relaxed text-slate-600">
            {service.equipmentLead}
          </p>
        </div>

        {/* 4-Step Horizontal Dispatch Workflow Timeline */}
        <div
          ref={timelineRef}
          className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4"
        >
          {service.processSteps.map((step, idx) => {
            const totalSegments = Math.max(1, service.processSteps.length - 1);
            const segmentFill = Math.max(
              0,
              Math.min(1, scrollProgress * totalSegments - idx)
            );
            const isNodeReached =
              idx === 0 || scrollProgress >= idx / totalSegments - 0.02;

            return (
              <div
                key={step.step}
                style={{
                  transitionDelay: eqVisible ? `${idx * 90}ms` : "0ms",
                }}
                className={`flex flex-col transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  eqVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
                }`}
              >
                <div>
                  <span className="inline-block rounded bg-[#F26724] px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-white">
                    STEP {step.step}
                  </span>
                </div>

                {/* Circular timeline dot + smooth scroll-driven orange connector line on desktop */}
                <div className="relative mt-4 flex items-center">
                  <span
                    aria-hidden="true"
                    className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all duration-300 ease-out ${
                      isNodeReached
                        ? "scale-110 bg-[#F26724]/25"
                        : "scale-100 bg-[#F26724]/15"
                    }`}
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-[#F26724]" />
                  </span>
                  {idx < service.processSteps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:block absolute top-1/2 left-6 h-[2px] w-[calc(100%+0.5rem)] -translate-y-1/2 overflow-hidden bg-slate-200"
                    >
                      <span
                        style={{ transform: `scaleX(${segmentFill})` }}
                        className="block h-full w-full origin-left bg-[#F26724] transform-gpu transition-transform duration-300 ease-out"
                      />
                    </span>
                  )}
                </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <h3 className="text-[15.5px] font-bold text-[#17232C]">
                  {step.title}
                </h3>
                {step.step === "01" && (
                  <a
                    href={CENTRAL_TOWING_INFO.phoneHref}
                    className="inline-flex items-center rounded bg-[#F26724] px-2 py-0.5 text-[11px] font-bold tracking-wide text-white transition-colors hover:bg-[#da5719]"
                  >
                    {CENTRAL_TOWING_INFO.phoneDisplay}
                  </a>
                )}
              </div>

              <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">
                {step.description}
              </p>
            </div>
            );
          })}
        </div>

        {/* Bottom Unified Technical Specifications White Card */}
        <div
          style={{ transitionDelay: eqVisible ? "140ms" : "0ms" }}
          className={`mt-12 overflow-hidden rounded-lg border border-slate-200 bg-white transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            eqVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="flex items-center gap-2.5 border-b border-slate-200 bg-[#FAFBFB] px-6 py-4">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-[#F26724]"
            />
            <span className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#17232C]">
              Technical Specifications &mdash; Matched Field Equipment
            </span>
          </div>

          <dl className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {service.equipmentSpecs.map((spec) => (
              <div
                key={spec.label}
                className="p-6 sm:[&:nth-child(-n+2)]:border-b sm:border-slate-200 sm:odd:border-r lg:[&:nth-child(-n+2)]:border-b-0 lg:odd:border-r-0"
              >
                <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#F26724]">
                  {spec.label}
                </dt>
                <dd className="mt-2 text-[15px] font-bold leading-snug text-[#17232C]">
                  {spec.heading}
                </dd>
                <dd className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
                  {spec.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

const SERVICE_WHY_ROW_META: Record<
  string,
  { subLabel: string; badge: string; accent: "orange" | "blue" }
> = {
  "01": {
    subLabel: "ST. CLOUD AREA",
    badge: "LOCAL DISPATCH",
    accent: "orange",
  },
  "02": {
    subLabel: "MATCHED FLEET",
    badge: "CARRIER FLEET",
    accent: "blue",
  },
  "03": {
    subLabel: "TRANSPARENT",
    badge: "DIRECT UPDATES",
    accent: "orange",
  },
};

interface DotPointerState {
  x: number;
  y: number;
  active: boolean;
}

function NavyDotsBackdrop({
  pointerPxRef,
  panelHovered,
  wakeRef,
}: {
  pointerPxRef: React.MutableRefObject<DotPointerState>;
  panelHovered: boolean;
  wakeRef: React.MutableRefObject<() => void>;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let tick = 0;
    let easedX = 0;
    let easedY = 0;
    let hoverStrength = 0;
    let initializedPos = false;

    const syncCanvasSize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!initializedPos) {
        easedX = width * 0.58;
        easedY = height * 0.42;
        initializedPos = true;
      }
    };

    const drawGridFrame = (animate: boolean) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      const pointer = pointerPxRef.current;
      if (pointer.active) {
        if (animate) {
          easedX += (pointer.x - easedX) * 0.24;
          easedY += (pointer.y - easedY) * 0.24;
          hoverStrength += (1 - hoverStrength) * 0.16;
        } else {
          easedX = pointer.x;
          easedY = pointer.y;
          hoverStrength = 1;
        }
      } else if (animate) {
        hoverStrength += (0 - hoverStrength) * 0.085;
      } else {
        hoverStrength = 0;
      }

      if (hoverStrength < 0.003) hoverStrength = 0;

      const spacing = 18;
      const cols = Math.max(1, Math.floor((width - 20) / spacing));
      const rows = Math.max(1, Math.floor((height - 20) / spacing));
      const offsetX = (width - cols * spacing) / 2;
      const offsetY = (height - rows * spacing) / 2;
      const hoverRadius = 150;

      if (animate) tick += 1;

      for (let row = 0; row <= rows; row++) {
        const by = offsetY + row * spacing;
        for (let col = 0; col <= cols; col++) {
          const bx = offsetX + col * spacing;

          if (hoverStrength === 0) {
            ctx.fillStyle = "rgba(148, 163, 184, 0.17)";
            ctx.beginPath();
            ctx.arc(bx, by, 1.1, 0, Math.PI * 2);
            ctx.fill();
            continue;
          }

          const dx = bx - easedX;
          const dy = by - easedY;
          const dist = Math.hypot(dx, dy);

          if (dist >= hoverRadius) {
            ctx.fillStyle = "rgba(148, 163, 184, 0.17)";
            ctx.beginPath();
            ctx.arc(bx, by, 1.1, 0, Math.PI * 2);
            ctx.fill();
            continue;
          }

          const t = 1 - dist / hoverRadius;
          const smoothFalloff = t * t * (3 - 2 * t);
          const intensity = smoothFalloff * hoverStrength;

          const isOrange = (col + row) % 2 === 0;
          const rgb = isOrange ? "242, 103, 36" : "59, 130, 246";
          const phaseShift = isOrange ? 0 : 1.15;
          const wave = animate
            ? 0.5 + 0.5 * Math.sin(dist * 0.115 - tick * 0.15 + phaseShift)
            : 0.75;

          let drawX = bx;
          let drawY = by;
          if (dist > 1) {
            const push = intensity * wave * 2.6;
            drawX += (dx / dist) * push;
            drawY += (dy / dist) * push;
          }

          const drawRadius = 1.1 + intensity * (1.6 + wave * 0.85);
          const dotAlpha = Math.min(0.96, 0.18 + intensity * (0.58 + wave * 0.24));

          // Soft localized halo ONLY on active hovered dots
          if (intensity > 0.16) {
            const haloR = drawRadius * 2.6;
            const haloAlpha = intensity * (0.14 + wave * 0.08);
            const grad = ctx.createRadialGradient(
              drawX,
              drawY,
              drawRadius * 0.2,
              drawX,
              drawY,
              haloR
            );
            grad.addColorStop(0, `rgba(${rgb}, ${haloAlpha.toFixed(3)})`);
            grad.addColorStop(1, `rgba(${rgb}, 0)`);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(drawX, drawY, haloR, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.fillStyle = `rgba(${rgb}, ${dotAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(drawX, drawY, drawRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const tickLoop = () => {
      drawGridFrame(true);
      const pointer = pointerPxRef.current;
      if (pointer.active || hoverStrength > 0.003) {
        rafId = window.requestAnimationFrame(tickLoop);
      } else {
        rafId = 0;
      }
    };

    wakeRef.current = () => {
      if (reducedMotion) {
        drawGridFrame(false);
        return;
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(tickLoop);
      }
    };

    syncCanvasSize();
    drawGridFrame(false);

    const ro = new ResizeObserver(() => {
      syncCanvasSize();
      drawGridFrame(false);
    });
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    return () => {
      ro.disconnect();
      wakeRef.current = () => {};
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [pointerPxRef, wakeRef]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle Cursor-Tracking Slate-Blue & Warm Orange Ambient Light Pool */}
      <div
        className={`absolute inset-0 transition-opacity duration-400 ease-out ${
          panelHovered ? "opacity-100" : "opacity-35"
        }`}
        style={{
          backgroundImage: [
            "radial-gradient(250px circle at calc(var(--pool-x, 58%) - 4%) calc(var(--pool-y, 42%) - 4%), rgba(242, 103, 36, 0.16) 0%, rgba(242, 103, 36, 0.05) 45%, rgba(15, 26, 36, 0) 75%)",
            "radial-gradient(360px circle at calc(var(--pool-x, 58%) + 5%) calc(var(--pool-y, 42%) + 5%), rgba(59, 130, 246, 0.2) 0%, rgba(37, 99, 235, 0.07) 48%, rgba(15, 26, 36, 0) 78%)",
          ].join(", "),
        }}
      />

      {/* Interactive Uniform Dot Matrix (Animates Blue & Orange Dots at Hovered Spot) */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}

export function ServiceWhyChooseSection() {
  const { ref: whyRef, isVisible: whyVisible } =
    useScrollReveal<HTMLElement>(0.1);
  const { whyChoose } = ABOUT_PAGE_CONTENT;

  const panelRef = useRef<HTMLDivElement | null>(null);
  const pointerPxRef = useRef<DotPointerState>({ x: 0, y: 0, active: false });
  const wakeDotsRef = useRef<() => void>(() => {});
  const targetGlowRef = useRef({ x: 58, y: 42 });
  const currentGlowRef = useRef({ x: 58, y: 42 });
  const glowRafRef = useRef<number>(0);
  const reducedMotionRef = useRef(false);
  const [panelHovered, setPanelHovered] = useState(false);

  const stepGlow = () => {
    const panel = panelRef.current;
    if (!panel) {
      glowRafRef.current = 0;
      return;
    }

    const current = currentGlowRef.current;
    const target = targetGlowRef.current;
    const dx = target.x - current.x;
    const dy = target.y - current.y;

    current.x += dx * 0.14;
    current.y += dy * 0.14;

    panel.style.setProperty("--pool-x", `${current.x.toFixed(2)}%`);
    panel.style.setProperty("--pool-y", `${current.y.toFixed(2)}%`);

    if (Math.hypot(dx, dy) > 0.05) {
      glowRafRef.current = window.requestAnimationFrame(stepGlow);
    } else {
      current.x = target.x;
      current.y = target.y;
      panel.style.setProperty("--pool-x", `${target.x}%`);
      panel.style.setProperty("--pool-y", `${target.y}%`);
      glowRafRef.current = 0;
    }
  };

  const kickGlowAnimation = () => {
    if (reducedMotionRef.current || glowRafRef.current) return;
    glowRafRef.current = window.requestAnimationFrame(stepGlow);
  };

  useEffect(() => {
    reducedMotionRef.current =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    return () => {
      if (glowRafRef.current) {
        window.cancelAnimationFrame(glowRafRef.current);
      }
    };
  }, []);

  const updatePointerTarget = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;
    pointerPxRef.current = { x: localX, y: localY, active: true };
    wakeDotsRef.current();

    if (reducedMotionRef.current) return;

    const rawX = (localX / rect.width) * 100;
    const rawY = (localY / rect.height) * 100;
    targetGlowRef.current = {
      x: Math.max(8, Math.min(92, rawX)),
      y: Math.max(8, Math.min(92, rawY)),
    };
    kickGlowAnimation();
  };

  const handlePanelPointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    setPanelHovered(true);
    updatePointerTarget(e);
  };

  const handlePanelPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!panelHovered) setPanelHovered(true);
    updatePointerTarget(e);
  };

  const handlePanelPointerLeave = () => {
    setPanelHovered(false);
    pointerPxRef.current.active = false;
    wakeDotsRef.current();
    targetGlowRef.current = { x: 58, y: 42 };
    kickGlowAnimation();
  };

  return (
    <section
      ref={whyRef}
      className="overflow-hidden border-t border-slate-200/80 bg-[#F4F5F4] py-14 text-[#17232C] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Deep Navy Panel with Hover-Animated Blue & Orange Dot Grid */}
          <div
            ref={panelRef}
            onPointerEnter={handlePanelPointerEnter}
            onPointerMove={handlePanelPointerMove}
            onPointerLeave={handlePanelPointerLeave}
            className={`relative flex h-full flex-col justify-center overflow-hidden rounded-[2px] border border-[#1B2A38] bg-[#0F1A24] px-6 py-9 sm:px-11 sm:py-14 lg:col-span-5 lg:px-12 lg:py-14 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              whyVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-7 opacity-0"
            }`}
          >
            <NavyDotsBackdrop
              pointerPxRef={pointerPxRef}
              panelHovered={panelHovered}
              wakeRef={wakeDotsRef}
            />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F26724]">
                <span aria-hidden="true" className="h-[2px] w-7 bg-[#F26724]" />
                <span>{whyChoose.eyebrow}</span>
              </div>

              <h2 className="mt-4 max-w-[295px] text-[28px] font-bold leading-[1.12] tracking-tight text-white sm:mt-5 sm:text-[38px] lg:text-[42px]">
                {whyChoose.heading}
              </h2>

              <p className="mt-4 max-w-[330px] text-[14px] leading-[1.65] text-slate-300/90 sm:mt-5 sm:text-[14.5px]">
                {whyChoose.lead}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-slate-400 sm:mt-10">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F26724]"
                />
                <span>St. Cloud</span>
                <span aria-hidden="true" className="text-slate-600">
                  &bull;
                </span>
                <span>24/7 Dispatch</span>
                <span aria-hidden="true" className="text-slate-600">
                  &bull;
                </span>
                <a
                  href={CENTRAL_TOWING_INFO.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {CENTRAL_TOWING_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Right Stack of 3 Crisp Light Horizontal Rows */}
          <div className="flex flex-col gap-3.5 sm:gap-5 lg:col-span-7">
            {whyChoose.items.map((item, idx) => {
              const rowMeta = SERVICE_WHY_ROW_META[item.number] ?? {
                subLabel: "CENTRAL TOWING",
                badge: "24/7 DISPATCH",
                accent: idx === 1 ? "blue" : "orange",
              };
              const isBlue = rowMeta.accent === "blue";

              return (
                <div
                  key={item.title}
                  style={{
                    transitionDelay: whyVisible ? `${idx * 90}ms` : "0ms",
                  }}
                  className={`transform-gpu transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    whyVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-7 opacity-0"
                  }`}
                >
                  <article
                    className={`group relative overflow-hidden rounded-[2px] border border-slate-200/90 bg-white px-5 py-5 sm:px-8 sm:py-7 transform-gpu transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_14px_30px_-14px_rgba(15,23,42,0.16)] motion-reduce:hover:translate-y-0 ${
                      isBlue
                        ? "hover:border-[#2563EB]/45"
                        : "hover:border-[#F26724]/45"
                    }`}
                  >
                    {/* Animated Left Accent Stripe on Hover */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-0 bottom-0 left-0 w-[3px] origin-center scale-y-0 opacity-0 transition-all duration-300 ease-out group-hover:scale-y-100 group-hover:opacity-100 ${
                        isBlue ? "bg-[#2563EB]" : "bg-[#F26724]"
                      }`}
                    />

                    {/* Subtle Surface Tint Sheen on Hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"
                      style={{
                        background: isBlue
                          ? "radial-gradient(480px circle at 10% 50%, rgba(37, 99, 235, 0.045), transparent 72%)"
                          : "radial-gradient(480px circle at 10% 50%, rgba(242, 103, 36, 0.045), transparent 72%)",
                      }}
                    />

                    <div className="relative z-10 flex flex-wrap items-start justify-between gap-y-3 sm:grid sm:grid-cols-[108px_minmax(0,1fr)_auto] sm:items-start sm:gap-x-6">
                      <div className="order-1 sm:order-1">
                        <span
                          className={`inline-block text-[24px] font-bold leading-none tracking-tight transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:scale-105 sm:text-[26px] ${
                            isBlue ? "text-[#2563EB]" : "text-[#F26724]"
                          }`}
                        >
                          {item.number}
                        </span>
                        <span className="mt-2 block text-[9.5px] font-semibold uppercase tracking-[0.09em] text-slate-400 transition-colors duration-300 group-hover:text-slate-500">
                          {rowMeta.subLabel}
                        </span>
                      </div>

                      <span
                        className={`order-2 inline-flex shrink-0 items-center rounded-[3px] bg-[#EEF3FB] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#285EA8] transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:text-white group-hover:shadow-xs sm:order-3 sm:mt-0.5 ${
                          isBlue
                            ? "group-hover:bg-[#2563EB]"
                            : "group-hover:bg-[#F26724]"
                        }`}
                      >
                        {rowMeta.badge}
                      </span>

                      <div className="order-3 w-full sm:order-2 sm:w-auto">
                        <h3
                          className={`text-[17.5px] font-bold leading-snug tracking-tight text-[#111D28] transition-colors duration-300 sm:text-[18.5px] ${
                            isBlue
                              ? "group-hover:text-[#2563EB]"
                              : "group-hover:text-[#F26724]"
                          }`}
                        >
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-[13.5px] leading-[1.6] text-slate-500 transition-colors duration-300 group-hover:text-slate-600">
                          {item.description}
                        </p>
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

export function ServiceFaqsSection({ service }: { service: ServiceDetailSpec }) {
  const { ref: faqsRef, isVisible: faqsVisible } =
    useScrollReveal<HTMLElement>(0.08);
  const [openFaqId, setOpenFaqId] = useState<string>(service.faqs[0]?.id ?? "");

  return (
    <section
      ref={faqsRef}
      className="overflow-hidden bg-[#17232C] py-14 text-[#F5F6F7] sm:py-24"
    >
      <div
        className={`mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          faqsVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        {/* Left: Service-Specific Questions */}
        <div className="lg:col-span-8">
          <div className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#F26724]">
            <span className="h-[2px] w-7 bg-[#F26724]" />
            <span>Service Questions</span>
          </div>
          <h2 className="mt-3 text-[24px] font-bold tracking-tight text-[#F5F6F7] sm:text-[34px]">
            {service.title} FAQs
          </h2>

          <div className="mt-8 border-t border-white/15">
            {service.faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="border-b border-white/15">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="text-[15.5px] font-semibold leading-snug text-[#F5F6F7] transition-colors group-hover:text-[#F26724]">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                        isOpen
                          ? "bg-[#F26724] text-white"
                          : "bg-[#2767C9] text-white group-hover:bg-[#F26724]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" strokeWidth={2.75} />
                      ) : (
                        <Plus className="h-3.5 w-3.5" strokeWidth={2.75} />
                      )}
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 pr-2 text-[14.5px] leading-relaxed text-slate-300 sm:pr-8">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Clean Service Directory Box */}
        <aside className="lg:col-span-4">
          <div className="rounded-lg border border-white/15 bg-[#1D2B36] p-6">
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2767C9]">
              All Central Towing Services
            </div>
            <ul className="mt-4 divide-y divide-white/10">
              {SERVICES_LIST.map((item) => {
                const isCurrent = item.slug === service.slug;
                return (
                  <li key={item.id}>
                    <Link
                      href={`/services/${item.slug}`}
                      className={`flex items-center justify-between py-3 text-[13.5px] transition-colors ${
                        isCurrent
                          ? "font-bold text-[#F26724]"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      <span>{item.title}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}

export function ServiceFinalCtaSection({
  service,
}: {
  service: ServiceDetailSpec;
}) {
  const { ref: ctaRef, isVisible: ctaVisible } =
    useScrollReveal<HTMLElement>(0.1);

  return (
    <section
      ref={ctaRef}
      className="overflow-hidden bg-[#F5F6F7] py-14 text-[#17232C] sm:py-20"
    >
      <div
        className={`mx-auto max-w-6xl px-4 sm:px-6 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          ctaVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <div className="flex flex-col items-start justify-between gap-7 rounded-lg border border-slate-200 bg-white p-6 sm:p-12 lg:flex-row lg:items-center lg:gap-8">
          <div className="max-w-2xl">
            <div className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#2767C9]">
              24/7 Emergency Dispatch
            </div>
            <h2 className="mt-2.5 text-[24px] font-bold leading-tight tracking-tight text-[#17232C] sm:text-[32px]">
              {service.ctaHeadline}
            </h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-slate-600 sm:text-[15px]">
              {service.ctaSubtext}
            </p>
            <div className="mt-3 text-[13px] font-medium text-slate-500">
              {CENTRAL_TOWING_INFO.address} &bull; {CENTRAL_TOWING_INFO.hours}
            </div>
          </div>

          <div className="flex w-full shrink-0 flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <a
              href={CENTRAL_TOWING_INFO.phoneHref}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#F26724] px-6 py-3.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#da5719] sm:w-auto"
            >
              <PhoneCall className="h-4 w-4" />
              <span>Call {CENTRAL_TOWING_INFO.phoneDisplay}</span>
            </a>

            <Link
              href="/#quote"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#2767C9] px-6 py-3.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#1f55a8] sm:w-auto"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceDetailPageView({
  service,
}: {
  service: ServiceDetailSpec;
}) {
  return (
    <main className="font-inter-page">
      {/* 1. Cinematic Service Hero */}
      <ServiceHeroSection service={service} />

      {/* 2. Service Introduction */}
      <ServiceIntroSection service={service} />

      {/* 3. What We Can Help With */}
      <ServiceHelpSection service={service} />

      {/* 4. Equipment & Process */}
      <ServiceEquipmentProcessSection service={service} />

      {/* 5. Why Choose Central Towing */}
      <ServiceWhyChooseSection />

      {/* 6. Service Area (Reuses Interactive US Coverage Map) */}
      <CoverageAreaSection />

      {/* 7. Service-Specific FAQs */}
      <ServiceFaqsSection service={service} />

      {/* 8. Final Call-to-Action */}
      <ServiceFinalCtaSection service={service} />
    </main>
  );
}
