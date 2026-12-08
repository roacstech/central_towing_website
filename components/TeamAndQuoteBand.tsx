"use client";

import React, { useState } from "react";
import { CheckCircle2, PhoneCall, X } from "lucide-react";
import {
  CAREERS_COPY,
  CENTRAL_TOWING_INFO,
  SERVICES_LIST,
} from "@/data/centralTowingContent";
import { SectionHeader } from "@/components/SectionHeader";
import { useScrollReveal } from "@/lib/useScrollReveal";

export function TeamAndQuoteBand() {
  const { ref: sectionRef, isVisible } = useScrollReveal<HTMLElement>(0.1);

  const [applyOpen, setApplyOpen] = useState(false);
  const [applySubmitted, setApplySubmitted] = useState(false);
  const [applicantName, setApplicantName] = useState("");
  const [applicantPhone, setApplicantPhone] = useState("");
  const [applicantLicense, setApplicantLicense] = useState("Class A / B CDL");
  const [applicantShift, setApplicantShift] = useState("Flexible / All Shifts");

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [serviceType, setServiceType] = useState(SERVICES_LIST[0].title);
  const [vehicleDetails, setVehicleDetails] = useState("");
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !pickup.trim()) return;
    setQuoteSubmitted(true);
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim() || !applicantPhone.trim()) return;
    setApplySubmitted(true);
  };

  const inputCls =
    "w-full border border-white/15 bg-[#141C20] px-3.5 py-2.5 text-[16px] text-white placeholder:text-slate-400 transition-all duration-200 ease-out hover:border-white/30 focus:border-[#F95E17] focus:bg-[#192328] focus:shadow-[0_0_0_3px_rgba(249,94,23,0.18)] focus:outline-none sm:text-[13px]";

  return (
    <section
      id="quote"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#1C272B]"
    >
      {/* Centered Hanging Realistic Tow Hook Placed Flush Inside Top Edge with Lower, Sway & Hover Animation */}
      <div
        className="pointer-events-auto absolute top-0 left-1/2 z-20 -translate-x-1/2 cursor-grab active:cursor-grabbing"
        aria-hidden="true"
      >
        <div
          className={`transform-gpu transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "-translate-y-full opacity-0"
          }`}
        >
          <div className="hook-hover-target">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/tow-hook.png"
              alt=""
              draggable={false}
              className="animate-hook-sway h-24 w-auto select-none object-contain drop-shadow-[0_8px_14px_rgba(0,0,0,0.45)] sm:h-28"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left Orange (#F95E17) Panel: JOIN OUR TEAM */}
        <div className="bg-[#F95E17] px-5 pt-28 pb-14 text-white sm:px-12 sm:pt-32 sm:pb-16 lg:py-20">
          <div
            style={{ transitionDelay: isVisible ? "80ms" : "0ms" }}
            className={`mx-auto max-w-lg text-center transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:ml-auto lg:mr-6 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <SectionHeader
              headingLight={CAREERS_COPY.headingLight}
              headingBold={CAREERS_COPY.headingBold}
              subCaption={CAREERS_COPY.subCaption}
              align="center"
              theme="orange"
            />

            <p className="mt-6 text-[15.5px] leading-relaxed text-white/95">
              {CAREERS_COPY.description}
            </p>

            <ul className="mt-5 space-y-1.5 text-[12.5px] font-semibold text-white">
              {CAREERS_COPY.requirements.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => {
                setApplySubmitted(false);
                setApplyOpen(true);
              }}
              className="mt-7 inline-flex cursor-pointer items-center justify-center bg-[#1C272B] px-7 py-3 font-heading text-[12px] font-bold uppercase tracking-[0.12em] text-white shadow-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#141C20] hover:shadow-[0_10px_24px_rgba(0,0,0,0.3)] active:translate-y-0"
            >
              APPLY TODAY
            </button>
          </div>
        </div>

        {/* Right Charcoal (#1C272B) Panel: GET A QUOTE */}
        <div className="bg-[#1C272B] px-5 py-14 text-white sm:px-12 sm:py-16 lg:py-20">
          <div
            style={{ transitionDelay: isVisible ? "160ms" : "0ms" }}
            className={`mx-auto max-w-lg transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:ml-6 lg:mr-auto ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <SectionHeader
              headingLight="GET A"
              headingBold="QUOTE"
              subCaption="TRANSPARENT UPFRONT PRICING — ZERO HIDDEN FEES"
              align="center"
              theme="dark"
              accent="blue"
            />

            {quoteSubmitted ? (
              <div className="animate-modal-pop mt-7 rounded border border-[#1D5FD6]/50 bg-[#141C20] p-6 text-center space-y-3">
                <CheckCircle2 className="mx-auto h-9 w-9 text-[#F95E17]" />
                <h3 className="font-heading text-[18px] font-bold text-white">
                  Quote Request Prepared for {fullName}
                </h3>
                <p className="text-[15px] text-slate-300 leading-relaxed">
                  Service:{" "}
                  <span className="text-white font-semibold">{serviceType}</span>
                  {" • "}Pickup:{" "}
                  <span className="text-white font-semibold">{pickup}</span>
                  {dropoff ? ` → ${dropoff}` : ""}. For immediate 24/7 dispatch and
                  live upfront quote confirmation, call our St. Cloud line directly:
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <a
                    href={CENTRAL_TOWING_INFO.phoneHref}
                    className="inline-flex items-center gap-2 bg-[#F95E17] px-5 py-2.5 text-[12px] font-extrabold uppercase tracking-wider text-white hover:bg-[#DF4C09]"
                  >
                    <PhoneCall className="h-4 w-4" />
                    Call {CENTRAL_TOWING_INFO.phoneDisplay}
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setQuoteSubmitted(false);
                      setFullName("");
                      setPhone("");
                      setPickup("");
                      setDropoff("");
                      setVehicleDetails("");
                    }}
                    className="cursor-pointer border border-[#60A5FA]/40 px-4 py-2.5 text-[12px] font-semibold text-[#93C5FD] hover:border-[#60A5FA] hover:text-white"
                  >
                    New Quote
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleQuoteSubmit} className="mt-7 space-y-3.5">
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full Name"
                    className={inputCls}
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone Number"
                    className={inputCls}
                  />
                  <input
                    type="text"
                    required
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    placeholder="Pickup Location (St. Cloud / Hwy)"
                    className={inputCls}
                  />
                  <input
                    type="text"
                    value={dropoff}
                    onChange={(e) => setDropoff(e.target.value)}
                    placeholder="Drop-off Location / Repair Shop"
                    className={inputCls}
                  />
                  <select
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    aria-label="Service Type"
                    className={inputCls}
                  >
                    {SERVICES_LIST.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={vehicleDetails}
                    onChange={(e) => setVehicleDetails(e.target.value)}
                    placeholder="Vehicle Make / Model / Issue"
                    className={inputCls}
                  />
                </div>

                <div className="flex flex-col items-stretch justify-center gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
                  <button
                    type="submit"
                    className="inline-flex w-full cursor-pointer items-center justify-center bg-[#F95E17] px-8 py-3 font-heading text-[12px] font-extrabold uppercase tracking-[0.12em] text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#DF4C09] hover:shadow-[0_10px_24px_rgba(249,94,23,0.35)] active:translate-y-0 sm:w-auto"
                  >
                    SUBMIT NOW
                  </button>
                  <a
                    href={CENTRAL_TOWING_INFO.phoneHref}
                    className="group inline-flex w-full items-center justify-center gap-1.5 bg-[#1D5FD6] px-6 py-3 font-heading text-[12px] font-bold uppercase tracking-[0.1em] text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#1749A8] hover:shadow-[0_10px_24px_rgba(29,95,214,0.35)] active:translate-y-0 sm:w-auto"
                  >
                    <PhoneCall className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-12" />
                    Call Now
                  </a>
                </div>
                <p className="text-center text-[11.5px] text-slate-400">
                  Stranded right now? Call{" "}
                  <a
                    href={CENTRAL_TOWING_INFO.phoneHref}
                    className="font-bold text-[#60A5FA] hover:underline"
                  >
                    {CENTRAL_TOWING_INFO.phoneDisplay}
                  </a>{" "}
                  for fastest emergency dispatch.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Career Application Modal */}
      {applyOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-[2px]">
          <div className="animate-modal-pop max-h-[90dvh] w-full max-w-md overflow-y-auto border border-slate-700 bg-[#1C272B] p-5 text-white shadow-2xl sm:p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h3 className="font-heading text-[18px] font-bold uppercase text-white">
                  Apply — Tow Truck Operator
                </h3>
                <p className="text-[11.5px] text-[#93C5FD]">
                  Central Towing Service • {CENTRAL_TOWING_INFO.address}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setApplyOpen(false)}
                aria-label="Close application dialog"
                className="cursor-pointer text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {applySubmitted ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="mx-auto h-9 w-9 text-[#F95E17]" />
                <p className="text-[14px] font-semibold">
                  Thank you, {applicantName}!
                </p>
                <p className="text-[12.5px] text-slate-300">
                  Your operator interest ({applicantLicense}, {applicantShift}) has
                  been noted. You may also call our St. Cloud office directly at{" "}
                  <a
                    href={CENTRAL_TOWING_INFO.phoneHref}
                    className="font-bold text-[#F95E17] hover:underline"
                  >
                    {CENTRAL_TOWING_INFO.phoneDisplay}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setApplyOpen(false)}
                  className="mt-2 cursor-pointer bg-[#1D5FD6] px-6 py-2 text-[12px] font-extrabold uppercase text-white hover:bg-[#1749A8]"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="mt-4 space-y-3">
                <input
                  type="text"
                  required
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  placeholder="Full Name"
                  className={inputCls}
                />
                <input
                  type="tel"
                  required
                  value={applicantPhone}
                  onChange={(e) => setApplicantPhone(e.target.value)}
                  placeholder="Phone Number"
                  className={inputCls}
                />
                <select
                  value={applicantLicense}
                  onChange={(e) => setApplicantLicense(e.target.value)}
                  aria-label="Driver License Class"
                  className={inputCls}
                >
                  <option>Class A / B CDL</option>
                  <option>Class D / Standard Commercial Experience</option>
                  <option>Flatbed / Wheel-Lift Operator Experience</option>
                </select>
                <select
                  value={applicantShift}
                  onChange={(e) => setApplicantShift(e.target.value)}
                  aria-label="Preferred Shift"
                  className={inputCls}
                >
                  <option>Flexible / All Shifts</option>
                  <option>Day Shift</option>
                  <option>Evening / Overnight Shift</option>
                  <option>Weekend Dispatch</option>
                </select>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setApplyOpen(false)}
                    className="cursor-pointer border border-white/20 px-4 py-2 text-[12px] font-semibold text-slate-300 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="cursor-pointer bg-[#F95E17] px-5 py-2 text-[12px] font-extrabold uppercase text-white hover:bg-[#DF4C09]"
                  >
                    Submit Application
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
