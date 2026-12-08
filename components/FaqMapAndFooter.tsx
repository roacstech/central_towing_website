"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Plus,
  PhoneCall,
} from "lucide-react";
import {
  CENTRAL_TOWING_INFO,
  FAQS_LIST,
} from "@/data/centralTowingContent";
import { SectionHeader } from "@/components/SectionHeader";
import { useScrollReveal } from "@/lib/useScrollReveal";

export function FaqSection() {
  const { ref: faqsRef, isVisible: faqsVisible } =
    useScrollReveal<HTMLElement>(0.08);

  const [activeId, setActiveId] = useState<string>(FAQS_LIST[0]?.id ?? "");
  const activeIdx = Math.max(
    FAQS_LIST.findIndex((f) => f.id === activeId),
    0
  );
  const activeFaq = FAQS_LIST[activeIdx];

  return (
    <section
      id="faqs"
      ref={faqsRef}
      className="relative overflow-hidden bg-[#F7F8FA] py-16 sm:py-24"
    >
      <style>{`
        @keyframes faq-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
        @keyframes faq-ping { 0% { transform: scale(1); opacity: .5; } 100% { transform: scale(2.4); opacity: 0; } }
        .faq-rise { animation: faq-rise 650ms cubic-bezier(0.22,1,0.36,1) both; }
        .faq-ping { animation: faq-ping 2.4s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) { .faq-rise, .faq-ping { animation: none; } }
      `}</style>

      {/* quiet architectural backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[420px] rounded-full border border-slate-200/80"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16">
        {/* LEFT: question index */}
        <div
          className={`transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:col-span-6 ${
            faqsVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <SectionHeader
            headingLight="FREQUENTLY ASKED"
            headingBold="QUESTIONS"
            subCaption="ANSWERS FROM CENTRALTOWING.NET — DISPATCH, VEHICLES & PRICING"
            align="left"
            theme="light"
            accent="orange"
          />

          <ul className="mt-8 border-t border-slate-200">
            {FAQS_LIST.map((faq, idx) => {
              const isActive = faq.id === activeId;
              return (
                <li
                  key={faq.id}
                  style={{ transitionDelay: faqsVisible ? `${160 + idx * 70}ms` : "0ms" }}
                  className={`relative border-b border-slate-200 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    faqsVisible ? "translate-x-0 opacity-100" : "-translate-x-5 opacity-0"
                  }`}
                >
                  {/* active marker */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-y-0 left-0 w-[3px] origin-top bg-[#F95E17] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? "scale-y-100" : "scale-y-0"
                    }`}
                  />

                  <button
                    type="button"
                    id={`faq-q-${faq.id}`}
                    aria-expanded={isActive}
                    aria-controls={`faq-a-${faq.id}`}
                    onClick={() => setActiveId(faq.id)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-5 py-5 pl-5 pr-1 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F95E17] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F8FA]"
                  >
                    <span
                      className={`font-heading text-[16.5px] font-semibold leading-snug transition-all duration-300 sm:text-[18px] ${
                        isActive
                          ? "translate-x-1 text-[#1C272B]"
                          : "text-slate-500 group-hover:translate-x-1 group-hover:text-[#1C272B]"
                      }`}
                    >
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive
                          ? "rotate-[135deg] border-[#1C272B] bg-[#1C272B] text-white"
                          : "border-slate-300 bg-white text-slate-500 group-hover:border-[#1C272B] group-hover:text-[#1C272B]"
                      }`}
                    >
                      <Plus className="h-4 w-4" strokeWidth={2.25} />
                    </span>
                  </button>

                  {/* Mobile / tablet: answer opens inline (desktop shows it on the photo) */}
                  <div
                    id={`faq-a-${faq.id}`}
                    role="region"
                    aria-labelledby={`faq-q-${faq.id}`}
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
                      isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 pl-5 pr-2 text-[15px] leading-relaxed text-slate-600">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <p className="mt-7 flex flex-wrap items-center gap-x-2 text-[15px] text-slate-500">
            Still have questions?
            <Link
              href="/contact"
              className="group inline-flex items-center gap-1 font-semibold text-[#1C272B] transition-colors hover:text-[#F95E17]"
            >
              <span className="border-b border-[#1C272B]/30 pb-px transition-colors group-hover:border-[#F95E17]">
                Talk to dispatch
              </span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </p>
        </div>

        {/* RIGHT: full photo + answer card that overlaps its bottom edge */}
        <div
          style={{ transitionDelay: faqsVisible ? "180ms" : "0ms" }}
          className={`transform-gpu transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] lg:col-span-6 ${
            faqsVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="mx-auto w-full max-w-[560px] lg:ml-auto lg:mr-0">
            {/* Photo keeps its natural 4:3 frame, so nothing is cropped or zoomed */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-slate-200 shadow-[0_40px_70px_-35px_rgba(28,39,43,0.55)] ring-1 ring-black/5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/faq-roadside-support.jpg"
                alt="Central Towing operator standing in front of Central Towing truck"
                className="h-full w-full object-cover object-center"
              />

              {/* dispatch pill */}
              <a
                href={CENTRAL_TOWING_INFO.phoneHref}
                className="absolute left-4 top-4 inline-flex items-center gap-2.5 rounded-full border border-white/40 bg-white/85 py-1.5 pl-3 pr-3.5 text-[12.5px] font-semibold text-[#1C272B] shadow-sm backdrop-blur-md transition-colors hover:bg-white sm:left-5 sm:top-5"
              >
                <span className="relative flex h-2 w-2">
                  <span className="faq-ping absolute inset-0 rounded-full bg-[#F95E17]" />
                  <span className="relative h-2 w-2 rounded-full bg-[#F95E17]" />
                </span>
                <span>Dispatch 24/7</span>
                <span className="hidden items-center gap-1 border-l border-slate-300 pl-2.5 text-slate-600 sm:flex">
                  <PhoneCall className="h-3 w-3" />
                  {CENTRAL_TOWING_INFO.phoneDisplay}
                </span>
              </a>
            </div>

            {/* answer card (desktop): overlaps only the bottom edge of the photo */}
            {activeFaq && (
              <div className="relative z-10 -mt-12 mx-5 hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_24px_44px_-24px_rgba(15,23,42,0.45)] lg:block">
                <div key={activeFaq.id} className="faq-rise">
                  <div className="flex items-center gap-2 text-[12px] font-medium text-slate-500">
                    <span className="h-px w-6 bg-[#F95E17]" />
                    Answer
                  </div>
                  <h3 className="mt-2 font-heading text-[16px] font-bold leading-snug text-[#1C272B]">
                    {activeFaq.question}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">
                    {activeFaq.answer}
                  </p>
                </div>

                {/* position indicator */}
                <div className="mt-5 flex gap-1.5" aria-hidden="true">
                  {FAQS_LIST.map((f, i) => (
                    <span
                      key={f.id}
                      className={`h-[3px] rounded-full transition-all duration-500 ${
                        i === activeIdx ? "w-8 bg-[#F95E17]" : "w-3 bg-slate-300"
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const GOOGLE_LINK = "https://share.google/PhzWqEyQr61Nuvoj5";

const SERVICE_LINKS: Array<[string, string]> = [
  ["/services/light-duty-towing", "Light-Duty Towing"],
  ["/services/medium-duty-towing", "Medium-Duty Towing"],
  ["/services/accident-recovery", "Accident Recovery & Winch-Outs"],
  ["/services/jump-starts-tire-changes", "Jump-Starts & Tire Changes"],
  ["/services/lockouts-fuel-delivery", "Lockouts & Fuel Delivery"],
  ["/services/motorcycle-towing", "Motorcycle Towing"],
];

const COMPANY_LINKS: Array<[string, string]> = [
  ["/about", "About"],
  ["/#coverage", "Service Area"],
  ["/contact", "Contact"],
  ["/#faqs", "FAQ"],
  ["/privacy-policy", "Privacy Policy"],
  ["/terms-of-service", "Terms of Service"],
];

// link with a thin orange underline that draws in on hover
const FOOT_LINK =
  "relative inline-block w-fit text-[14.5px] text-slate-600 transition-colors duration-300 hover:text-[#1C272B] after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#F95E17] after:transition-transform after:duration-300 hover:after:scale-x-100";

const SOCIAL_BTN =
  "flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#1C272B] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#1C272B] hover:bg-[#1C272B] hover:text-white hover:shadow-[0_12px_24px_-10px_rgba(28,39,43,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F95E17]";

const CONTACT_CHIP =
  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-[#F95E17]";

export function FooterSection() {
  const { ref: footerRef, isVisible: footerVisible } =
    useScrollReveal<HTMLElement>(0.08);

  // staggered entrance helper
  const rise = (i: number) => ({
    style: { transitionDelay: footerVisible ? `${i * 90}ms` : "0ms" },
    className: `transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
      footerVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
    }`,
  });

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-slate-200 bg-[#F4F5F7] text-slate-600"
    >
      {/* hairline that draws across the top when the footer appears */}
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-px origin-left bg-gradient-to-r from-[#F95E17] via-[#F95E17]/40 to-transparent transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          footerVisible ? "scale-x-100" : "scale-x-0"
        }`}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-8 pt-14 sm:px-6 sm:pt-20">
  
        {/* Link columns */}
        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand + social */}
          <div
            {...rise(1)}
            className={`${rise(1).className} flex flex-col items-center text-center sm:items-start sm:text-left lg:col-span-4`}
          >
            {/* Logo sits directly on the light footer: no box, just a soft shadow for depth */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/central-towing-logo-dark.png"
              alt="Central Towing Logo"
              className="h-20 w-auto object-contain drop-shadow-[0_8px_14px_rgba(28,39,43,0.18)] sm:h-24"
            />

            <p className="mt-5 max-w-xs text-[14.5px] leading-relaxed text-slate-500">
              Fast, reliable towing and roadside help across Central Minnesota.
            </p>

            {/* Google profile link */}
            <a
              href={GOOGLE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Central Towing on Google"
              className="group mt-6 inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white py-2 pl-2.5 pr-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_14px_26px_-14px_rgba(28,39,43,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F95E17]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F8FA]">
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true">
                  <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
                  <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z" />
                </svg>
              </span>
              <span className="text-[13.5px] font-semibold text-[#1C272B]">Find us on Google</span>
              <ArrowUpRight className="h-4 w-4 text-slate-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F95E17]" />
            </a>

            {/* Social icons */}
            <div className="mt-5 flex items-center gap-2.5">
              <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Central Towing on Facebook" className={SOCIAL_BTN}>
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
                </svg>
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Central Towing on Instagram" className={SOCIAL_BTN}>
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                  <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href="https://x.com/" target="_blank" rel="noopener noreferrer" aria-label="Central Towing on X" className={SOCIAL_BTN}>
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                  <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                </svg>
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="Central Towing on LinkedIn" className={SOCIAL_BTN}>
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5A1.97 1.97 0 1 0 5.25 7.44 1.97 1.97 0 0 0 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.15 8.22 14.37 8.22 13.45 9.2 13.0 9.93V8.5H9.64C9.68 9.52 9.64 19.5 9.64 19.5H13.0V13.36C13.0 13.03 13.02 12.7 13.12 12.46 13.39 11.79 14.0 11.1 15.03 11.1 16.37 11.1 17.06 12.12 17.06 13.62V19.5H20.44V13.02Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div {...rise(2)} className={`${rise(2).className} lg:col-span-3`}>
            <h3 className="font-heading text-[16px] font-bold text-[#1C272B]">Services</h3>
            <ul className="mt-5 space-y-3">
              {SERVICE_LINKS.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className={FOOT_LINK}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div {...rise(3)} className={`${rise(3).className} lg:col-span-2`}>
            <h3 className="font-heading text-[16px] font-bold text-[#1C272B]">Company</h3>
            <ul className="mt-5 space-y-3">
              {COMPANY_LINKS.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className={FOOT_LINK}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div {...rise(4)} className={`${rise(4).className} lg:col-span-3`}>
            <h3 className="font-heading text-[16px] font-bold text-[#1C272B]">Contact</h3>
            <ul className="mt-5 space-y-4 text-[14.5px]">
              <li className="flex items-start gap-3">
                <span className={CONTACT_CHIP}><MapPin className="h-4 w-4" /></span>
                <span className="pt-1 leading-snug">{CENTRAL_TOWING_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <span className={CONTACT_CHIP}><PhoneCall className="h-4 w-4" /></span>
                <a href={CENTRAL_TOWING_INFO.phoneHref} className={FOOT_LINK}>{CENTRAL_TOWING_INFO.phoneDisplay}</a>
              </li>
              <li className="flex items-center gap-3">
                <span className={CONTACT_CHIP}><Mail className="h-4 w-4" /></span>
                <a href="mailto:info@centraltowing.net" className={FOOT_LINK}>info@centraltowing.net</a>
              </li>
              <li className="flex items-center gap-3">
                <span className={CONTACT_CHIP}><Clock className="h-4 w-4" /></span>
                <span>24/7 Service</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="relative mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-[12.5px] text-slate-500 md:flex-row">
          <div>&copy; 2026 {CENTRAL_TOWING_INFO.businessName}. All rights reserved.</div>

          <div className="flex flex-col items-center gap-4 md:flex-row md:gap-6">
            <div className="text-center">
              Developed and maintained by{" "}
              <a
                href="https://roacs.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold tracking-wide text-[#1C272B] decoration-[#F95E17]/50 underline-offset-4 transition-colors hover:text-[#F95E17] hover:underline"
              >
                Roacs Corporation
              </a>
            </div>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="group flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-300 bg-white text-[#1C272B] transition-all duration-300 hover:-translate-y-1 hover:border-[#1C272B] hover:bg-[#1C272B] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F95E17]"
            >
              <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>

      {/* oversized faint wordmark, purely decorative */}
      <div
        aria-hidden="true"
        className="pointer-events-none -mb-[4vw] select-none text-center font-heading text-[17vw] font-bold leading-[0.8] tracking-tight text-[#1C272B]/[0.045] lg:text-[190px]"
      >
        Central Towing
      </div>
    </footer>
  );
}