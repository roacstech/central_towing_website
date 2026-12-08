"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";
import {
  ABOUT_PAGE_CONTENT,
  CENTRAL_TOWING_INFO,
} from "@/data/centralTowingContent";
import { useScrollReveal } from "@/lib/useScrollReveal";

export function AboutHeroSection() {
  const { hero } = ABOUT_PAGE_CONTENT;

  return (
    <section className="relative flex min-h-[220px] items-center overflow-hidden bg-[#17232C] pt-24 pb-10 text-[#F5F6F7] sm:min-h-[300px] sm:pt-32 sm:pb-16">
      {/* Full-bleed authentic highway towing background */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={hero.image}
        alt={hero.alt}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#17232C]/92 via-[#17232C]/82 to-[#17232C]/60"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h1 className="text-[32px] font-bold leading-[1.1] tracking-tight text-[#F5F6F7] sm:text-[48px] lg:text-[54px]">
          {hero.headline}
        </h1>
      </div>
    </section>
  );
}

export function OurStorySection() {
  const { ref: storyRef, isVisible: storyVisible } =
    useScrollReveal<HTMLElement>(0.08);
  const { story } = ABOUT_PAGE_CONTENT;

  return (
    <section
      id="our-story"
      ref={storyRef}
      className="overflow-hidden bg-[#F5F6F7] py-14 text-[#17232C] sm:py-24"
    >
      <div
        className={`mx-auto max-w-6xl px-4 sm:px-6 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          storyVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-8 opacity-0"
        }`}
      >
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-[13.5px] font-bold uppercase tracking-[0.14em] text-[#2767C9]">
            <span className="h-[2px] w-7 bg-[#2767C9]" />
            <span>{story.eyebrow}</span>
          </div>
          <h2 className="mt-3 text-[24px] font-bold leading-tight tracking-tight text-[#17232C] sm:text-[36px]">
            {story.heading}
          </h2>
        </div>

        {/* Editorial Two-Column Layout */}
        <div className="mt-8 grid grid-cols-1 items-start gap-8 sm:mt-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Owner Portrait, Dispatch Yard Strip & Facility Photo */}
          <div className="space-y-5 lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={story.image}
                alt={story.imageAlt}
                className="aspect-[4/3] w-full object-cover object-[center_20%]"
              />
              <div className="grid grid-cols-1 divide-y divide-slate-200 border-t border-slate-200 bg-white sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                <div className="p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Dispatch Yard
                  </div>
                  <div className="mt-1 text-[13px] font-semibold text-[#17232C]">
                    {story.dispatchHub}
                  </div>
                </div>
                <div className="p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Pricing Approach
                  </div>
                  <div className="mt-1 text-[13px] font-semibold text-[#17232C]">
                    {story.quotePolicy}
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={story.yardImage}
                alt={story.yardAlt}
                className="aspect-[16/10] w-full object-cover object-center"
              />
              <div className="border-t border-slate-200 px-4 py-3 text-[12.5px] font-semibold text-[#17232C]">
                {story.yardCaption}
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Prose & Transparent Placeholder Note */}
          <div className="space-y-5 lg:col-span-7">
            {story.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-[17.5px] leading-[1.8] text-slate-600"
              >
                {paragraph}
              </p>
            ))}

            <div className="rounded-lg border border-slate-200 bg-white p-5">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2767C9]">
                {story.founderLabel}
              </div>
              <p className="mt-1.5 text-[15.5px] leading-relaxed text-slate-600">
                {story.founderQuote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CompanyStatsBand() {
  const { ref: statsRef, isVisible: statsVisible } =
    useScrollReveal<HTMLElement>(0.1);
  const { stats } = ABOUT_PAGE_CONTENT;

  return (
    <section
      ref={statsRef}
      className="relative overflow-hidden border-y border-white/10 bg-[#141D24] py-16 text-[#F5F6F7] sm:py-20"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/stats-bg.jpg?v=2"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#141D24]/30"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className={`flex flex-col justify-between gap-2 border-b border-white/10 pb-6 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:flex-row sm:items-end ${
            statsVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F26724]">
              Verified Operations
            </span>
            <h2 className="mt-1.5 text-[24px] font-bold tracking-tight text-[#F5F6F7] sm:text-[28px]">
              Central Towing by the Numbers
            </h2>
          </div>
          <p className="text-[13px] text-slate-400">
            Serving St. Cloud &amp; Central Minnesota
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-6 pt-4 md:grid-cols-4 md:gap-0 md:divide-x md:divide-white/10 md:pt-0">
          {stats.map((item, idx) => (
            <div
              key={item.id}
              style={{
                transitionDelay: statsVisible ? `${idx * 80}ms` : "0ms",
              }}
              className={`py-2 md:py-8 md:px-6 md:first:pl-0 md:last:pr-0 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                statsVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-7 opacity-0"
              }`}
            >
              <div className="text-[30px] font-bold leading-none tabular-nums tracking-tight text-[#F26724] sm:text-[38px] md:text-[42px]">
                {item.value}
              </div>
              <div className="mt-2.5 text-[14px] font-semibold text-[#F5F6F7] sm:mt-3 sm:text-[15px]">
                {item.label}
              </div>
              <div className="mt-1 text-[12px] text-slate-400 sm:text-[13px]">
                {item.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutWhyChooseSection() {
  const { ref: whyRef, isVisible: whyVisible } =
    useScrollReveal<HTMLElement>(0.1);
  const { whyChoose } = ABOUT_PAGE_CONTENT;

  return (
    <section
      ref={whyRef}
      className="overflow-hidden bg-[#F5F6F7] py-14 text-[#17232C] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className={`flex flex-col justify-between gap-5 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:gap-6 lg:flex-row lg:items-end ${
            whyVisible ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"
          }`}
        >
          <div>
            <div className="inline-flex items-center gap-2 text-[13.5px] font-bold uppercase tracking-[0.14em] text-[#2767C9]">
              <span className="h-[2px] w-7 bg-[#2767C9]" />
              <span>{whyChoose.eyebrow}</span>
            </div>
            <h2 className="mt-3 text-[24px] font-bold tracking-tight text-[#17232C] sm:text-[36px]">
              {whyChoose.heading}
            </h2>
          </div>

          <p className="max-w-md text-[17px] leading-relaxed text-slate-600">
            {whyChoose.lead}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {whyChoose.items.map((item, idx) => (
            <article
              key={item.title}
              style={{
                transitionDelay: whyVisible ? `${idx * 110}ms` : "0ms",
              }}
              className={`group overflow-hidden rounded-lg border border-slate-200 bg-white transform-gpu transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-[0_18px_36px_rgba(23,35,44,0.09)] ${
                whyVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.alt}
                  className="h-full w-full object-cover object-center transform-gpu transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                />
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <span className="text-[12px] font-bold tracking-[0.14em] text-[#2767C9]">
                    {item.number}
                  </span>
                  <span
                    className={`h-[2.5px] w-8 transition-all duration-300 ease-out group-hover:w-14 ${
                      idx === 1 ? "bg-[#2767C9]" : "bg-[#F26724]"
                    }`}
                  />
                </div>

                <h3 className="mt-5 text-[20px] font-bold tracking-tight text-[#17232C] transition-colors duration-300 group-hover:text-[#F26724]">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-[16px] leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EquipmentGallerySection() {
  const { ref: eqRef, isVisible: eqVisible } =
    useScrollReveal<HTMLElement>(0.08);
  const { equipment } = ABOUT_PAGE_CONTENT;

  return (
    <section
      id="equipment-capabilities"
      ref={eqRef}
      className="overflow-hidden bg-[#17232C] py-14 text-[#F5F6F7] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className={`flex flex-col justify-between gap-5 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:gap-6 lg:flex-row lg:items-end ${
            eqVisible ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"
          }`}
        >
          <div>
            <div className="inline-flex items-center gap-2 text-[13.5px] font-bold uppercase tracking-[0.14em] text-[#F26724]">
              <span className="h-[2px] w-7 bg-[#F26724]" />
              <span>{equipment.eyebrow}</span>
            </div>
            <h2 className="mt-3 text-[24px] font-bold tracking-tight text-[#F5F6F7] sm:text-[36px]">
              {equipment.heading}
            </h2>
          </div>

          <p className="max-w-lg text-[16.5px] leading-relaxed text-slate-300">
            {equipment.lead}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {equipment.items.map((item, idx) => (
            <article
              key={item.id}
              style={{
                transitionDelay: eqVisible ? `${(idx % 2) * 90}ms` : "0ms",
              }}
              className={`group overflow-hidden rounded-lg border border-white/10 bg-[#1D2B36] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/25 ${
                eqVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#131E26]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.alt}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6">
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2767C9]">
                  {item.spec}
                </div>
                <h3 className="mt-1.5 text-[19.5px] font-bold text-[#F5F6F7]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function OurCommitmentSection() {
  const { ref: commRef, isVisible: commVisible } =
    useScrollReveal<HTMLElement>(0.1);
  const { commitment } = ABOUT_PAGE_CONTENT;

  return (
    <section
      ref={commRef}
      className="relative flex min-h-[380px] items-center overflow-hidden bg-[#17232C] py-14 text-[#F5F6F7] sm:min-h-[510px] sm:py-24"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={commitment.image}
        alt={commitment.alt}
        className="absolute inset-0 h-full w-full object-cover object-[center_42%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#17232C]/78 via-[#17232C]/66 to-[#17232C]/84"
      />

      <div
        className={`relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          commVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-[13.5px] font-bold uppercase tracking-[0.14em] text-[#F26724]">
            <span className="h-[2px] w-7 bg-[#F26724]" />
            <span>{commitment.eyebrow}</span>
          </div>
          <h2 className="mt-4 text-[26px] font-bold leading-[1.16] tracking-tight text-white sm:text-[42px]">
            Clear expectations before dispatch.
            <br className="hidden sm:block" /> Respectful care for every vehicle.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-white/15 pt-9 md:grid-cols-3 md:gap-10">
          {commitment.pillars.map((pillar, idx) => (
            <div
              key={pillar.title}
              style={{
                transitionDelay: commVisible ? `${idx * 100}ms` : "0ms",
              }}
              className={`transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                commVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
            >
              <div className="text-[26px] font-bold leading-none tabular-nums tracking-tight text-[#F26724] sm:text-[28px]">
                {pillar.number}
              </div>
              <h3 className="mt-4 text-[18px] font-bold text-white">
                {pillar.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-300">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutFinalCtaSection() {
  const { ref: ctaRef, isVisible: ctaVisible } =
    useScrollReveal<HTMLElement>(0.1);
  const { finalCta } = ABOUT_PAGE_CONTENT;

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
            <div className="text-[13.5px] font-bold uppercase tracking-[0.14em] text-[#2767C9]">
              {finalCta.eyebrow}
            </div>
            <h2 className="mt-2.5 text-[24px] font-bold leading-tight tracking-tight text-[#17232C] sm:text-[32px]">
              {finalCta.headline}
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-slate-600 sm:text-[17px]">
              {finalCta.subtext}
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
              <span>{finalCta.primaryCta}</span>
            </a>

            <Link
              href="/#quote"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#2767C9] px-6 py-3.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#1f55a8] sm:w-auto"
            >
              <span>{finalCta.secondaryCta}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
