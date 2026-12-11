"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, PhoneCall, Truck } from "lucide-react";
import {
  ABOUT_PAGE_CONTENT as C,
  CENTRAL_TOWING_INFO as INFO,
} from "@/data/centralTowingContent";
import { SiteNavbar } from "@/components/SiteNavbar";
import { FooterSection } from "@/components/FaqMapAndFooter";
import { useLanguage } from "@/components/LanguageProvider";

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const EASE = "cubic-bezier(0.22,1,0.36,1)";
const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Fires once when an element enters the viewport. */
function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (reduced()) {
      setInView(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/** Runs a callback on every animation frame while scrolling/resizing. */
function useScrollFrame(cb: () => void) {
  const saved = useRef(cb);
  saved.current = cb;
  useEffect(() => {
    let raf = 0;
    const run = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => saved.current());
    };
    run();
    window.addEventListener("scroll", run, { passive: true });
    window.addEventListener("resize", run);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", run);
      window.removeEventListener("resize", run);
    };
  }, []);
}

/* ------------------------------------------------------------------ */
/* Motion building blocks                                              */
/* ------------------------------------------------------------------ */

/** Headline whose words rise out of a mask, one after another. */
function RiseText({
  text,
  className = "",
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.3);
  return (
    <span ref={ref} className={`block ${className}`}>
      {text.split(" ").map((w, i) => (
        <span
          key={i}
          className="mr-[0.25em] inline-block overflow-hidden pb-[0.14em] align-bottom"
          style={{ marginBottom: "-0.14em" }}
        >
          <span
            className="ab-rise inline-block"
            style={{
              transform: inView ? "translateY(0)" : "translateY(110%)",
              transition: `transform 900ms ${EASE} ${delay + i * 70}ms`,
            }}
          >
            {w}
          </span>
        </span>
      ))}
    </span>
  );
}

/** Moves its child slowly against the scroll (parent must clip overflow). */
function Parallax({
  speed = 0.06,
  className = "",
  children,
}: {
  speed?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollFrame(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent || reduced()) return;
    const r = parent.getBoundingClientRect();
    const offset = (r.top + r.height / 2 - window.innerHeight / 2) * speed;
    el.style.transform = `translate3d(0,${offset.toFixed(1)}px,0) scale(1.18)`;
  });
  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

/** Image that opens from a soft inset mask, with built-in parallax. */
function MaskImage({
  src,
  alt,
  className = "",
  radius = 28,
  speed = 0.06,
  grayscale = false,
  children,
}: {
  src: string;
  alt: string;
  className?: string;
  radius?: number;
  speed?: number;
  grayscale?: boolean;
  children?: React.ReactNode;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.12);
  return (
    <div
      ref={ref}
      className={`ab-mask relative overflow-hidden bg-slate-200 ${className}`}
      style={{
        clipPath: inView
          ? `inset(0% 0% 0% 0% round ${radius}px)`
          : `inset(12% 7% 12% 7% round ${radius}px)`,
        opacity: inView ? 1 : 0.4,
        transition: `clip-path 1300ms ${EASE}, opacity 900ms ease`,
      }}
    >
      <Parallax speed={speed} className="absolute inset-0">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={`h-full w-full object-cover ${grayscale ? "grayscale" : ""}`}
        />
      </Parallax>
      {children}
    </div>
  );
}

/** Paragraph whose words brighten as you scroll through it. */
function ScrollText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");
  useScrollFrame(() => {
    const el = ref.current;
    if (!el) return;
    const spans = el.children;
    if (reduced()) {
      for (let i = 0; i < spans.length; i++) (spans[i] as HTMLElement).style.opacity = "1";
      return;
    }
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.25));
    const n = words.length;
    for (let i = 0; i < n; i++) {
      const w = clamp(p * (n + 6) - i);
      (spans[i] as HTMLElement).style.opacity = String(0.2 + 0.8 * w);
    }
  });
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <span key={i} className="transition-opacity duration-200">
          {w}{" "}
        </span>
      ))}
    </p>
  );
}

/** Number that counts up the first time it is seen. */
function CountUp({ value }: { value: string }) {
  const m = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const target = m ? parseFloat(m[1]) : 0;
  const decimals = m ? (m[1].split(".")[1] || "").length : 0;
  const start = target >= 1000 ? target - 45 : 0;
  const { ref, inView } = useInView<HTMLSpanElement>(0.6);
  const [n, setN] = useState(start);

  useEffect(() => {
    if (!m || !inView) return undefined;
    if (reduced()) {
      setN(target);
      return undefined;
    }
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1700);
      setN(start + (target - start) * (1 - Math.pow(1 - p, 4)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <span ref={ref} className="tabular-nums">
      {m ? n.toFixed(decimals) + m[2] : value}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Page chrome: scroll progress + section rail                         */
/* ------------------------------------------------------------------ */

const RAIL = [
  { id: "story", label: "Our story" },
  { id: "numbers", label: "By the numbers" },
  { id: "why", label: "Why us" },
  { id: "equipment", label: "Equipment" },
  { id: "commitment", label: "Commitment" },
  { id: "contact", label: "Contact" },
];

function PageChrome() {
  const bar = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("");

  useScrollFrame(() => {
    const doc = document.documentElement;
    const p = clamp(window.scrollY / Math.max(1, doc.scrollHeight - window.innerHeight));
    if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    let cur = "";
    for (const s of RAIL) {
      const el = document.getElementById(s.id);
      if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) cur = s.id;
    }
    setActive((prev) => (prev === cur ? prev : cur));
  });

  return (
    <>
      <div
        ref={bar}
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-0 bg-[#F95E17]"
      />
      <nav
        aria-label="Page sections"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3.5 xl:flex"
      >
        {RAIL.map((s) => {
          const on = active === s.id;
          return (
            <a key={s.id} href={`#${s.id}`} className="group flex items-center gap-3" aria-label={s.label}>
              <span
                className={`rounded-full bg-white px-2.5 py-1 text-[12px] font-medium text-[#1C272B] shadow-sm transition-all duration-300 ${
                  on ? "translate-x-0 opacity-100" : "translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                {s.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-500 ${
                  on ? "h-6 w-1.5 bg-[#F95E17]" : "h-1.5 w-1.5 bg-slate-300 group-hover:bg-slate-500"
                }`}
              />
            </a>
          );
        })}
      </nav>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

const WRAP = "mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12";
const H2 = "font-heading text-4xl font-bold leading-[1.05] tracking-tight text-[#1C272B] sm:text-5xl";

function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-32 h-[520px] w-[520px] rounded-full bg-[#F95E17]/[0.07] blur-3xl"
      />
      <div className={`${WRAP} relative`}>
        <h1 className="font-heading text-[clamp(3.2rem,8vw,8rem)] font-bold leading-[0.92] tracking-tight text-[#1C272B]">
          <RiseText text={C.hero.headline} />
          <RiseText text={INFO.businessName} delay={150} className="font-light text-slate-400" />
        </h1>
        <div className="mt-8 max-w-xl">
          {/* <p className="flex items-center gap-2 text-[13.5px] font-medium text-slate-500">
            <span className="relative flex h-2 w-2">
              <span className="ab-ping absolute inset-0 rounded-full bg-emerald-500" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Dispatch is open around the clock
          </p> */}
          <p className="mt-3 text-[17px] leading-relaxed text-slate-600">
            Local towing and roadside help for {INFO.regionLabel}, run from our own yard since {INFO.operatingSince}.
          </p>
        </div>

        <MaskImage
          src="/images/about-central-towing.jpg"
          alt={C.hero.alt}
          radius={32}
          speed={0.05}
          className="mt-12 h-[360px] shadow-[0_40px_80px_-40px_rgba(28,39,43,0.45)] sm:mt-16 sm:h-[560px]"
        >
          <div className="absolute inset-x-4 bottom-4 z-10 flex flex-wrap items-end justify-between gap-3 sm:inset-x-6 sm:bottom-6">
            <div className="flex items-center gap-3 rounded-2xl bg-white/90 px-4 py-3 shadow-lg backdrop-blur">
              <MapPin className="h-4 w-4 text-[#F95E17]" />
              <div>
                <p className="text-[11.5px] text-slate-500">Dispatch yard</p>
                <p className="text-[13.5px] font-semibold text-[#1C272B]">{INFO.address}</p>
              </div>
            </div>
            <div className="hidden rounded-2xl bg-white/90 px-4 py-3 shadow-lg backdrop-blur sm:block">
              <p className="text-[11.5px] text-slate-500">{C.stats[1].label}</p>
              <p className="text-[13.5px] font-semibold text-[#1C272B]">{C.stats[1].value} out of 5</p>
            </div>
          </div>
        </MaskImage>
      </div>
    </section>
  );
}

const ES_STORY = {
  heading: "Construido Alrededor de Ayuda Tranquila y Confiable Cuando Más Lo Necesitas",
  paragraphs: [
    "El propietario Mustafe Abdulahi comenzó Central Towing desde su hogar con una sola grúa en 2023, haciendo crecer el negocio a tres grúas para su apertura el 21 de julio en 1136 Kuhn Drive en el sur de St. Cloud. Abierto 24/7 en St. Cloud, Sartell, Sauk Rapids y comunidades cercanas, Central Towing ofrece asistencia vial, grúa ligera para autos y SUVs, grúa para motocicletas, recuperación de accidentes y rescate con cable para vehículos atascados en nieve y lodo.",
    "La apertura de Central Towing marca el tercer negocio de Abdulahi en St. Cloud, junto con Jijiga Restaurant y Samatar Wireless. \"Estoy muy emocionado por esta gran oportunidad y lugar, que tiene todo lo que una empresa de grúas necesita\", dijo Abdulahi, señalando que se sintió atraído al remolque para servir a conductores de toda la comunidad. A medida que el negocio crece, también planea agregar un taller mecánico en el sitio.",
    "Aunque muchas personas tienen una percepción negativa de las empresas de grúas, Abdulahi ve el lado positivo de ayudar a otros en días difíciles cuando quedan varados o sufren un accidente. Central Towing prioriza tiempos de espera cortos y a menudo lleva botellas de agua fría para atender a sus clientes.",
  ],
  founderQuote:
    "Hay una percepción de que somos los malos de las grúas, pero cuando nos necesitas, podemos ayudarte y alegrarte el día.",
};

function Story() {
  const { lang } = useLanguage();
  const isEs = lang === "es";
  const s = C.story;
  const { ref: qRef, inView: qIn } = useInView<HTMLQuoteElement>(0.3);
  return (
    <section id="story" className="scroll-mt-24 py-20 sm:py-28">
      <div className={WRAP}>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="self-start lg:sticky lg:top-28 lg:col-span-5">
            <MaskImage src="/images/about-story-truck.jpg" alt="Central Towing flatbed truck" className="aspect-[4/5] w-full" speed={0.04} />
            <p className="mt-4 text-[13px] text-slate-500">{s.founderLabel}</p>
          </div>

          <div className="lg:col-span-7">
            <h2 className={H2}>
              <RiseText text={isEs ? ES_STORY.heading : s.heading} />
            </h2>
            <div className="mt-10 space-y-7">
              {(isEs ? ES_STORY.paragraphs : s.paragraphs).map((p, i) => (
                <ScrollText key={i} text={p} className="max-w-[66ch] text-[17px] leading-[1.75] text-[#1C272B] sm:text-[18px]" />
              ))}
            </div>

            <blockquote
              ref={qRef}
              className="relative mt-12 pl-7 sm:pl-9"
            >
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 top-0 w-[3px] origin-top rounded-full bg-[#F95E17]"
                style={{
                  transform: qIn ? "scaleY(1)" : "scaleY(0)",
                  transition: `transform 1200ms ${EASE}`,
                }}
              />
              <p className="font-heading text-[20px] font-medium leading-[1.5] text-[#1C272B] sm:text-[23px]">
                {isEs ? ES_STORY.founderQuote : s.founderQuote}
              </p>
              <footer className="mt-4 text-[13.5px] font-medium text-slate-500">{s.founderLabel}</footer>
            </blockquote>
          </div>
        </div>

      </div>
    </section>
  );
}

function Numbers() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25);
  return (
    <section id="numbers" className="scroll-mt-24 py-12 sm:py-16">
      <div className={WRAP}>
        <div ref={ref}>
          <div
            aria-hidden="true"
            className="h-px origin-left bg-slate-300"
            style={{ transform: inView ? "scaleX(1)" : "scaleX(0)", transition: `transform 1400ms ${EASE}` }}
          />
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {C.stats.map((st, i) => (
              <div
                key={st.id}
                className={`py-10 pr-4 sm:py-14 ${i % 2 === 1 ? "pl-5 sm:pl-8" : ""} ${
                  i > 0 ? "lg:border-l lg:border-slate-200 lg:pl-8" : ""
                } ${i % 2 === 1 ? "border-l border-slate-200 lg:border-l" : ""}`}
              >
                <dd className="font-heading text-[clamp(2.4rem,6vw,4.4rem)] font-bold leading-none tracking-tight text-[#1C272B]">
                  <CountUp value={st.value} />
                </dd>
                <dt className="mt-3 text-[15px] font-semibold text-[#1C272B]">{st.label}</dt>
                <dd className="mt-1 text-[13.5px] text-slate-500">{st.detail}</dd>
              </div>
            ))}
          </dl>
          <div aria-hidden="true" className="h-px bg-slate-300" />
        </div>
      </div>
    </section>
  );
}

function Why() {
  const w = C.whyChoose;
  const [active, setActive] = useState(0);
  return (
    <section id="why" className="scroll-mt-24 py-20 sm:py-28">
      <div className={WRAP}>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className={`${H2} lg:col-span-7`}>
            <RiseText text={w.heading} />
          </h2>
          <p className="max-w-md text-[16px] leading-relaxed text-slate-600 lg:col-span-5 lg:justify-self-end">{w.lead}</p>
        </div>

        <div className="mt-12 flex flex-col gap-3 lg:h-[520px] lg:flex-row">
          {w.items.map((it, i) => {
            const on = active === i;
            return (
              <button
                key={it.number}
                type="button"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                aria-expanded={on}
                className={`group relative cursor-pointer overflow-hidden rounded-3xl bg-slate-200 text-left transition-[flex,height] duration-[800ms] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F95E17] lg:h-auto ${
                  on ? "h-[360px] lg:flex-[3]" : "h-[96px] lg:flex-1"
                }`}
                style={{ transitionTimingFunction: EASE }}
              >
                <img
                  src={it.image}
                  alt={it.alt}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-[900ms] ${
                    on ? "scale-100 grayscale-0" : "scale-110 grayscale"
                  }`}
                />
                <span className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/95 p-4 shadow-lg backdrop-blur sm:inset-x-4 sm:bottom-4 sm:p-5">
                  <span className="block truncate font-heading text-[16px] font-bold text-[#1C272B] sm:text-[18px]">
                    {it.title}
                  </span>
                  <span
                    className="grid transition-[grid-template-rows,opacity] duration-700"
                    style={{ gridTemplateRows: on ? "1fr" : "0fr", opacity: on ? 1 : 0 }}
                  >
                    <span className="overflow-hidden">
                      <span className="mt-2 block text-[14px] leading-relaxed text-slate-600">{it.description}</span>
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Equipment() {
  const e = C.equipment;
  const [idx, setIdx] = useState(0);
  return (
    <section id="equipment" className="scroll-mt-24 py-20 sm:py-28">
      <div className={WRAP}>
        <div className="max-w-3xl">
          <h2 className={H2}>
            <RiseText text={e.heading} />
          </h2>
          <p className="mt-6 max-w-2xl text-[16.5px] leading-relaxed text-slate-600">{e.lead}</p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <ul className="lg:col-span-5" role="tablist" aria-label="Equipment">
            {e.items.map((it, i) => {
              const on = idx === i;
              return (
                <li key={it.id} className="relative border-b border-slate-200 last:border-b-0">
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 top-0 w-[3px] origin-top rounded-full bg-[#F95E17] transition-transform duration-700"
                    style={{ transform: on ? "scaleY(1)" : "scaleY(0)", transitionTimingFunction: EASE }}
                  />
                  <button
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setIdx(i)}
                    className="w-full cursor-pointer py-5 pl-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F95E17]"
                  >
                    <span
                      className={`block font-heading text-[19px] font-bold transition-colors duration-300 sm:text-[21px] ${
                        on ? "text-[#1C272B]" : "text-slate-400 hover:text-slate-600"
                      }`}
                    >
                      {it.title}
                    </span>
                    <span
                      className="grid transition-[grid-template-rows,opacity] duration-700"
                      style={{ gridTemplateRows: on ? "1fr" : "0fr", opacity: on ? 1 : 0 }}
                    >
                      <span className="overflow-hidden">
                        <span className="mt-2 block text-[13.5px] font-semibold text-[#F95E17]">{it.spec}</span>
                        <span className="mt-2 block text-[15px] leading-relaxed text-slate-600">{it.description}</span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-200 shadow-[0_30px_60px_-34px_rgba(28,39,43,0.45)] lg:col-span-7 lg:aspect-auto lg:min-h-[480px]">
            {e.items.map((it, i) => {
              const on = idx === i;
              return (
                <img
                  key={it.id}
                  src={it.image}
                  alt={it.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{
                    opacity: on ? 1 : 0,
                    clipPath: on ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 0% 100%)",
                    transform: on ? "scale(1)" : "scale(1.08)",
                    transition: `clip-path 1000ms ${EASE}, opacity 600ms ease, transform 1400ms ${EASE}`,
                    zIndex: on ? 2 : 1,
                  }}
                />
              );
            })}
            <span className="absolute left-4 top-4 z-10 rounded-full bg-white/90 px-3.5 py-1.5 text-[12.5px] font-semibold text-[#1C272B] shadow backdrop-blur">
              {e.items[idx].spec}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Commitment() {
  const m = C.commitment;
  const { ref, inView } = useInView<HTMLDivElement>(0.25);
  return (
    <section id="commitment" className="scroll-mt-24 py-20 sm:py-28">
      <div className={WRAP}>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <MaskImage src={m.image} alt={m.alt} className="aspect-[4/5] w-full lg:col-span-5" speed={0.05} />
          <div className="lg:col-span-7">
            <h2 className={H2}>
              <RiseText text={m.headline} />
            </h2>
            <div ref={ref} className="mt-10">
              {m.pillars.map((p, i) => (
                <div key={p.number} className="relative py-7">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px origin-left bg-slate-300"
                    style={{
                      transform: inView ? "scaleX(1)" : "scaleX(0)",
                      transition: `transform 1200ms ${EASE} ${i * 180}ms`,
                    }}
                  />
                  <div
                    style={{
                      opacity: inView ? 1 : 0,
                      transform: inView ? "translateY(0)" : "translateY(12px)",
                      transition: `opacity 800ms ease ${300 + i * 180}ms, transform 800ms ${EASE} ${300 + i * 180}ms`,
                    }}
                  >
                    <h3 className="font-heading text-[20px] font-bold text-[#1C272B]">{p.title}</h3>
                    <p className="mt-2 max-w-lg text-[15.5px] leading-relaxed text-slate-600">{p.detail}</p>
                  </div>
                </div>
              ))}
              <div aria-hidden="true" className="h-px bg-slate-300" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { lang } = useLanguage();
  const isEs = lang === "es";
  const f = C.finalCta;

  return (
    <section id="contact" className="scroll-mt-24 px-4 pb-24 pt-12 sm:px-6 sm:pb-32">
      <div
        className="group/road relative mx-auto max-w-6xl overflow-hidden rounded-[22px] border border-slate-200 bg-white px-6 pb-28 pt-14 shadow-[0_24px_60px_-24px_rgba(28,39,43,0.18)] sm:px-14 sm:pt-20"
      >
        <h2 className="max-w-3xl font-heading text-4xl font-bold leading-[1.05] tracking-tight text-[#1C272B] sm:text-6xl">
          <RiseText text={isEs ? "¿Necesitas Asistencia Vial o una Cotización Ahora Mismo?" : f.headline} />
        </h2>
        <p className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-slate-600">{f.subtext}</p>

        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href={INFO.phoneHref}
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#1C272B] px-7 py-4 text-[15px] font-semibold text-white transition-all duration-300 hover:bg-[#F95E17] hover:shadow-[0_18px_34px_-14px_rgba(249,94,23,0.6)]"
          >
            <PhoneCall className="h-4 w-4" />
            {f.primaryCta}
          </a>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-4 text-[15px] font-semibold text-[#1C272B] transition-colors duration-300 hover:border-[#1C272B]"
          >
            {f.secondaryCta}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Road + seamless looping tow truck towing car */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 overflow-hidden">
          <div className="ab-tow-drive absolute bottom-[30px] left-0 group-hover/road:[animation-play-state:paused]">
            <svg
              viewBox="0 0 180 54"
              className="ab-tow-bounce h-11 w-auto sm:h-12"
              fill="none"
              stroke="#ff6219"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Towed Sedan (tilted slightly up onto the wheel-lift) */}
              <g transform="rotate(-7 24 41)">
                <path d="M10 38h7.5M29.5 38h23.5M64.5 38h6.5c1.5 0 2.5-1 2.5-2.5v-3.8c0-1.4-.9-2.5-2.3-2.9l-9.2-2.3-8.5-7.8c-1.4-1.2-3.2-1.9-5.1-1.9H30c-2.2 0-4.3.9-5.8 2.5l-6.7 7.2-6.5 1.5c-1.4.4-2.3 1.6-2.3 3v3c0 1.4 1.1 2.5 2.5 2.5Z" />
                <path d="M25.5 26.5l5.5-5.5h15.5l6.5 5.5H25.5Z" strokeWidth="1.5" />
                <line x1="39.5" y1="21" x2="39.5" y2="26.5" strokeWidth="1.4" />
                <circle cx="23.5" cy="39" r="5.5" fill="#ffffff" />
                <circle cx="23.5" cy="39" r="2" strokeWidth="1.4" />
                <circle cx="58.5" cy="39" r="5.5" fill="#ffffff" />
                <circle cx="58.5" cy="39" r="2" strokeWidth="1.4" />
              </g>

              {/* Wheel-Lift Stinger & Wrecker Boom */}
              <path d="M62 41h24v-3" strokeWidth="2" />
              <path d="M84 36l16-19h4l-7 19" strokeWidth="1.8" />
              <line x1="88" y1="31" x2="72" y2="36" strokeWidth="1.5" />

              {/* Tow Truck Body & Cab */}
              <path d="M86 39h13.5M112.5 39h33.5M159 39h7c1.6 0 2.8-1.2 2.8-2.8v-5.5c0-1.5-.9-2.8-2.3-3.3l-9.5-3.4-5.5-9.8c-.9-1.5-2.5-2.4-4.2-2.4H125c-1.4 0-2.5 1.1-2.5 2.5v22.2" />
              {/* Wrecker Rear Bed */}
              <path d="M86 39v-8.5c0-1.1.9-2 2-2h34.5" />
              {/* Cab Window & Door */}
              <path d="M127.5 15.5h17.5l4.5 8.5h-22v-8.5Z" strokeWidth="1.5" />
              {/* Roof Lightbar */}
              <rect x="129" y="8.5" width="11" height="3.2" rx="1.2" fill="#ff6219" stroke="none" />
              {/* Truck Wheels */}
              <circle cx="106" cy="40.5" r="6.2" fill="#ffffff" />
              <circle cx="106" cy="40.5" r="2.3" strokeWidth="1.5" />
              <circle cx="152.5" cy="40.5" r="6.2" fill="#ffffff" />
              <circle cx="152.5" cy="40.5" r="2.3" strokeWidth="1.5" />
            </svg>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-8 bg-[#edf2f7]" />
          <div
            className="ab-road absolute inset-x-0 bottom-[14px] h-[2px]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, #8496ac 0 18px, transparent 18px 34px)",
            }}
          />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  return (
    <>
      <SiteNavbar />
      <main className="relative overflow-x-clip bg-[#F4F5F7] text-[#1C272B]">
      <style>{`
        @keyframes ab-ping { 0% { transform: scale(1); opacity: .6; } 100% { transform: scale(2.8); opacity: 0; } }
        @keyframes ab-road { from { background-position: 0 0; } to { background-position: -34px 0; } }
        @keyframes ab-tow-drive { 0% { left: -140px; } 100% { left: 100%; } }
        @keyframes ab-tow-bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2px); } }
        .ab-ping { animation: ab-ping 2.4s ease-out infinite; }
        .ab-road { animation: ab-road 1.2s linear infinite; }
        .ab-tow-drive { animation: ab-tow-drive 9s linear infinite; }
        .ab-tow-bounce { animation: ab-tow-bounce 0.55s ease-in-out infinite; }
        @media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }
        @media (prefers-reduced-motion: reduce) {
          .ab-ping, .ab-road, .ab-tow-drive, .ab-tow-bounce { animation: none; }
          .ab-rise, .ab-mask, .ab-mask * { transition: none !important; }
        }
      `}</style>

      <PageChrome />
      <Hero />
      <Story />
      <Numbers />
      <Why />
      <Equipment />
      <Commitment />
      <Contact />
      </main>
      <FooterSection />
    </>
  );
}