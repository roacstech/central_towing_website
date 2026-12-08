"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight, Bike, Cable, Car, Check, LifeBuoy, MapPin, PhoneCall, ReceiptText,
  Siren, Truck, Wrench,
} from "lucide-react";
import { CENTRAL_TOWING_INFO } from "@/data/centralTowingContent";
import { ServiceDetailSpec } from "@/data/serviceDetailData";
import { CoverageAreaSection } from "@/components/CoverageAreaSection";
import { useScrollReveal } from "@/lib/useScrollReveal";

type Props = { service: ServiceDetailSpec };

const WHY_POINTS = [
  ["24/7 Live St. Cloud Dispatch", "Real local dispatchers answer day and night, including weekends and Minnesota holidays, so help is moving fast."],
  ["Right Truck for Every Vehicle", "From AWD crossovers and lowered sedans to Class 4–6 box trucks and motorcycles, we match the rig to your situation."],
  ["Upfront, Transparent Pricing", "Clear expectations before dispatch rolls, with zero surprise fees and direct communication from pickup to drop-off."],
];

const SECTIONS = [
  ["overview", "Overview"],
  ["included", "Included"],
  ["process", "Equipment"],
  ["why-us", "Why Us"],
  ["coverage", "Coverage"],
  ["faqs", "FAQs"],
  ["quote", "Get Quote"],
];

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F95E17]";
const H2 = "font-heading text-3xl font-bold leading-tight tracking-tight text-slate-800 sm:text-[42px]";
const WRAP = "mx-auto max-w-6xl px-4 sm:px-6";
const PRIMARY = `inline-flex items-center justify-center gap-2 rounded-full bg-[#D9480F] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_28px_-12px_rgba(249,94,23,0.7)] transition hover:-translate-y-0.5 hover:bg-[#C2410C] ${FOCUS}`;
const SECONDARY = `inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-[#F95E17] ${FOCUS}`;

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>(0.12);
  return (
    <div ref={ref} className={`transition-all duration-700 motion-reduce:transition-none ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"} ${className}`}>
      {children}
    </div>
  );
}

/** Hero visual: photo that tilts toward the cursor, with floating dispatch details. */
function HeroVisual({ service }: Props) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
  };

  return (
    <div onPointerMove={onMove} onPointerLeave={() => setTilt({ x: 0, y: 0 })} className="relative [perspective:1200px]">
      <div className="transition-transform duration-300 ease-out" style={{ transform: `rotateY(${tilt.x * 8}deg) rotateX(${tilt.y * -8}deg)` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={service.heroImage} alt={service.heroAlt} className="h-[380px] w-full rounded-b-[32px] rounded-t-[180px] object-cover shadow-[0_40px_80px_-35px_rgba(194,65,12,0.45)] sm:h-[540px] sm:rounded-t-[260px]" />
      </div>
      <div className="absolute left-2 top-1/2 flex animate-[sdFloat_5s_ease-in-out_infinite] items-center gap-3 rounded-2xl bg-white/95 p-3.5 shadow-xl motion-reduce:animate-none sm:-left-6">
        <span className="relative flex h-3 w-3">
          <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 motion-reduce:animate-none" />
          <span className="relative h-3 w-3 rounded-full bg-emerald-500" />
        </span>
        <span className="text-sm font-semibold text-slate-800">24/7 St. Cloud Dispatch</span>
      </div>
      <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-2xl bg-white/95 p-4 shadow-xl">
        <MapPin className="h-5 w-5 shrink-0 text-[#D9480F]" />
        <span className="text-sm font-medium text-slate-700">{CENTRAL_TOWING_INFO.address}</span>
      </div>
    </div>
  );
}

function Hero({ service }: Props) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FFF1E7] via-[#FFF9F5] to-white pb-16 pt-32 sm:pt-40">
      <div className={WRAP}>
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap gap-2 text-[13px] text-slate-500">
          <Link href="/" className="hover:text-[#C2410C]">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/#services" className="hover:text-[#C2410C]">Services</Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#C2410C]">{service.title}</span>
        </nav>
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="text-sm font-semibold text-[#2767C9]">{service.eyebrow}</p>
            <h1 className="mt-3 font-heading text-balance text-[38px] font-bold leading-[1.08] tracking-tight text-slate-800 sm:text-[52px]">{service.heroHeading}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">{service.heroDescription}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={CENTRAL_TOWING_INFO.phoneHref} className={PRIMARY}>
                <PhoneCall className="h-4 w-4" /> Call {CENTRAL_TOWING_INFO.phoneDisplay}
              </a>
              <Link href="/contact" className={SECONDARY}>Request Upfront Quote</Link>
            </div>
          </div>
          <HeroVisual service={service} />
        </div>
      </div>
    </section>
  );
}

function Overview({ service }: Props) {
  return (
    <section id="overview" className="scroll-mt-24 bg-white py-20 sm:py-28">
      <Reveal className={`${WRAP} grid gap-12 lg:grid-cols-2`}>
        <div className="relative self-start lg:sticky lg:top-28">
          <div aria-hidden="true" className="absolute -inset-3 -rotate-3 rounded-[36px] bg-[#FFEADB]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={service.introImage} alt={service.introAlt} className="relative aspect-[4/5] w-full rounded-[28px] object-cover" />
        </div>
        <div>
          <h2 className={H2}>{service.introHeading}</h2>
          {service.introParagraphs.map((p, i) => (
            <p key={i} className="mt-6 text-[17px] leading-[1.8] text-slate-600">{p}</p>
          ))}
          <blockquote className="mt-10 rounded-3xl bg-[#EEF5FF] p-7">
            <p className="font-heading text-xl font-semibold leading-relaxed text-slate-800">{service.introHighlight}</p>
            <footer className="mt-3 text-sm text-slate-500">Dispatched 24/7 from {CENTRAL_TOWING_INFO.address}</footer>
          </blockquote>
        </div>
      </Reveal>
    </section>
  );
}

function Included({ service }: Props) {
  const [active, setActive] = useState(0);
  return (
    <section id="included" className="scroll-mt-24 bg-[#F7F9FC] py-20 sm:py-28">
      <Reveal className={WRAP}>
        <h2 className={`${H2} max-w-2xl`}>{service.helpHeading}</h2>
        <p className="mt-4 max-w-2xl text-slate-600">{service.helpLead}</p>
        <div className="mt-10 grid gap-5 lg:grid-cols-[360px_1fr]">
          <div className="flex flex-col gap-2">
            {service.helpItems.map((item, i) => (
              <button key={item.title} type="button" aria-pressed={active === i} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}
                className={`flex items-center justify-between gap-3 rounded-2xl px-5 py-4 text-left font-semibold transition-all duration-300 ${FOCUS} ${active === i ? "bg-white text-[#C2410C] shadow-lg lg:translate-x-2" : "text-slate-600 hover:bg-white/70"}`}>
                {item.title}
                <ArrowRight className={`h-4 w-4 shrink-0 transition-opacity ${active === i ? "opacity-100" : "opacity-0"}`} />
              </button>
            ))}
          </div>
          <div className="rounded-[28px] bg-gradient-to-br from-white to-[#FFF0E6] p-8 sm:p-12">
            {service.helpItems.map((item, i) => (
              <article key={item.title} className={active === i ? "animate-[sdIn_0.5s_ease-out] motion-reduce:animate-none" : "hidden"}>
                {item.badge && <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#C2410C]">{item.badge}</span>}
                <h3 className="mt-5 font-heading text-3xl font-bold text-slate-800">{item.title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-slate-600">{item.description}</p>
                <p className="mt-8 border-t border-orange-100 pt-4 text-sm font-semibold text-slate-500">{item.footerTag}</p>
              </article>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function gearIcon(text: string) {
  if (/winch|cable/i.test(text)) return Cable;
  if (/jack|skate|wheel/i.test(text)) return LifeBuoy;
  if (/safety|strobe|light/i.test(text)) return Siren;
  if (/insur|receipt|billing|pric/i.test(text)) return ReceiptText;
  if (/truck|flatbed|rig/i.test(text)) return Truck;
  return Wrench;
}

/** Expanding panels that tour themselves and pause while the visitor explores. */
function GearBay({ specs }: { specs: ServiceDetailSpec["equipmentSpecs"] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="mt-10 flex flex-col gap-3 lg:h-[400px] lg:flex-row"
    >
      {specs.map((spec, i) => {
        const on = active === i;
        const Icon = gearIcon(`${spec.label} ${spec.heading}`);
        return (
          <div
            key={spec.label}
            onMouseEnter={() => setActive(i)}
            onClick={() => setActive(i)}
            className={`relative min-w-0 cursor-pointer overflow-hidden rounded-[28px] border p-6 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              on
                ? "border-orange-200 bg-gradient-to-br from-[#FFF4EC] via-white to-[#EAF2FF] shadow-[0_30px_60px_-30px_rgba(194,65,12,0.4)] lg:flex-[4]"
                : "border-slate-100 bg-[#F7F9FC] lg:flex-1"
            }`}
          >
            <Icon aria-hidden="true" strokeWidth={1} className={`pointer-events-none absolute -right-8 -top-8 h-56 w-56 text-[#F95E17] transition-all duration-700 ${on ? "rotate-0 opacity-15" : "rotate-45 opacity-0"}`} />
            <div className="relative flex h-full flex-col">
              <span className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-500 ${on ? "bg-[#E8500C] text-white shadow-lg" : "bg-white text-slate-600 shadow-sm"}`}>
                <Icon className="h-6 w-6" />
              </span>
              <div className="mt-6 lg:mt-auto">
                <button type="button" aria-expanded={on} onClick={() => setActive(i)} className={`text-left text-sm font-semibold text-[#2767C9] ${FOCUS}`}>
                  {spec.label}
                </button>
                <div className={`transition-all duration-500 lg:w-[420px] ${on ? "visible translate-y-0 opacity-100 delay-200" : "invisible h-0 translate-y-4 overflow-hidden opacity-0"}`}>
                  <h3 className="mt-2 font-heading text-2xl font-bold text-slate-800 sm:text-3xl">{spec.heading}</h3>
                  <p className="mt-3 leading-relaxed text-slate-600">{spec.detail}</p>
                </div>
              </div>
            </div>
            {on && (
              <span
                aria-hidden="true"
                onAnimationEnd={() => setActive((i + 1) % specs.length)}
                style={{ animationPlayState: paused ? "paused" : "running" }}
                className="absolute bottom-0 left-0 h-1 w-full origin-left animate-[sdFill_5s_linear_forwards] bg-[#F95E17] motion-reduce:animate-none"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

/** Equipment cards, then a road where the truck follows your scroll. */
function Process({ service }: Props) {
  const roadRef = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const rect = roadRef.current?.getBoundingClientRect();
      if (!rect) return;
      const p = (window.innerHeight * 0.65 - rect.top) / rect.height;
      setProgress(Math.min(1, Math.max(0, p)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="process" className="scroll-mt-24 bg-white py-20 sm:py-28">
      <div className={WRAP}>
        <h2 className={`${H2} max-w-2xl`}>{service.equipmentHeading}</h2>
        <p className="mt-4 max-w-2xl text-slate-600">{service.equipmentLead}</p>
        <Reveal>
          <GearBay key={service.title} specs={service.equipmentSpecs} />
        </Reveal>

        <ol ref={roadRef} className="relative mx-auto mt-20 max-w-2xl space-y-14 pl-16">
          <li aria-hidden="true" className="absolute bottom-0 left-4 top-0 w-1.5 rounded-full bg-slate-100">
            <span className="block w-full rounded-full bg-[#F95E17]" style={{ height: `${progress * 100}%` }} />
            <span className="absolute -left-[17px] flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg" style={{ top: `${progress * 100}%` }}>
              <Truck className="h-5 w-5 text-[#D9480F]" />
            </span>
          </li>
          {service.processSteps.map((step, i) => (
            <li key={step.step} className={`transition-opacity duration-500 ${progress >= i / service.processSteps.length ? "opacity-100" : "opacity-50"}`}>
              <p className="text-sm font-bold text-[#C2410C]">Step {step.step}</p>
              <h3 className="mt-1 font-heading text-2xl font-bold text-slate-800">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const VEHICLES = [
  ["AWD crossover", Car],
  ["Lowered sedan", Car],
  ["Box truck", Truck],
  ["Motorcycle", Bike],
] as const;
const STAGES = ["Clear expectations", "Dispatch rolls", "Pickup", "Drop-off"];

/** Live St. Cloud time with a 24-hour dial. */
function LiveClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const zone = { timeZone: "America/Chicago" } as const;
  const time = now?.toLocaleTimeString("en-US", { ...zone, hour: "numeric", minute: "2-digit" }) ?? "--:--";
  const [h, m] = (now?.toLocaleTimeString("en-GB", zone) ?? "0:0").split(":").map(Number);

  return (
    <div className="relative mx-auto flex h-40 w-40 items-center justify-center rounded-full bg-white shadow-inner">
      <div aria-hidden="true" className="absolute inset-0" style={{ transform: `rotate(${((h + m / 60) / 24) * 360}deg)` }}>
        <span className="absolute left-1/2 top-1 h-4 w-4 -translate-x-1/2 rounded-full bg-[#F95E17] ring-4 ring-orange-200" />
      </div>
      <div className="text-center">
        <p className="font-heading text-2xl font-bold tabular-nums text-slate-800">{time}</p>
        <p className="text-xs font-semibold text-emerald-700">Dispatch open</p>
      </div>
    </div>
  );
}

function VehiclePicker() {
  const [picked, setPicked] = useState(0);
  const [name, Icon] = VEHICLES[picked];
  return (
    <div className="flex h-40 flex-col justify-between">
      <div className="flex h-20 items-end justify-center border-b-2 border-dashed border-slate-300 pb-1">
        <Icon key={name} aria-hidden="true" strokeWidth={1.25} className="h-20 w-20 animate-[sdDrive_0.6s_ease-out] text-[#D9480F] motion-reduce:animate-none" />
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        {VEHICLES.map(([label], i) => (
          <button key={label} type="button" aria-pressed={picked === i} onClick={() => setPicked(i)} className={`rounded-full py-1.5 text-xs font-semibold transition ${FOCUS} ${picked === i ? "bg-[#D9480F] text-white" : "bg-white text-slate-600 hover:text-[#C2410C]"}`}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

function JobTimeline() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setStep(STAGES.length - 1);
    const timer = setInterval(() => setStep((s) => (s + 1) % STAGES.length), 1400);
    return () => clearInterval(timer);
  }, []);
  return (
    <ol className="flex h-40 flex-col justify-between">
      {STAGES.map((label, i) => (
        <li key={label} className={`flex items-center gap-3 rounded-full px-2 py-1.5 text-sm font-semibold transition-all duration-500 ${i <= step ? "translate-x-1 bg-white text-slate-800 shadow-sm" : "text-slate-400"}`}>
          <span className={`flex h-5 w-5 items-center justify-center rounded-full transition-colors ${i <= step ? "bg-emerald-500 text-white" : "bg-slate-200"}`}>
            <Check className="h-3 w-3" />
          </span>
          {label}
        </li>
      ))}
    </ol>
  );
}

function WhyUs() {
  const visuals = [<LiveClock key="a" />, <VehiclePicker key="b" />, <JobTimeline key="c" />];

  // Soft light that follows the cursor across a card
  const glow = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <section id="why-us" className="scroll-mt-24 bg-[#FFF6F0] py-20 sm:py-28">
      <Reveal className={WRAP}>
        <h2 className={`${H2} mx-auto max-w-2xl text-center`}>Built for St. Cloud Drivers &amp; Fleets</h2>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {WHY_POINTS.map(([title, text], i) => (
            <div key={title} onMouseMove={glow} className="group relative overflow-hidden rounded-[32px] border border-white bg-white/80 p-3 shadow-[0_30px_60px_-35px_rgba(194,65,12,0.4)] transition duration-500 hover:-translate-y-2">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "radial-gradient(260px circle at var(--x) var(--y), rgba(249,94,23,0.16), transparent 70%)" }} />
              <div className="relative rounded-3xl bg-gradient-to-br from-[#F4F8FF] to-[#FFF1E7] p-6">{visuals[i]}</div>
              <div className="relative p-4">
                <h3 className="font-heading text-xl font-bold text-slate-800">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function Faqs({ service }: Props) {
  const [active, setActive] = useState(0);
  const [typing, setTyping] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const faq = service.faqs[active] ?? service.faqs[0];

  useEffect(() => {
    if (!typing) return;
    const timer = setTimeout(() => setTyping(false), 600);
    return () => clearTimeout(timer);
  }, [typing, active]);

  const ask = (i: number) => {
    if (i !== active) {
      setActive(i);
      setTyping(true);
    }
    if (window.innerWidth < 1024) panelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <section id="faqs" className="scroll-mt-24 bg-gradient-to-b from-white to-[#F6F1EC] py-20 sm:py-28">
      <Reveal className={WRAP}>
        <h2 className="text-center font-heading text-3xl font-bold tracking-tight text-[#1C272B] sm:text-[44px]">{service.title} FAQs</h2>
        <p className="mt-3 text-center text-slate-600">Pick a question to see the answer.</p>

        <div className="mt-12 grid overflow-hidden rounded-[32px] border border-[#EDE6DF] bg-white shadow-[0_40px_80px_-45px_rgba(28,39,43,0.35)] lg:grid-cols-[1fr_1.15fr]">
          <div className="p-3 sm:p-5">
            {service.faqs.map((item, i) => {
              const on = active === i;
              return (
                <button key={item.question} type="button" aria-pressed={on} onClick={() => ask(i)} className={`group flex w-full items-center gap-4 rounded-2xl px-4 py-5 text-left font-semibold text-[#1C272B] transition-all duration-300 ${FOCUS} ${on ? "bg-[#F6F1EC]" : "hover:bg-slate-50"}`}>
                  <span aria-hidden="true" className={`w-1 shrink-0 self-stretch rounded-full transition-colors ${on ? "bg-[#F95E17]" : "bg-slate-100 group-hover:bg-slate-300"}`} />
                  <span className="flex-1">{item.question}</span>
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${on ? "bg-[#1C272B] text-white" : "border border-slate-200 text-slate-400 group-hover:translate-x-1"}`}>
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </button>
              );
            })}
          </div>

          <div ref={panelRef} className="flex min-h-[420px] flex-col border-t border-[#EDE6DF] bg-[#FBF9F7] lg:border-l lg:border-t-0">
            <div className="flex items-center gap-3 border-b border-[#EDE6DF] bg-white px-6 py-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1C272B] text-white">
                <Truck className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold text-[#1C272B]">Central Towing</p>
                <p className="text-xs text-slate-500">Quick answers</p>
              </div>
            </div>

            <div aria-live="polite" className="flex flex-1 flex-col gap-4 p-6">
              <p key={`q${active}`} className="max-w-[85%] animate-[sdIn_0.35s_ease-out] self-end rounded-3xl rounded-br-md bg-[#1C272B] px-5 py-3 text-[15px] font-medium text-white motion-reduce:animate-none">
                {faq?.question}
              </p>
              {typing && (
                <div aria-label="Loading answer" className="flex w-fit gap-1.5 rounded-3xl rounded-bl-md border border-[#EDE6DF] bg-white px-5 py-4">
                  {[0, 150, 300].map((delay) => (
                    <span key={delay} style={{ animationDelay: `${delay}ms` }} className="h-2 w-2 animate-bounce rounded-full bg-[#F95E17]" />
                  ))}
                </div>
              )}
              {service.faqs.map((item, i) => (
                <p key={item.question} className={i === active && !typing ? "max-w-[92%] animate-[sdIn_0.45s_ease-out] rounded-3xl rounded-bl-md border border-[#EDE6DF] bg-white px-5 py-4 leading-relaxed text-[#1C272B] shadow-sm motion-reduce:animate-none" : "hidden"}>
                  {item.answer}
                </p>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EDE6DF] bg-white px-6 py-4">
              <p className="text-sm text-slate-600">Still have a question?</p>
              <a href={CENTRAL_TOWING_INFO.phoneHref} className={`inline-flex items-center gap-2 rounded-full bg-[#1C272B] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#F95E17] ${FOCUS}`}>
                <PhoneCall className="h-4 w-4" /> {CENTRAL_TOWING_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function FinalCta({ service }: Props) {
  return (
    <section id="quote" className="scroll-mt-24 bg-white px-4 pb-32 pt-16 sm:px-6 sm:pt-24">
      <Reveal className="mx-auto max-w-6xl rounded-[36px] bg-gradient-to-br from-[#FFE7D6] via-[#FFF4EC] to-[#E8F1FF] px-6 py-16 text-center">
        <h2 className={H2}>Need {service.title} Right Now?</h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-600">Call our St. Cloud dispatch line 24/7 or request an upfront estimate online.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={CENTRAL_TOWING_INFO.phoneHref} className={PRIMARY}>
            <PhoneCall className="h-4 w-4" /> Call {CENTRAL_TOWING_INFO.phoneDisplay}
          </a>
          <Link href="/contact" className={SECONDARY}>Request a Quote</Link>
        </div>
      </Reveal>
    </section>
  );
}

/** About-page style: side dot rail plus a floating "Request a tow" pill. */
function SectionRail() {
  const [active, setActive] = useState("overview");

  useEffect(() => {
    const onScroll = () => {
      let current = "overview";
      for (const [id] of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav aria-label="Service page sections" className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-5 xl:flex">
        {SECTIONS.map(([id, label]) => {
          const on = active === id;
          return (
            <a key={id} href={`#${id}`} aria-label={`Jump to ${label}`} aria-current={on ? "location" : undefined} className={`group flex items-center gap-4 rounded-full ${FOCUS}`}>
              <span className={`rounded-full bg-white px-3 py-1 text-[13px] font-medium text-slate-800 shadow-md transition-all duration-300 ${on ? "opacity-100" : "pointer-events-none translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"}`}>
                {label}
              </span>
              <span className="flex w-2 justify-center">
                <span className={`rounded-full transition-all duration-300 ${on ? "h-7 w-[7px] bg-[#F95E17]" : "h-[7px] w-[7px] bg-slate-300 group-hover:bg-slate-400"}`} />
              </span>
            </a>
          );
        })}
      </nav>
    </>
  );
}

export function ServiceDetailPageView({ service }: Props) {
  return (
    <main className="font-inter-page overflow-x-clip bg-white">
      <style>{`@keyframes sdIn { from { opacity: 0; transform: translateY(14px); } } @keyframes sdFill { from { transform: scaleX(0); } } @keyframes sdDrive { from { opacity: 0; transform: translateX(-60px); } } @keyframes sdFloat { 50% { transform: translateY(-10px); } }`}</style>
      <Hero key={service.title} service={service} />
      <Overview service={service} />
      <Included key={`inc-${service.title}`} service={service} />
      <Process service={service} />
      <WhyUs />
      <CoverageAreaSection />
      <Faqs key={`faq-${service.title}`} service={service} />
      <FinalCta service={service} />
      <SectionRail />
    </main>
  );
}