"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Clock,
  Mail,
  MapPin,
  Minus,
  PhoneCall,
  Plus,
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

  const [openFaqId, setOpenFaqId] = useState<string>("");

  return (
    <section
      id="faqs"
      ref={faqsRef}
      className="overflow-hidden bg-white py-14 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16">
        {/* Left: Same SectionHeader Style, Hairline Accordion, Contact Us Link */}
        <div
          className={`lg:col-span-6 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            faqsVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <SectionHeader
            headingLight="FREQUENTLY ASKED"
            headingBold="QUESTIONS"
            subCaption="ANSWERS FROM CENTRALTOWING.NET — DISPATCH, VEHICLES & PRICING"
            align="left"
            theme="light"
            accent="blue"
          />

          <div className="mt-6">
            {FAQS_LIST.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="border-b border-slate-200"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors"
                  >
                    <span className="font-heading text-[15px] font-bold leading-snug text-[#1C272B] transition-colors group-hover:text-[#1D5FD6]">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1D5FD6] text-white transition-all duration-300 group-hover:bg-[#1749A8] ${
                        isOpen ? "scale-105" : ""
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
                      <p className="pb-4 pr-2 text-[14px] leading-relaxed text-slate-500 sm:pr-10">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-6 text-[13.5px] text-slate-500">
            Still have any questions?{" "}
            <Link
              href="/contact"
              className="font-semibold text-[#1D5FD6] transition-colors hover:text-[#F95E17]"
            >
              Contact us
            </Link>
          </p>
        </div>

        {/* Right: Watermark-Free Central Towing Operator & Fleet Portrait */}
        <div
          style={{
            transitionDelay: faqsVisible ? "140ms" : "0ms",
          }}
          className={`lg:col-span-6 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            faqsVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <div className="relative mx-auto aspect-[4/3] w-full max-w-[540px] overflow-hidden rounded-2xl bg-slate-100 shadow-sm lg:ml-auto lg:mr-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/faq-roadside-support.jpg"
              alt="Central Towing operator standing in front of Central Towing truck"
              className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function FooterSection() {
  const { ref: footerRef, isVisible: footerVisible } =
    useScrollReveal<HTMLElement>(0.08);

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-white/10 bg-[#2C2E45] text-slate-200"
    >
      {/* Subtle Decorative Ring Watermark Matching Footer Reference Geometry */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-44 h-[380px] w-[380px] rounded-full border-[54px] border-white/[0.04] sm:right-24 sm:-bottom-48 sm:h-[460px] sm:w-[460px] sm:border-[68px]"
      />

      <div
        className={`relative z-10 mx-auto max-w-6xl px-4 pt-12 pb-8 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-6 sm:pt-20 sm:pb-12 ${
          footerVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-7 opacity-0"
        }`}
      >
        <div className="grid grid-cols-1 items-start gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-12">
          {/* Col 1: Original Central Towing Logo + Summary */}
          <div className="lg:col-span-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/central-towing-logo-dark.png"
              alt="Central Towing Logo"
              className="h-16 w-auto object-contain sm:h-24"
            />
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-slate-300">
              24/7 towing and roadside assistance serving St. Cloud and
              surrounding Minnesota communities.
            </p>
          </div>

          {/* Col 2: Services */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-[16px] font-bold text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-slate-300">
              <li>
                <Link
                  href="/services/light-duty-towing"
                  className="transition-colors hover:text-[#F95E17]"
                >
                  Light-Duty Towing
                </Link>
              </li>
              <li>
                <Link
                  href="/services/medium-duty-towing"
                  className="transition-colors hover:text-[#F95E17]"
                >
                  Medium-Duty Towing
                </Link>
              </li>
              <li>
                <Link
                  href="/services/accident-recovery"
                  className="transition-colors hover:text-[#F95E17]"
                >
                  Accident Recovery &amp; Winch-Outs
                </Link>
              </li>
              <li>
                <Link
                  href="/services/jump-starts-tire-changes"
                  className="transition-colors hover:text-[#F95E17]"
                >
                  Jump-Starts &amp; Tire Changes
                </Link>
              </li>
              <li>
                <Link
                  href="/services/lockouts-fuel-delivery"
                  className="transition-colors hover:text-[#F95E17]"
                >
                  Lockouts &amp; Fuel Delivery
                </Link>
              </li>
              <li>
                <Link
                  href="/services/motorcycle-towing"
                  className="transition-colors hover:text-[#F95E17]"
                >
                  Motorcycle Towing
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Company */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-[16px] font-bold text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-slate-300">
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-[#F95E17]"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/#coverage"
                  className="transition-colors hover:text-[#F95E17]"
                >
                  Service Area
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-[#F95E17]"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/#faqs"
                  className="transition-colors hover:text-[#F95E17]"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="transition-colors hover:text-[#F95E17]"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-of-service"
                  className="transition-colors hover:text-[#F95E17]"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-[16px] font-bold text-white">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-[14px] text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F95E17]" />
                <span>{CENTRAL_TOWING_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneCall className="h-4 w-4 shrink-0 text-[#F95E17]" />
                <a
                  href={CENTRAL_TOWING_INFO.phoneHref}
                  className="transition-colors hover:text-[#F95E17]"
                >
                  {CENTRAL_TOWING_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#F95E17]" />
                <a
                  href="mailto:info@centraltowing.net"
                  className="transition-colors hover:text-[#F95E17]"
                >
                  info@centraltowing.net
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#F95E17]" />
                <span>24/7 Service</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Centered Social Icon Row Above Horizontal Divider */}
        <div className="mt-12 flex items-center justify-center gap-3.5">
          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Central Towing on Facebook"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-black/20 text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#F95E17] hover:bg-[#F95E17] hover:shadow-[0_10px_22px_rgba(249,94,23,0.32)]"
          >
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
              <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
            </svg>
          </a>

          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Central Towing on Instagram"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-black/20 text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#F95E17] hover:bg-[#F95E17] hover:shadow-[0_10px_22px_rgba(249,94,23,0.32)]"
          >
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
              <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
            </svg>
          </a>

          <a
            href="https://x.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Central Towing on X"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-black/20 text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#F95E17] hover:bg-[#F95E17] hover:shadow-[0_10px_22px_rgba(249,94,23,0.32)]"
          >
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
              <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
            </svg>
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Central Towing on LinkedIn"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-black/20 text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#F95E17] hover:bg-[#F95E17] hover:shadow-[0_10px_22px_rgba(249,94,23,0.32)]"
          >
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
              <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5A1.97 1.97 0 1 0 5.25 7.44 1.97 1.97 0 0 0 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.15 8.22 14.37 8.22 13.45 9.2 13.0 9.93V8.5H9.64C9.68 9.52 9.64 19.5 9.64 19.5H13.0V13.36C13.0 13.03 13.02 12.7 13.12 12.46 13.39 11.79 14.0 11.1 15.03 11.1 16.37 11.1 17.06 12.12 17.06 13.62V19.5H20.44V13.02Z" />
            </svg>
          </a>
        </div>

        {/* Bottom Hairline Divider & Copyright + ROACS CORPORATION Credit Row */}
        <div className="mt-7 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-[12.5px] text-slate-300 md:flex-row">
          <div>
            &copy; 2026 {CENTRAL_TOWING_INFO.businessName}. All rights reserved.
          </div>

          <div className="text-center md:text-right">
            Developed and maintained by{" "}
            <a
              href="https://roacs.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold tracking-wide text-white decoration-white/30 underline-offset-4 transition-colors hover:text-[#F95E17] hover:decoration-[#F95E17]"
            >
              Roacs Corporation
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
