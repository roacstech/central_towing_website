import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CENTRAL_TOWING_INFO } from "@/data/centralTowingContent";

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F8FAFC] py-10 text-slate-700 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#1D5FD6] transition-colors hover:text-[#F95E17]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:mt-6 sm:p-10">
          <h1 className="font-heading text-2xl font-extrabold text-[#1C272B] sm:text-3xl">
            Terms of Service
          </h1>
          <p className="mt-2 text-[14.5px] text-slate-500">
            {CENTRAL_TOWING_INFO.businessName} &bull; {CENTRAL_TOWING_INFO.address}
          </p>

          <div className="mt-6 space-y-5 text-[16.5px] leading-relaxed">
            <section>
              <h2 className="font-heading text-[16px] font-bold text-[#1C272B]">
                Service Quotes &amp; Dispatch ETAs
              </h2>
              <p className="mt-1.5">
                Online quote submissions are estimates reviewed by dispatch.
                Arrival times and final service pricing depend on vehicle
                location, equipment requirements, recovery conditions, traffic,
                and weather at the time of service.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-[16px] font-bold text-[#1C272B]">
                Emergency Roadside Priority
              </h2>
              <p className="mt-1.5">
                If your vehicle is in an active lane of traffic or unsafe
                weather, prioritize safety first and contact local emergency
                responders when needed, then call dispatch directly at{" "}
                <a
                  href={CENTRAL_TOWING_INFO.phoneHref}
                  className="font-semibold text-[#1D5FD6] hover:text-[#F95E17]"
                >
                  {CENTRAL_TOWING_INFO.phoneDisplay}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
