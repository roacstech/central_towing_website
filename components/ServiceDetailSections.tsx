"use client";

import React, { useState } from "react";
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
    <section className="relative flex min-h-[470px] items-center overflow-hidden bg-[#17232C] pt-28 pb-16 text-[#F5F6F7] sm:min-h-[540px] sm:pt-32 sm:pb-24">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={service.heroImage}
        alt={service.heroAlt}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#17232C]/95 via-[#17232C]/82 to-[#17232C]/50"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-2 text-[12px] font-medium text-slate-300"
          >
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <span className="text-slate-500">/</span>
            <Link
              href="/#services"
              className="transition-colors hover:text-white"
            >
              Services
            </Link>
            <span className="text-slate-500">/</span>
            <span className="font-semibold text-[#F26724]">
              {service.title}
            </span>
          </nav>

          <div className="inline-flex items-center gap-2.5 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#F26724]">
            <span className="h-[2px] w-7 bg-[#F26724]" />
            <span>{service.eyebrow}</span>
          </div>

          <h1 className="mt-4 text-[34px] font-bold leading-[1.12] tracking-tight text-[#F5F6F7] sm:text-[46px] lg:text-[52px]">
            {service.heroHeading}
          </h1>

          <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-slate-200 sm:text-[16.5px]">
            {service.heroDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={CENTRAL_TOWING_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-md bg-[#F26724] px-6 py-3.5 text-[13px] font-semibold tracking-wide text-white transition-colors hover:bg-[#da5719]"
            >
              <PhoneCall className="h-4 w-4" />
              <span>Call {CENTRAL_TOWING_INFO.phoneDisplay}</span>
            </a>

            <Link
              href="/#quote"
              className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-[#17232C]/65 px-6 py-3.5 text-[13px] font-semibold tracking-wide text-[#F5F6F7] transition-colors hover:border-white/50 hover:bg-white/10"
            >
              <span>Request Upfront Quote</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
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
      className="overflow-hidden bg-white py-18 text-[#17232C] sm:py-24"
    >
      <div
        className={`mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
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
            <h2 className="mt-3 text-[28px] font-bold leading-tight tracking-tight text-[#17232C] sm:text-[34px]">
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
      className="overflow-hidden bg-[#17232C] py-18 text-[#F5F6F7] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className={`flex flex-col justify-between gap-6 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:flex-row lg:items-end ${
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
            <h2 className="mt-3 text-[28px] font-bold leading-tight tracking-tight text-[#F5F6F7] sm:text-[36px]">
              {service.helpHeading}
            </h2>
          </div>

          <p className="max-w-md text-[14.5px] leading-relaxed text-slate-300">
            {service.helpLead}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {service.helpItems.map((item, idx) => (
            <article
              key={item.title}
              style={{
                transitionDelay: helpVisible ? `${(idx % 3) * 70}ms` : "0ms",
              }}
              className={`rounded-lg border border-white/10 bg-[#1D2B36] p-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/25 ${
                helpVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                <span className="text-[11.5px] font-bold tracking-[0.14em] text-[#F26724]">
                  0{idx + 1}
                </span>
                <span className="h-[2px] w-6 bg-[#2767C9]" />
              </div>

              <h3 className="mt-4 text-[17px] font-bold text-[#F5F6F7]">
                {item.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-slate-300">
                {item.description}
              </p>
            </article>
          ))}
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

  return (
    <section
      ref={eqRef}
      className="overflow-hidden bg-[#F5F6F7] py-18 text-[#17232C] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className={`flex flex-col justify-between gap-6 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:flex-row lg:items-end ${
            eqVisible ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"
          }`}
        >
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#2767C9]">
              <span className="h-[2px] w-7 bg-[#2767C9]" />
              <span>Equipment &amp; Process</span>
            </div>
            <h2 className="mt-3 text-[28px] font-bold leading-tight tracking-tight text-[#17232C] sm:text-[36px]">
              {service.equipmentHeading}
            </h2>
          </div>

          <p className="max-w-md text-[14.5px] leading-relaxed text-slate-600">
            {service.equipmentLead}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Verified Equipment Specs */}
          <div
            className={`lg:col-span-5 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              eqVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <div className="h-full overflow-hidden rounded-lg border border-slate-200 bg-white">
              <div className="border-b border-slate-200 bg-[#17232C] px-6 py-4 text-white">
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F26724]">
                  Technical Specifications
                </div>
                <div className="mt-0.5 text-[16px] font-bold">
                  Matched Field Equipment
                </div>
              </div>
              <dl className="divide-y divide-slate-200">
                {service.equipmentSpecs.map((spec) => (
                  <div key={spec.label} className="px-6 py-4">
                    <dt className="text-[11.5px] font-bold uppercase tracking-wider text-[#2767C9]">
                      {spec.label}
                    </dt>
                    <dd className="mt-1 text-[14px] leading-relaxed text-slate-700">
                      {spec.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right: 4-Step Dispatch & Recovery Process */}
          <div
            style={{ transitionDelay: eqVisible ? "90ms" : "0ms" }}
            className={`lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              eqVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            {service.processSteps.map((step) => (
              <div
                key={step.step}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6"
              >
                <div>
                  <span className="inline-block rounded bg-[#FFF3EC] px-2.5 py-1 text-[11px] font-bold tracking-widest text-[#F26724]">
                    STEP {step.step}
                  </span>
                  <h3 className="mt-3.5 text-[17px] font-bold text-[#17232C]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceWhyChooseSection() {
  const { ref: whyRef, isVisible: whyVisible } =
    useScrollReveal<HTMLElement>(0.1);
  const { whyChoose } = ABOUT_PAGE_CONTENT;

  return (
    <section
      ref={whyRef}
      className="overflow-hidden bg-[#17232C] py-18 text-[#F5F6F7] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className={`flex flex-col justify-between gap-6 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:flex-row lg:items-end ${
            whyVisible ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"
          }`}
        >
          <div>
            <div className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#F26724]">
              <span className="h-[2px] w-7 bg-[#F26724]" />
              <span>{whyChoose.eyebrow}</span>
            </div>
            <h2 className="mt-3 text-[28px] font-bold tracking-tight text-[#F5F6F7] sm:text-[36px]">
              {whyChoose.heading}
            </h2>
          </div>

          <p className="max-w-md text-[14.5px] leading-relaxed text-slate-300">
            {whyChoose.lead}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {whyChoose.items.map((item, idx) => (
            <article
              key={item.title}
              style={{
                transitionDelay: whyVisible ? `${idx * 90}ms` : "0ms",
              }}
              className={`rounded-lg border border-white/10 bg-[#1D2B36] p-7 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/25 ${
                whyVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-[12px] font-bold tracking-[0.14em] text-[#2767C9]">
                  {item.number}
                </span>
                <span
                  className={`h-[2px] w-8 ${
                    idx === 1 ? "bg-[#2767C9]" : "bg-[#F26724]"
                  }`}
                />
              </div>

              <h3 className="mt-5 text-[19px] font-bold tracking-tight text-[#F5F6F7]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-slate-300">
                {item.description}
              </p>
            </article>
          ))}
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
      className="overflow-hidden bg-[#17232C] py-18 text-[#F5F6F7] sm:py-24"
    >
      <div
        className={`mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          faqsVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        {/* Left: Service-Specific Questions */}
        <div className="lg:col-span-8">
          <div className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#F26724]">
            <span className="h-[2px] w-7 bg-[#F26724]" />
            <span>Service Questions</span>
          </div>
          <h2 className="mt-3 text-[28px] font-bold tracking-tight text-[#F5F6F7] sm:text-[34px]">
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
                      <p className="pb-5 pr-8 text-[14.5px] leading-relaxed text-slate-300">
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
      className="overflow-hidden bg-[#F5F6F7] py-16 text-[#17232C] sm:py-20"
    >
      <div
        className={`mx-auto max-w-6xl px-4 sm:px-6 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          ctaVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <div className="flex flex-col items-start justify-between gap-8 rounded-lg border border-slate-200 bg-white p-8 sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#2767C9]">
              24/7 Emergency Dispatch
            </div>
            <h2 className="mt-2.5 text-[26px] font-bold leading-tight tracking-tight text-[#17232C] sm:text-[32px]">
              {service.ctaHeadline}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              {service.ctaSubtext}
            </p>
            <div className="mt-3 text-[13px] font-medium text-slate-500">
              {CENTRAL_TOWING_INFO.address} &bull; {CENTRAL_TOWING_INFO.hours}
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3.5">
            <a
              href={CENTRAL_TOWING_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-md bg-[#F26724] px-6 py-3.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#da5719]"
            >
              <PhoneCall className="h-4 w-4" />
              <span>Call {CENTRAL_TOWING_INFO.phoneDisplay}</span>
            </a>

            <Link
              href="/#quote"
              className="inline-flex items-center gap-2 rounded-md bg-[#2767C9] px-6 py-3.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#1f55a8]"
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
