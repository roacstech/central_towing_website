"use client";

import React, { useState } from "react";
import {
  ExternalLink,
  Mail,
  MapPin,
  Minus,
  PhoneCall,
  Plus,
} from "lucide-react";
import { CENTRAL_TOWING_INFO } from "@/data/centralTowingContent";
import { CONTACT_PAGE_CONTENT } from "@/data/contactPageData";
import { ContactEnquiryForm } from "@/components/ContactEnquiryForm";
import { useScrollReveal } from "@/lib/useScrollReveal";

export function ContactHeroSection() {
  const { hero } = CONTACT_PAGE_CONTENT;

  return (
    <section className="relative flex min-h-[220px] items-center overflow-hidden bg-[#17232C] pt-24 pb-10 text-[#F5F6F7] sm:min-h-[300px] sm:pt-32 sm:pb-16">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={hero.image}
        alt={hero.imageAlt}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#17232C]/92 via-[#17232C]/82 to-[#17232C]/60"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h1 className="text-[32px] font-bold leading-[1.1] tracking-tight text-[#F5F6F7] sm:text-[48px] lg:text-[54px]">
          {hero.headlineLead}{" "}
          <span className="text-[#F26724]">{hero.headlineAccent}</span>
        </h1>
      </div>
    </section>
  );
}

export function ContactEnquirySection() {
  const { ref: formSectionRef, isVisible: formSectionVisible } =
    useScrollReveal<HTMLElement>(0.06);
  const { enquirySection } = CONTACT_PAGE_CONTENT;

  return (
    <section
      id="enquiry-form"
      ref={formSectionRef}
      className="overflow-hidden bg-[#F5F6F7] py-12 text-[#17232C] sm:py-20"
    >
      <div
        className={`mx-auto max-w-6xl px-4 sm:px-6 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          formSectionVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-8 opacity-0"
        }`}
      >
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#2767C9]">
            <span className="h-[2px] w-7 bg-[#2767C9]" />
            <span>{enquirySection.eyebrow}</span>
          </div>
          <h2 className="mt-3 text-[24px] font-bold leading-tight tracking-tight text-[#17232C] sm:text-[34px]">
            {enquirySection.heading}
          </h2>
        </div>

        <div className="mt-7 grid grid-cols-1 items-stretch gap-7 sm:mt-9 sm:gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Enquiry Form */}
          <div className="flex flex-col lg:col-span-7">
            <ContactEnquiryForm />
          </div>

          {/* Right Column: Single Consolidated Contact, Location & Map Sidebar */}
          <aside className="flex flex-col gap-6 lg:col-span-5 lg:h-full">
            <div className="shrink-0 rounded-md border border-slate-200 bg-white p-6">
              <div className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#2767C9]">
                Direct Dispatch &amp; Location
              </div>

              <dl className="mt-4 divide-y divide-slate-200 text-[14px]">
                <div className="py-3 first:pt-0">
                  <dt className="flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-wider text-slate-500">
                    <PhoneCall className="h-3.5 w-3.5 text-[#F26724]" aria-hidden="true" />
                    <span>Phone (24/7 Dispatch)</span>
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={CENTRAL_TOWING_INFO.phoneHref}
                      className="text-[17px] font-bold text-[#17232C] transition-colors hover:text-[#F26724]"
                    >
                      {CENTRAL_TOWING_INFO.phoneDisplay}
                    </a>
                  </dd>
                </div>

                <div className="py-3">
                  <dt className="flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-wider text-slate-500">
                    <Mail className="h-3.5 w-3.5 text-[#F26724]" aria-hidden="true" />
                    <span>Email</span>
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={CENTRAL_TOWING_INFO.emailHref}
                      className="break-all font-semibold text-[#17232C] transition-colors hover:text-[#F26724] sm:break-normal"
                    >
                      {CENTRAL_TOWING_INFO.email}
                    </a>
                  </dd>
                </div>

                <div className="pt-3">
                  <dt className="flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-wider text-slate-500">
                    <MapPin className="h-3.5 w-3.5 text-[#F26724]" aria-hidden="true" />
                    <span>Location</span>
                  </dt>
                  <dd className="mt-1 text-[#17232C]">
                    <address className="not-italic font-semibold">
                      {CENTRAL_TOWING_INFO.shortName} &bull;{" "}
                      {CENTRAL_TOWING_INFO.address}
                    </address>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-500">
                      {enquirySection.locationNote}
                    </p>
                    <a
                      href={CENTRAL_TOWING_INFO.directionsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#2767C9] transition-colors hover:text-[#F26724]"
                    >
                      <span>Get Directions</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="min-h-[280px] flex-1 overflow-hidden rounded-md border border-slate-200 bg-white">
              <iframe
                title="Central Towing St. Cloud location map — 1136 Kuhn Dr, St. Cloud, MN 56301"
                src={enquirySection.embedMapUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[280px] w-full border-0 sm:h-[320px] lg:h-full"
              />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export function ContactFaqsSection() {
  const { ref: faqRef, isVisible: faqVisible } =
    useScrollReveal<HTMLElement>(0.08);
  const [openFaqId, setOpenFaqId] = useState<string>(
    CONTACT_PAGE_CONTENT.faqs[0]?.id ?? ""
  );

  return (
    <section
      ref={faqRef}
      className="overflow-hidden bg-white py-16 text-[#17232C] sm:py-20"
    >
      <div
        className={`mx-auto max-w-4xl px-4 sm:px-6 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          faqVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <div>
          <div className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#2767C9]">
            <span className="h-[2px] w-7 bg-[#2767C9]" />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>
          <h2 className="mt-3 text-[26px] font-bold leading-tight tracking-tight text-[#17232C] sm:text-[32px]">
            Common Questions
          </h2>
        </div>

        <div className="mt-7 border-t border-slate-200">
          {CONTACT_PAGE_CONTENT.faqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            const buttonId = `${faq.id}-button`;
            const panelId = `${faq.id}-panel`;
            return (
              <div key={faq.id} className="border-b border-slate-200">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                  className="group flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2767C9]"
                >
                  <span className="text-[15px] font-semibold leading-snug text-[#17232C] transition-colors group-hover:text-[#2767C9]">
                    {faq.question}
                  </span>
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white transition-colors ${
                      isOpen
                        ? "bg-[#F26724]"
                        : "bg-[#2767C9] group-hover:bg-[#F26724]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5" strokeWidth={2.75} aria-hidden="true" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" strokeWidth={2.75} aria-hidden="true" />
                    )}
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-4 pr-2 text-[14px] leading-relaxed text-slate-600 sm:pr-8">
                      {faq.answer}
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

export function ContactFinalCtaSection() {
  const { ref: ctaRef, isVisible: ctaVisible } =
    useScrollReveal<HTMLElement>(0.1);
  const { finalCta } = CONTACT_PAGE_CONTENT;

  return (
    <section
      ref={ctaRef}
      className="overflow-hidden bg-[#F5F6F7] py-12 text-[#17232C] sm:py-16"
    >
      <div
        className={`mx-auto max-w-6xl px-4 sm:px-6 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          ctaVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <div className="flex flex-col items-start justify-between gap-6 rounded-md border border-slate-200 bg-white p-6 sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-[22px] font-bold leading-tight tracking-tight text-[#17232C] sm:text-[30px]">
              {finalCta.headline}
            </h2>
            <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600 sm:text-[15px]">
              {finalCta.description}
            </p>
          </div>

          <div className="w-full shrink-0 sm:w-auto">
            <a
              href={CENTRAL_TOWING_INFO.phoneHref}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#F26724] px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#da5719] sm:w-auto"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>{finalCta.ctaLabel}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactPageView() {
  return (
    <main className="font-inter-page">
      {/* 1. Contact Hero */}
      <ContactHeroSection />

      {/* 2. Contact Enquiry Form & Single Location/Map Block */}
      <ContactEnquirySection />

      {/* 3. Frequently Asked Questions */}
      <ContactFaqsSection />

      {/* 4. Final Call-to-Action */}
      <ContactFinalCtaSection />
    </main>
  );
}
