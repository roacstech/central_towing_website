import type { FaqItem } from "@/data/centralTowingContent";

export const CONTACT_PAGE_CONTENT = {
  seo: {
    title: "Contact Central Towing | 24/7 Dispatch in St. Cloud, MN — (320) 309-3361",
    description:
      "Contact Central Towing at (320) 309-3361 or info@centraltowing.net for 24/7 towing and roadside assistance in St. Cloud, MN.",
  },
  hero: {
    headlineLead: "Contact",
    headlineAccent: "Us",
    image: "/images/hero-poster.jpg",
    imageAlt:
      "Central Towing operator standing beside an amber-lit flatbed tow truck at roadside dusk",
  },
  enquirySection: {
    eyebrow: "SEND AN ENQUIRY",
    heading: "Request Service Details or Upfront Pricing",
    locationNote: "Call ahead before visiting—dispatch operates 24/7 by phone.",
    embedMapUrl:
      "https://maps.google.com/maps?q=1136%20Kuhn%20Dr%2C%20St.%20Cloud%2C%20MN%2056301&t=&z=14&ie=UTF8&iwloc=&output=embed",
  },
  faqs: [
    {
      id: "contact-faq-247",
      question: "Is Central Towing available 24/7?",
      answer:
        "Yes. Central Towing Service dispatches 24/7/365, including nights, weekends, and holidays.",
    },
    {
      id: "contact-faq-areas",
      question: "Which areas do you serve?",
      answer:
        "We serve St. Cloud, Sartell, Sauk Rapids, Waite Park, St. Joseph, and nearby I-94, Hwy 10, Hwy 15, and Hwy 23 corridors.",
    },
    {
      id: "contact-faq-vehicles",
      question: "What types of vehicles can you tow?",
      answer:
        "Cars, SUVs, AWD vehicles, pickups, motorcycles, and Class 4–6 commercial vehicles up to 26,000 lbs GVWR.",
    },
    {
      id: "contact-faq-request",
      question: "How do I request emergency towing?",
      answer:
        "Call (320) 309-3361 to speak with dispatch directly for immediate truck assignment and an ETA.",
    },
    {
      id: "contact-faq-roadside",
      question: "Do you provide roadside assistance?",
      answer:
        "Yes—jump-starts, flat tire changes, lockouts, fuel delivery, and snow or ditch winch-outs.",
    },
    {
      id: "contact-faq-info",
      question: "What information should I provide when requesting a tow?",
      answer:
        "Share your pickup location, vehicle make/model, condition, and intended drop-off destination.",
    },
  ] as FaqItem[],
  finalCta: {
    headline: "Vehicle Trouble? Let's Get You Moving.",
    description:
      "Contact Central Towing for professional towing and roadside assistance.",
    ctaLabel: "Call (320) 309-3361",
  },
};
