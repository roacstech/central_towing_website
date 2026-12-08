import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CENTRAL_TOWING_INFO } from "@/data/centralTowingContent";

export default function PrivacyPolicyPage() {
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
            Privacy Policy
          </h1>
          <p className="mt-2 text-[14.5px] text-slate-500">
            {CENTRAL_TOWING_INFO.businessName} &bull; {CENTRAL_TOWING_INFO.address}
          </p>

          <div className="mt-6 space-y-5 text-[16.5px] leading-relaxed">
            <section>
              <h2 className="font-heading text-[16px] font-bold text-[#1C272B]">
                Information We Collect
              </h2>
              <p className="mt-1.5">
                When you call dispatch or submit a quote or driver application
                request, we collect only the details necessary to provide
                towing, roadside assistance, or employment follow-up—such as
                your name, phone number, vehicle description, and pickup or
                drop-off location.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-[16px] font-bold text-[#1C272B]">
                How We Use Information
              </h2>
              <p className="mt-1.5">
                Dispatch information is used strictly to send the proper towing
                equipment, share arrival updates, coordinate roadside or
                insurance-assisted service, and respond to direct inquiries. We
                do not sell customer contact details to third parties.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-[16px] font-bold text-[#1C272B]">
                Questions &amp; Dispatch Contact
              </h2>
              <p className="mt-1.5">
                For privacy questions or dispatch assistance, call{" "}
                <a
                  href={CENTRAL_TOWING_INFO.phoneHref}
                  className="font-semibold text-[#1D5FD6] hover:text-[#F95E17]"
                >
                  {CENTRAL_TOWING_INFO.phoneDisplay}
                </a>{" "}
                or write to{" "}
                <a
                  href="mailto:info@centraltowing.net"
                  className="font-semibold text-[#1D5FD6] hover:text-[#F95E17]"
                >
                  info@centraltowing.net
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
