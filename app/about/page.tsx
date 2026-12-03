import type { Metadata } from "next";
import React from "react";
import { SiteNavbar } from "@/components/SiteNavbar";
import {
  AboutFinalCtaSection,
  AboutHeroSection,
  AboutWhyChooseSection,
  CompanyStatsBand,
  EquipmentGallerySection,
  OurCommitmentSection,
  OurStorySection,
} from "@/components/AboutPageSections";
import { CoverageAreaSection } from "@/components/CoverageAreaSection";
import { FooterSection } from "@/components/FaqMapAndFooter";

export const metadata: Metadata = {
  title: "About Us | Central Towing Service — St. Cloud, MN",
  description:
    "Learn about Central Towing Service in St. Cloud, Minnesota. Serving drivers and fleets 24/7 since 2022 with light- and medium-duty towing up to 26,000 lbs GVWR.",
};

export default function AboutPage() {
  return (
    <div className="font-[family-name:var(--font-inter)] min-h-screen w-full bg-[#F5F6F7] text-[#17232C]">
      <SiteNavbar />

      <main className="font-inter-page">
        {/* 1. About Hero */}
        <AboutHeroSection />

        {/* 2. Our Story */}
        <OurStorySection />

        {/* 3. Company Statistics */}
        <CompanyStatsBand />

        {/* 4. Why Choose Central Towing */}
        <AboutWhyChooseSection />

        {/* 5. Equipment & Capabilities */}
        <EquipmentGallerySection />

        {/* 6. Our Service Area (Reuses Interactive US Coverage Map) */}
        <CoverageAreaSection />

        {/* 7. Our Commitment (Full-Width Photographic Section) */}
        <OurCommitmentSection />

        {/* 8. Final Contact CTA */}
        <AboutFinalCtaSection />
      </main>

      <FooterSection />
    </div>
  );
}
