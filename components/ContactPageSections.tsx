"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail, MapPin, Navigation, PhoneCall, Plus, Search } from "lucide-react";
import { CENTRAL_TOWING_INFO } from "@/data/centralTowingContent";
import { CONTACT_PAGE_CONTENT } from "@/data/contactPageData";
import { ContactEnquiryForm } from "@/components/ContactEnquiryForm";

/* -------------------------------------------------------------------------- */
/*  Tokens                                                                    */
/*  ink #1C272B · signal #E8500C / #F95E17 · mist #F6F7F9 · blue #2767C9      */
/*  Light surfaces everywhere; ink is used for text only.                     */
/* -------------------------------------------------------------------------- */

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F95E17]";
const WRAP = "mx-auto max-w-6xl px-4 sm:px-6";
const EASE = "ease-[cubic-bezier(.2,.8,.2,1)]";

// Restyles the existing form from outside, so its logic stays untouched
const FORM_SKIN = [
  "[&>div]:!rounded-[28px] [&>div]:!border-slate-200/70 [&>div]:!bg-white [&>div]:shadow-[0_30px_70px_-45px_rgba(28,39,43,0.35)]",
  "[&_input]:!rounded-xl [&_select]:!rounded-xl [&_textarea]:!rounded-xl",
  "[&_input]:!py-3.5 [&_select]:!py-3.5",
  "[&_input]:transition [&_select]:transition [&_textarea]:transition",
  "[&_input:not(:focus)]:!bg-[#F6F7F9] [&_select:not(:focus)]:!bg-[#F6F7F9] [&_textarea:not(:focus)]:!bg-[#F6F7F9]",
  "[&_input:focus]:!border-[#F95E17] [&_select:focus]:!border-[#F95E17] [&_textarea:focus]:!border-[#F95E17]",
  "[&_input:focus]:!shadow-[0_0_0_4px_rgba(249,94,23,0.12)] [&_select:focus]:!shadow-[0_0_0_4px_rgba(249,94,23,0.12)] [&_textarea:focus]:!shadow-[0_0_0_4px_rgba(249,94,23,0.12)]",
  "[&_button[type=submit]]:!w-full [&_button[type=submit]]:!rounded-full [&_button[type=submit]]:!bg-[#E8500C] [&_button[type=submit]]:!py-4",
  "[&_button[type=submit]]:transition [&_button[type=submit]:hover]:!bg-[#1C272B] [&_button[type=submit]:active]:scale-[0.99]",
  "[&_form>div:last-child]:!flex-col",
].join(" ");

/* Keyframes live here so no tailwind.config change is needed. */
const CSS = `
html { scroll-behavior: smooth; }
@keyframes ct-word { from { transform: translateY(112%); } to { transform: translateY(0); } }
@keyframes ct-rise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@keyframes ct-ring { 0% { transform: scale(.2); opacity: .7; } 100% { transform: scale(1); opacity: 0; } }
@keyframes ct-skel { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
.ct-word { animation: ct-word .95s cubic-bezier(.2,.8,.2,1) both; }
.ct-rise { animation: ct-rise .8s cubic-bezier(.2,.8,.2,1) both; }
.ct-ring { animation: ct-ring 3.2s cubic-bezier(.2,.6,.3,1) infinite; }
.ct-skel { background: linear-gradient(90deg,#EEF0F3 25%,#F8F9FB 50%,#EEF0F3 75%); background-size: 200% 100%; animation: ct-skel 1.6s linear infinite; }
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .ct-word, .ct-rise, .ct-ring, .ct-skel { animation: none !important; }
}
`;

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* -------------------------------------------------------------------------- */
/*  Page-level helpers                                                        */
/* -------------------------------------------------------------------------- */

/** Thin brand-coloured reading progress line at the very top of the page. */
function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px]">
      <div ref={bar} className="h-full origin-left bg-[#F95E17] will-change-transform" style={{ transform: "scaleX(0)" }} />
    </div>
  );
}

/** Slides up on phones once the hero is out of view, so the phone number is always one tap away. */
function MobileCallBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 160);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(env(safe-area-inset-bottom),12px)] pt-3 transition-all duration-500 md:hidden ${EASE} ${
        visible ? "translate-y-0 opacity-100" : "invisible translate-y-full opacity-0"
      }`}
    >
      <a
        href={CENTRAL_TOWING_INFO.phoneHref}
        className={`flex items-center justify-center gap-2.5 rounded-full bg-[#E8500C] py-4 font-heading font-bold text-white shadow-[0_18px_40px_-14px_rgba(232,80,12,0.7)] transition active:scale-[0.98] ${FOCUS}`}
      >
        <PhoneCall className="h-5 w-5" />
        Call dispatch · {CENTRAL_TOWING_INFO.phoneDisplay}
      </a>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Hero                                                                      */
/* -------------------------------------------------------------------------- */

export function ContactHeroSection() {
  const { hero } = CONTACT_PAGE_CONTENT;
  const imageRef = useRef<HTMLDivElement>(null);

  // Gentle parallax on the background photo
  useEffect(() => {
    if (reducedMotion()) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = Math.min(window.scrollY, 600);
      if (imageRef.current) imageRef.current.style.transform = `translate3d(0, ${y * 0.15}px, 0) scale(1.08)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const lead = hero.headlineLead.split(" ");
  const words = [...lead.map((w) => ({ w, accent: false })), ...hero.headlineAccent.split(" ").map((w) => ({ w, accent: true }))];

  return (
    <section className="relative isolate overflow-hidden bg-white pb-10 pt-32 text-[#1C272B] sm:pb-14 sm:pt-36">
      <div ref={imageRef} className="absolute inset-0 -z-30 will-change-transform">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={hero.image} alt={hero.imageAlt} className="h-full w-full object-cover opacity-30 saturate-50" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-gradient-to-r from-white via-white/90 to-white/60" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-white to-transparent" />

      <div className={WRAP}>
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <h1 className="font-heading text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            {words.map(({ w, accent }, i) => (
              <React.Fragment key={`${w}-${i}`}>
                <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                  <span className={`ct-word inline-block ${accent ? "text-[#E8500C]" : ""}`} style={{ animationDelay: `${0.1 + i * 0.09}s` }}>
                    {w}
                  </span>
                </span>{" "}
              </React.Fragment>
            ))}
          </h1>

      
        </div>

      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Enquiry                                                                   */
/* -------------------------------------------------------------------------- */

export function ContactEnquirySection() {
  const { enquirySection } = CONTACT_PAGE_CONTENT;
  const [copied, setCopied] = useState("");
  const [mapReady, setMapReady] = useState(false);

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      setTimeout(() => setCopied(""), 2000);
    } catch {
      setCopied("");
    }
  };

  const contacts = [
    { icon: PhoneCall, label: "24/7 dispatch", value: CENTRAL_TOWING_INFO.phoneDisplay, href: CENTRAL_TOWING_INFO.phoneHref },
    { icon: Mail, label: "Email", value: CENTRAL_TOWING_INFO.email, href: CENTRAL_TOWING_INFO.emailHref },
  ];

  return (
    <section id="enquiry-form" className="scroll-mt-24 bg-[#F6F7F9] py-16 text-[#1C272B] sm:py-24">
      <div className={WRAP}>
        <p className="text-sm font-semibold text-[#2767C9]">{enquirySection.eyebrow}</p>
        <h2 className="mt-2 max-w-2xl font-heading text-3xl font-bold tracking-tight sm:text-[40px]">{enquirySection.heading}</h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className={`flex min-w-0 flex-col ${FORM_SKIN}`}>
            <ContactEnquiryForm />
          </div>

          <aside className="flex flex-col overflow-hidden rounded-[28px] border border-slate-200/70 bg-white shadow-[0_30px_70px_-45px_rgba(28,39,43,0.35)]">
            <div className="divide-y divide-slate-100">
              {contacts.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="group flex items-center gap-4 p-4 transition-colors hover:bg-[#FAFAFB]">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF1E7] text-[#E8500C] transition duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </span>
                  <a href={href} className={`min-w-0 flex-1 ${FOCUS}`}>
                    <span className="block text-xs text-slate-500">{label}</span>
                    <span className="block break-all font-bold">{value}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copy(value)}
                    aria-label={copied === value ? `${label} copied` : `Copy ${label}`}
                    className={`relative h-10 w-10 rounded-full text-slate-500 transition hover:bg-slate-100 active:scale-90 ${FOCUS}`}
                  >
                    <Copy className={`absolute inset-0 m-auto h-4 w-4 transition duration-300 ${copied === value ? "scale-0 opacity-0" : "scale-100 opacity-100"}`} />
                    <Check className={`absolute inset-0 m-auto h-4 w-4 text-emerald-600 transition duration-300 ${copied === value ? "scale-100 opacity-100" : "scale-0 opacity-0"}`} />
                  </button>
                </div>
              ))}
            </div>

            <div className="relative min-h-[280px] flex-1 border-t border-slate-100">
              <div aria-hidden="true" className={`ct-skel absolute inset-0 transition-opacity duration-700 ${mapReady ? "opacity-0" : "opacity-100"}`} />
              <iframe
                title="Central Towing location map"
                src={enquirySection.embedMapUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                onLoad={() => setMapReady(true)}
                className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-700 ${mapReady ? "opacity-100" : "opacity-0"}`}
              />
            </div>

            <div className="border-t border-slate-100 p-5">
              <p className="flex items-start gap-2 font-semibold">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#E8500C]" />
                {CENTRAL_TOWING_INFO.address}
              </p>
              <p className="mt-2 text-sm text-slate-600">{enquirySection.locationNote}</p>
              <a
                href={CENTRAL_TOWING_INFO.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`group mt-4 flex items-center justify-center gap-2 rounded-full border border-slate-200 py-3 text-sm font-semibold transition duration-300 hover:border-[#E8500C] hover:bg-[#E8500C] hover:text-white active:scale-[0.98] ${FOCUS}`}
              >
                <Navigation className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /> Get directions
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  FAQs                                                                      */
/* -------------------------------------------------------------------------- */

function Highlight({ text, query }: { text: string; query: string }) {
  if (!query) return <>{text}</>;
  const safe = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${safe})`, "gi"));
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="rounded bg-[#F95E17]/20 px-0.5 text-inherit">
            {part}
          </mark>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        ),
      )}
    </>
  );
}

export function ContactFaqsSection() {
  const { faqs } = CONTACT_PAGE_CONTENT;
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState(faqs[0]?.id ?? "");
  const q = query.trim().toLowerCase();
  const matches = faqs.filter((f) => `${f.question} ${f.answer}`.toLowerCase().includes(q));

  return (
    <section className="bg-white py-16 text-[#1C272B] sm:py-24">
      <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_1.5fr]`}>
        <div className="self-start lg:sticky lg:top-28">
          <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-[40px]">Common Questions</h2>
          <label className="mt-6 flex items-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-3.5 transition focus-within:border-[#F95E17] focus-within:shadow-[0_0_0_4px_rgba(249,94,23,0.12)]">
            <Search className="h-4 w-4 text-[#E8500C]" />
            <input
              type="search"
              aria-label="Search questions"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions"
              className="w-full bg-transparent focus:outline-none"
            />
          </label>
          <p role="status" aria-live="polite" className="mt-3 pl-2 text-sm text-slate-500">
            {q ? `${matches.length} of ${faqs.length} questions match` : `${faqs.length} questions`}
          </p>
        </div>

        <div className="divide-y divide-slate-200/80 border-y border-slate-200/80">
          {matches.length === 0 && (
            <p role="status" className="py-6 text-slate-600">
              No matches. Call {CENTRAL_TOWING_INFO.phoneDisplay} and ask us.
            </p>
          )}
          {matches.map((faq) => {
            const open = openId === faq.id;
            return (
              <div key={faq.id} className={`px-2 transition-colors duration-500 sm:px-4 ${open ? "bg-[#FFF8F3]" : "hover:bg-[#FAFAFB]"}`}>
                <button
                  type="button"
                  id={`faq-btn-${faq.id}`}
                  aria-expanded={open}
                  aria-controls={`faq-panel-${faq.id}`}
                  onClick={() => setOpenId(open ? "" : faq.id)}
                  className={`flex w-full items-center justify-between gap-4 py-5 text-left font-semibold ${FOCUS}`}
                >
                  <span>
                    <Highlight text={faq.question} query={q} />
                  </span>
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${open ? "rotate-45 bg-[#E8500C] text-white" : "bg-[#F1F3F5] text-[#E8500C]"}`}>
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <div
                  id={`faq-panel-${faq.id}`}
                  role="region"
                  aria-labelledby={`faq-btn-${faq.id}`}
                  className={`grid transition-all duration-500 ${EASE} ${open ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-5 leading-relaxed text-slate-600">
                      <Highlight text={faq.answer} query={q} />
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Final CTA                                                                 */
/* -------------------------------------------------------------------------- */

export function ContactFinalCtaSection() {
  const { finalCta } = CONTACT_PAGE_CONTENT;
  return (
    <section className="bg-white px-4 pb-24 sm:px-6">
      <div className="relative isolate mx-auto flex max-w-6xl flex-col items-center gap-5 overflow-hidden rounded-[36px] border border-slate-200/70 bg-gradient-to-br from-[#FFF3EA] via-white to-[#EEF3FB] px-6 py-16 text-center text-[#1C272B]">
        <div aria-hidden="true" className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[620px] max-w-none -translate-x-1/2 -translate-y-1/2">
          {[0, 1.1, 2.2].map((d) => (
            <span key={d} className="ct-ring absolute inset-0 rounded-full border border-[#F95E17]/25" style={{ animationDelay: `${d}s` }} />
          ))}
        </div>

        <h2 className="max-w-2xl font-heading text-3xl font-bold tracking-tight sm:text-4xl">{finalCta.headline}</h2>
        <p className="max-w-xl text-slate-600">{finalCta.description}</p>
        <div className="mt-2 flex flex-col items-center gap-3 sm:flex-row">
          <a
            href={CENTRAL_TOWING_INFO.phoneHref}
            className={`group inline-flex items-center gap-2 rounded-full bg-[#E8500C] px-8 py-4 font-semibold text-white shadow-[0_20px_45px_-20px_rgba(232,80,12,0.9)] transition duration-300 hover:-translate-y-1 hover:bg-[#1C272B] active:scale-[0.98] ${FOCUS}`}
          >
            <PhoneCall className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-12" /> {finalCta.ctaLabel}
          </a>
          <a href="#enquiry-form" className={`rounded-full px-6 py-4 font-semibold text-slate-600 transition hover:text-[#E8500C] ${FOCUS}`}>
            Or send an enquiry
          </a>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export function ContactPageView() {
  return (
    <main className="font-inter-page overflow-x-clip">
      <style>{CSS}</style>
      <ScrollProgress />
      <ContactHeroSection />
      <ContactEnquirySection />
      <ContactFaqsSection />
      <ContactFinalCtaSection />
      <MobileCallBar />
    </main>
  );
}