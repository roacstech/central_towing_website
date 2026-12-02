"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  MapPin,
  Minus,
  PhoneCall,
  Plus,
  Send,
} from "lucide-react";
import {
  CENTRAL_TOWING_INFO,
  FAQS_LIST,
  SERVICE_AREA_PINS,
} from "@/data/centralTowingContent";
import { SectionHeader } from "@/components/SectionHeader";

export function FaqMapAndFooter() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS_LIST[0].id);
  const [selectedPinName, setSelectedPinName] = useState<string>(
    SERVICE_AREA_PINS.find((p) => p.isPrimary)?.name || "St. Cloud HQ"
  );
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);

  const selectedPin =
    SERVICE_AREA_PINS.find((p) => p.name === selectedPinName) ||
    SERVICE_AREA_PINS[0];

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterDone(true);
    setNewsletterEmail("");
  };

  return (
    <>
      {/* Band 9: Regional Service Area Map (Left) + GENERAL FAQS Accordion (Right) */}
      <section id="faqs" className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 px-4 sm:px-6 lg:grid-cols-12">
          {/* Left: Clean Light Gray Coverage Map with Blue River & Orange/Dark Interactive Pins */}
          <div className="lg:col-span-6">
            <div className="rounded border border-slate-200 bg-[#F7F9FC] p-5">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div>
                  <div className="font-heading text-[13px] font-bold uppercase tracking-wider text-[#1C272B]">
                    Greater St. Cloud Coverage Area
                  </div>
                  <div className="text-[11.5px] text-slate-500">
                    Central Minnesota • I-94, Hwy 10 &amp; Hwy 15 Corridors
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded bg-[#1D5FD6] px-2.5 py-1 text-[10px] font-extrabold uppercase text-white">
                  <MapPin className="h-3 w-3" />
                  5+ Cities
                </span>
              </div>

              <div className="relative mt-4 h-72 w-full overflow-hidden rounded bg-[#EDF2F7] border border-slate-200/80">
                <svg
                  viewBox="0 0 600 320"
                  className="h-full w-full"
                  aria-label="Central Towing St. Cloud Service Area Map"
                >
                  <path
                    d="M40,60 Q170,25 320,45 T560,85 L575,260 Q400,295 250,275 T45,235 Z"
                    fill="#E2E8F0"
                  />
                  {/* Mississippi River in Complementary Brand Blue */}
                  <path
                    d="M275,15 C285,95 310,145 305,215 C302,255 325,285 350,310"
                    fill="none"
                    stroke="#93C5FD"
                    strokeWidth="9"
                    strokeLinecap="round"
                  />
                  {/* Highway Corridors */}
                  <path
                    d="M35,140 L315,172 L565,245"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="4"
                    strokeDasharray="6 4"
                  />
                  <path
                    d="M280,25 L312,170 L395,295"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="3.5"
                  />
                  <path
                    d="M240,285 L295,168 L260,30"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                  />
                  <text
                    x="105"
                    y="138"
                    fill="#1D5FD6"
                    fontSize="11"
                    fontWeight="700"
                  >
                    I-94 CORRIDOR
                  </text>
                  <text
                    x="365"
                    y="90"
                    fill="#1D5FD6"
                    fontSize="11"
                    fontWeight="700"
                  >
                    HWY 10
                  </text>
                </svg>

                {SERVICE_AREA_PINS.map((pin) => {
                  const isSelected = pin.name === selectedPin.name;
                  return (
                    <button
                      key={pin.name}
                      type="button"
                      onClick={() => setSelectedPinName(pin.name)}
                      style={{
                        left: `${pin.xPercent}%`,
                        top: `${pin.yPercent}%`,
                      }}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
                    >
                      <span
                        className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-bold shadow-sm transition-all ${
                          isSelected
                            ? "bg-[#1C272B] text-white ring-2 ring-[#F95E17]"
                            : pin.isPrimary
                            ? "bg-[#F95E17] text-white"
                            : "bg-white text-[#1C272B] hover:bg-[#1D5FD6] hover:text-white"
                        }`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${
                            isSelected ? "bg-[#F95E17]" : "bg-[#1D5FD6]"
                          }`}
                        />
                        {pin.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-[12px] text-slate-600">
                <span>
                  <strong className="text-[#1C272B]">{selectedPin.name}:</strong>{" "}
                  {selectedPin.note}
                </span>
                <span className="text-[11px] font-semibold text-[#1D5FD6]">
                  Click a city pin to inspect
                </span>
              </div>
            </div>
          </div>

          {/* Right: GENERAL FAQS Interactive Accordion (#F95E17 Active + #1D5FD6 Toggles) */}
          <div className="lg:col-span-6">
            <SectionHeader
              headingLight="GENERAL"
              headingBold="FAQS"
              subCaption="ANSWERS FROM CENTRALTOWING.NET — DISPATCH, VEHICLES & PRICING"
              align="left"
              theme="light"
              accent="blue"
            />

            <div className="mt-6 space-y-2.5">
              {FAQS_LIST.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden border border-slate-200 bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                      className={`flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left transition-colors ${
                        isOpen
                          ? "bg-[#F95E17] text-white"
                          : "bg-white text-[#1C272B] hover:bg-slate-50"
                      }`}
                    >
                      <span className="font-heading text-[13px] font-bold">
                        {faq.question}
                      </span>
                      <span
                        className={`ml-3 flex h-6 w-6 shrink-0 items-center justify-center rounded-sm ${
                          isOpen
                            ? "bg-[#1C272B] text-white"
                            : "bg-[#1D5FD6] text-white"
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-3.5 w-3.5" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="border-t border-slate-100 bg-white px-4 py-3.5 text-[13px] leading-relaxed text-slate-600">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Band 10: Orange (#F95E17) / Charcoal (#1C272B) / Blue (#1D5FD6) Updates Bar */}
      <section className="bg-gradient-to-r from-[#F95E17] via-[#1C272B] to-[#1D5FD6] text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center md:grid-cols-3">
          <div className="bg-[#F95E17] px-4 py-4 text-center md:text-left">
            <div className="font-heading text-[12.5px] font-extrabold uppercase tracking-wider text-white">
              Subscribe For Updates
            </div>
            <div className="text-[11px] font-semibold text-white/90">
              Winter Roadside Alerts &amp; Central MN Fleet News
            </div>
          </div>

          <div className="flex justify-center bg-[#1C272B] md:bg-transparent">
            {newsletterDone ? (
              <div className="clip-trapezoid-down flex w-full max-w-[380px] items-center justify-center gap-2 bg-[#1C272B] px-8 py-4 text-[12px] font-bold text-[#F95E17]">
                <CheckCircle2 className="h-4 w-4" />
                Subscribed for Central Towing updates!
              </div>
            ) : (
              <form
                onSubmit={handleNewsletter}
                className="clip-trapezoid-down flex w-full max-w-[380px] items-center bg-[#1C272B] px-8 py-3.5"
              >
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter Email Address"
                  className="w-full bg-transparent text-[12.5px] text-white placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="ml-2 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#F95E17] text-white hover:bg-[#DF4C09]"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>

          <div className="bg-[#1D5FD6] px-4 py-4 text-center md:text-right">
            <div className="font-heading text-[12.5px] font-extrabold uppercase tracking-wider text-white">
              Upfront 24/7 Dispatch
            </div>
            <div className="text-[11px] font-semibold text-white/90">
              Call {CENTRAL_TOWING_INFO.phoneDisplay} Any Time
            </div>
          </div>
        </div>
      </section>

      {/* Band 11: Dark #1C272B 4-Column Footer */}
      <footer className="bg-[#1C272B] text-slate-300">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-9 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {/* Col 1: Uploaded Central Towing Logo + About */}
          <div className="space-y-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/central-towing-logo-dark.png"
              alt="Central Towing Logo"
              className="h-12 w-auto object-contain"
            />
            <p className="text-[12.5px] leading-relaxed text-slate-400">
              Serving St. Cloud, Minnesota and neighboring communities since{" "}
              {CENTRAL_TOWING_INFO.operatingSince} with 24/7 light and
              medium-duty towing, accident recovery, and transparent upfront
              pricing.
            </p>
          </div>

          {/* Col 2: USEFUL LINKS */}
          <div>
            <h4 className="font-heading text-[13px] font-bold uppercase tracking-wider text-white">
              Useful Links
            </h4>
            <div className="mt-2 h-[2px] w-7 bg-[#F95E17]" />
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-[12.5px] text-slate-400">
              <a href="#home" className="hover:text-[#F95E17]">
                Home
              </a>
              <a href="#offer" className="hover:text-[#F95E17]">
                What We Offer
              </a>
              <a href="#services" className="hover:text-[#F95E17]">
                Our Services
              </a>
              <a href="#quote" className="hover:text-[#F95E17]">
                Join Our Team
              </a>
              <a href="#quote" className="hover:text-[#60A5FA]">
                Get a Quote
              </a>
              <a href="#blog" className="hover:text-[#60A5FA]">
                Guides
              </a>
              <a href="#reviews" className="hover:text-[#60A5FA]">
                Reviews
              </a>
              <a href="#faqs" className="hover:text-[#60A5FA]">
                General FAQs
              </a>
            </div>
          </div>

          {/* Col 3: GET IN TOUCH */}
          <div>
            <h4 className="font-heading text-[13px] font-bold uppercase tracking-wider text-white">
              Get In Touch
            </h4>
            <div className="mt-2 h-[2px] w-7 bg-[#1D5FD6]" />
            <ul className="mt-4 space-y-2.5 text-[12.5px] text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F95E17]" />
                <span>{CENTRAL_TOWING_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneCall className="h-4 w-4 shrink-0 text-[#60A5FA]" />
                <a
                  href={CENTRAL_TOWING_INFO.phoneHref}
                  className="font-semibold text-white hover:text-[#F95E17]"
                >
                  {CENTRAL_TOWING_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#F95E17]" />
                <span>{CENTRAL_TOWING_INFO.hours}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-[#60A5FA]" />
                <a
                  href={CENTRAL_TOWING_INFO.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#60A5FA]"
                >
                  centraltowing.net
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: SERVICE AREAS */}
          <div>
            <h4 className="font-heading text-[13px] font-bold uppercase tracking-wider text-white">
              Service Areas
            </h4>
            <div className="mt-2 h-[2px] w-7 bg-[#F95E17]" />
            <div className="mt-4 flex flex-wrap gap-1.5">
              {CENTRAL_TOWING_INFO.primaryAreas.map((city) => (
                <span
                  key={city}
                  className="rounded border border-[#60A5FA]/30 bg-[#141C20] px-2.5 py-1 text-[11.5px] text-slate-200"
                >
                  {city}
                </span>
              ))}
            </div>
            <p className="mt-3 text-[12px] text-slate-400">
              Major credit/debit cards, cash, digital payments &amp; most major
              insurance providers accepted.
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 bg-[#141C20] py-4 text-center text-[11.5px] text-slate-400">
          © 2026 {CENTRAL_TOWING_INFO.businessName} •{" "}
          {CENTRAL_TOWING_INFO.address} • Dispatch:{" "}
          <a
            href={CENTRAL_TOWING_INFO.phoneHref}
            className="font-semibold text-[#F95E17] hover:underline"
          >
            {CENTRAL_TOWING_INFO.phoneDisplay}
          </a>
        </div>
      </footer>
    </>
  );
}
