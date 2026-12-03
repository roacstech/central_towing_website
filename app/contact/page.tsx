import type { Metadata } from "next";
import React from "react";
import { SiteNavbar } from "@/components/SiteNavbar";
import { FooterSection } from "@/components/FaqMapAndFooter";
import { ContactPageView } from "@/components/ContactPageSections";
import { CONTACT_PAGE_CONTENT } from "@/data/contactPageData";

export const metadata: Metadata = {
  title: CONTACT_PAGE_CONTENT.seo.title,
  description: CONTACT_PAGE_CONTENT.seo.description,
};

export default function ContactPage() {
  return (
    <div className="font-[family-name:var(--font-inter)] min-h-screen w-full bg-[#F5F6F7] text-[#17232C]">
      <SiteNavbar />
      <ContactPageView />
      <FooterSection />
    </div>
  );
}
