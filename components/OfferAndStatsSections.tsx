import React from "react";
import {
  AlertTriangle,
  BatteryCharging,
  Bike,
  Calendar,
  Check,
  Clock,
  KeyRound,
  Shield,
  Star,
  Truck,
  Weight,
} from "lucide-react";
import {
  OFFER_SECTION,
  SERVICES_LIST,
  STATS_ITEMS,
  ServiceItem,
  StatItem,
} from "@/data/centralTowingContent";
import { SectionHeader } from "@/components/SectionHeader";

function renderStatIcon(name: StatItem["iconName"], index: number) {
  const cls =
    index % 2 === 0
      ? "h-7 w-7 text-[#F95E17]"
      : "h-7 w-7 text-[#60A5FA]";
  switch (name) {
    case "calendar":
      return <Calendar className={cls} />;
    case "star":
      return <Star className={cls} />;
    case "weight":
      return <Weight className={cls} />;
    case "clock":
      return <Clock className={cls} />;
  }
}

function renderServiceIcon(name: ServiceItem["iconName"], isBlue: boolean) {
  const cls = `h-6 w-6 transition-colors ${
    isBlue
      ? "text-[#1D5FD6] group-hover:text-white"
      : "text-[#F95E17] group-hover:text-white"
  }`;
  switch (name) {
    case "truck":
      return <Truck className={cls} />;
    case "shield":
      return <Shield className={cls} />;
    case "alert":
      return <AlertTriangle className={cls} />;
    case "battery":
      return <BatteryCharging className={cls} />;
    case "key":
      return <KeyRound className={cls} />;
    case "bike":
      return <Bike className={cls} />;
  }
}

export function OfferAndStatsSections() {
  return (
    <>
      {/* Band 3: WHAT WE OFFER (Orange/Charcoal Truck Showcase Left + Checkmark List Right) */}
      <section id="offer" className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-sm bg-white p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/truck-offer.jpg"
                alt="Central Towing orange and charcoal flatbed tow truck"
                className="mx-auto w-full max-w-[520px] object-contain"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <SectionHeader
              headingLight={OFFER_SECTION.headingLight}
              headingBold={OFFER_SECTION.headingBold}
              subCaption={OFFER_SECTION.subCaption}
              align="left"
              theme="light"
              accent="orange"
            />

            <p className="text-[14px] leading-relaxed text-slate-600">
              {OFFER_SECTION.description}
            </p>

            <ul className="space-y-3 pt-1">
              {OFFER_SECTION.bullets.map((bullet, idx) => {
                const useBlue = idx % 2 === 1;
                return (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-[13.5px] font-medium text-[#1C272B]"
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                        useBlue
                          ? "bg-[#EFF6FF] text-[#1D5FD6]"
                          : "bg-[#FFF2EC] text-[#F95E17]"
                      }`}
                    >
                      <Check className="h-3.5 w-3.5 stroke-[2.75]" />
                    </span>
                    <span>{bullet}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Band 4: Dark #1C272B Charcoal Monochrome 4-Column Stats Counter Strip */}
      <section className="relative overflow-hidden bg-[#1C272B] py-14 text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/stats-bg.jpg"
          alt="Central Towing fleet trucks"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-25 grayscale"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#141C20]/90 via-[#1C272B]/80 to-[#13294B]/85"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 text-center sm:px-6 md:grid-cols-4">
          {STATS_ITEMS.map((stat, idx) => (
            <div key={stat.id} className="flex flex-col items-center space-y-2">
              <div
                className={`mb-1 flex h-12 w-12 items-center justify-center rounded-full border bg-white/5 ${
                  idx % 2 === 0
                    ? "border-[#F95E17]/45"
                    : "border-[#60A5FA]/45"
                }`}
              >
                {renderStatIcon(stat.iconName, idx)}
              </div>
              <div className="font-heading text-[30px] sm:text-[36px] font-extrabold tracking-tight text-white">
                {stat.value}
              </div>
              <div className="text-[12px] font-semibold uppercase tracking-[0.12em] text-slate-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Band 5: OUR SERVICES (Centered 3x2 Grid with Orange & Blue Icons) */}
      <section id="services" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader
            headingLight="OUR"
            headingBold="SERVICES"
            subCaption="COMPLETE LIGHT & MEDIUM-DUTY TOWING ACROSS GREATER ST. CLOUD"
            align="center"
            theme="light"
            accent="blue"
          />

          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES_LIST.map((service, idx) => {
              const isBlue = idx % 2 === 1;
              return (
                <div
                  key={service.id}
                  className="group flex flex-col items-center px-3 text-center transition-transform duration-200 hover:-translate-y-1"
                >
                  <div
                    className={`mb-4 flex h-14 w-14 items-center justify-center rounded-full border-2 shadow-xs transition-colors ${
                      isBlue
                        ? "border-[#1D5FD6] bg-[#EFF6FF] group-hover:bg-[#1D5FD6]"
                        : "border-[#F95E17] bg-[#FFF2EC] group-hover:bg-[#F95E17]"
                    }`}
                  >
                    {renderServiceIcon(service.iconName, isBlue)}
                  </div>
                  <h3 className="font-heading text-[15px] font-bold tracking-wide text-[#1C272B]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-500">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
