import React from "react";
import { SiteNavbarHero } from "@/components/SiteNavbarHero";
import { OfferAndStatsSections } from "@/components/OfferAndStatsSections";
import { CoverageAreaSection } from "@/components/CoverageAreaSection";
import { BlogAndTestimonialsSection } from "@/components/BlogAndTestimonialsSection";
import { FaqSection, FooterSection } from "@/components/FaqMapAndFooter";
import { TeamAndQuoteBand } from "@/components/TeamAndQuoteBand";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full bg-white text-slate-800">
      <SiteNavbarHero />
      <OfferAndStatsSections />
      <CoverageAreaSection />
      <BlogAndTestimonialsSection />
      <FaqSection />
      <TeamAndQuoteBand />
      <FooterSection />
    </main>
  );
}
