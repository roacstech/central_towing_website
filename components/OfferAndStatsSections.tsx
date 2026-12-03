import React from "react";
import { AboutCentralTowingSection } from "@/components/AboutCentralTowingSection";
import { AnimatedStatsStrip } from "@/components/AnimatedStatsStrip";
import { WhyCentralTowingSection } from "@/components/WhyCentralTowingSection";
import { OurServicesSection } from "@/components/OurServicesSection";

export function OfferAndStatsSections() {
  return (
    <>
      {/* Band 3: ABOUT CENTRAL TOWING */}
      <AboutCentralTowingSection />

      {/* Band 4: Minimal Stats Strip */}
      <AnimatedStatsStrip />

      {/* Band 4B: WHY CENTRAL TOWING */}
      <WhyCentralTowingSection />

      {/* Band 5: OUR SERVICES (Horizontal Image Cards + Left/Right Navigation Arrows) */}
      <OurServicesSection />
    </>
  );
}
