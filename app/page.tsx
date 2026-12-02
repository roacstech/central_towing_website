import React from "react";
import { SiteNavbarHero } from "@/components/SiteNavbarHero";
import { OfferAndStatsSections } from "@/components/OfferAndStatsSections";
import { TeamAndQuoteBand } from "@/components/TeamAndQuoteBand";
import { BlogAndTestimonialsSection } from "@/components/BlogAndTestimonialsSection";
import { FaqMapAndFooter } from "@/components/FaqMapAndFooter";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full bg-white text-slate-800">
      <SiteNavbarHero />
      <OfferAndStatsSections />
      <TeamAndQuoteBand />
      <BlogAndTestimonialsSection />
      <FaqMapAndFooter />
    </main>
  );
}
