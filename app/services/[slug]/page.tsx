import type { Metadata } from "next";
import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import { SiteNavbar } from "@/components/SiteNavbar";
import { FooterSection } from "@/components/FaqMapAndFooter";
import { ServiceDetailPageView } from "@/components/ServiceDetailSections";
import {
  SERVICE_DETAILS_BY_SLUG,
  SERVICE_DETAILS_LIST,
} from "@/data/serviceDetailData";

export function generateStaticParams() {
  return SERVICE_DETAILS_LIST.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_DETAILS_BY_SLUG[slug];

  if (!service) {
    return {
      title: "Service Not Found | Central Towing Service",
    };
  }

  return {
    title: service.seoTitle,
    description: service.seoDescription,
  };
}

function ServiceDetailShellFallback() {
  return (
    <main className="min-h-screen bg-[#17232C] pt-28 pb-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="h-4 w-48 animate-pulse rounded bg-white/10" />
        <div className="mt-6 h-12 max-w-2xl animate-pulse rounded bg-white/15" />
        <div className="mt-4 h-6 max-w-xl animate-pulse rounded bg-white/10" />
      </div>
    </main>
  );
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICE_DETAILS_BY_SLUG[slug];

  if (!service) {
    notFound();
  }

  return <ServiceDetailPageView service={service} />;
}

export default function ServiceDetailPage({
  params,
}: PageProps<"/services/[slug]">) {
  return (
    <div className="min-h-screen w-full bg-[#F5F6F7] text-[#17232C]">
      <SiteNavbar />
      <Suspense fallback={<ServiceDetailShellFallback />}>
        <ServiceDetailContent params={params} />
      </Suspense>
      <FooterSection />
    </div>
  );
}
