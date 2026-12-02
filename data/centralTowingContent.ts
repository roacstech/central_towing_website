export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | "truck"
    | "shield"
    | "alert"
    | "battery"
    | "key"
    | "bike";
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  iconName: "calendar" | "star" | "weight" | "clock";
}

export interface BlogArticle {
  id: string;
  title: string;
  dateLabel: string;
  excerpt: string;
  fullText: string[];
  image: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  sourceLabel: string;
  rating: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ServiceAreaCommunity {
  name: string;
  xPercent: number;
  yPercent: number;
  note: string;
  isPrimary?: boolean;
}

export const CENTRAL_TOWING_INFO = {
  businessName: "Central Towing Service",
  shortName: "Central Towing",
  websiteUrl: "https://centraltowing.net/",
  phoneDisplay: "(320) 309-3361",
  phoneHref: "tel:+13203093361",
  address: "1136 Kuhn Dr, St. Cloud, MN 56301",
  regionLabel: "St. Cloud, Minnesota & Central MN",
  operatingSince: "2022",
  hours: "24 Hours / 7 Days a Week / 365 Days",
  googleRating: "4.7",
  capacityRange: "Class 4–6 (10,000–26,000 lbs GVWR)",
  primaryAreas: [
    "St. Cloud",
    "Sartell",
    "Sauk Rapids",
    "Waite Park",
    "St. Joseph",
  ],
};

export const HERO_COPY = {
  eyebrow: "ST. CLOUD, MINNESOTA • OPERATING SINCE 2022",
  titleTop: "WE PROVIDE HIGHEST QUALITY",
  titleAccent: "TOWING & ROADSIDE SERVICES",
  subtitle:
    "24/7/365 emergency dispatch out of St. Cloud, MN — fast light and medium-duty towing, accident recovery, and transparent upfront pricing with zero hidden fees.",
};

export const OFFER_SECTION = {
  headingLight: "WHAT",
  headingBold: "WE OFFER",
  subCaption: "PROFESSIONAL 24/7 TOWING IN ST. CLOUD & CENTRAL MINNESOTA",
  description:
    "Operating since 2022 from 1136 Kuhn Dr in St. Cloud, Central Towing Service handles everyday motorist breakdowns as well as commercial Class 4–6 fleet needs. We focus on honest communication, prompt arrival times, damage-free vehicle care, and clear pricing before dispatch.",
  bullets: [
    "24/7/365 Emergency Dispatch (Nights, Weekends & Holidays)",
    "Light-Duty Cars, SUVs, Pickups & Motorcycles",
    "Medium-Duty Class 4–6 Box Trucks & RVs (10k–26k lbs GVWR)",
    "Upfront Quotes & Transparent Pricing — No Hidden Fees",
    "Drop-Off Confirmation Photos & Insurance Coordination",
  ],
};

export const STATS_ITEMS: StatItem[] = [
  {
    id: "since",
    value: "2022",
    label: "Serving St. Cloud Since",
    iconName: "calendar",
  },
  {
    id: "rating",
    value: "4.7★",
    label: "Public Google Rating",
    iconName: "star",
  },
  {
    id: "capacity",
    value: "26K lbs",
    label: "Class 4–6 GVWR Capacity",
    iconName: "weight",
  },
  {
    id: "availability",
    value: "24/7",
    label: "365-Day Emergency Dispatch",
    iconName: "clock",
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: "light-duty",
    title: "Light-Duty Towing",
    description:
      "Safe flatbed and wheel-lift towing for everyday sedans, SUVs, pickup trucks, all-wheel-drive vehicles, and lowered cars across St. Cloud.",
    iconName: "truck",
  },
  {
    id: "medium-duty",
    title: "Medium-Duty Towing",
    description:
      "Heavy-capable Class 4–6 recovery equipment rated for 10,000 to 26,000 lbs GVWR, including box trucks, commercial work vans, and small RVs.",
    iconName: "shield",
  },
  {
    id: "recovery",
    title: "Accident Recovery & Winch-Outs",
    description:
      "Prompt collision scene clearance and controlled winching for vehicles stuck in Minnesota snowbanks, mud, off-road shoulders, or ditches.",
    iconName: "alert",
  },
  {
    id: "jump-tire",
    title: "Jump-Starts & Tire Changes",
    description:
      "Fast roadside dead-battery jump-starts and safe on-site flat tire swaps so you can get moving again without waiting for a shop tow.",
    iconName: "battery",
  },
  {
    id: "lockout-fuel",
    title: "Lockouts & Fuel Delivery",
    description:
      "Damage-free vehicle unlocking when keys are locked inside, plus emergency gasoline or diesel delivery straight to your roadside location.",
    iconName: "key",
  },
  {
    id: "motorcycle",
    title: "Motorcycle Towing",
    description:
      "Dedicated soft-strap tie-down systems and low-angle flatbed loading designed specifically to protect motorcycles during short or long hauls.",
    iconName: "bike",
  },
];

export const CAREERS_COPY = {
  headingLight: "JOIN",
  headingBold: "OUR TEAM",
  subCaption: "HIRING TOW TRUCK DRIVERS & OPERATORS IN ST. CLOUD, MN",
  description:
    "Central Towing Service regularly hires dependable flatbed and recovery truck operators in the St. Cloud area. Positions feature on-the-job training, flexible day, night, and overnight shifts, and competitive full-time or contract packages for safety-minded drivers.",
  requirements: [
    "Valid driver's license (CDL or commercial endorsements by truck class)",
    "Strong commitment to roadside safety & equipment care",
    "Mechanical aptitude & calm customer service communication",
  ],
};

export const BLOG_GUIDES: BlogArticle[] = [
  {
    id: "dispatch-info",
    title: "What Info Dispatch Needs When You Call for a Tow",
    dateLabel: "DISPATCH GUIDE • ST. CLOUD, MN",
    image: "/images/blog-dispatch.jpg",
    excerpt:
      "Share your exact street or highway milepost, vehicle make and model, and issue details so Central Towing dispatches the exact truck and gear required.",
    fullText: [
      "When you call Central Towing Service at (320) 309-3361, giving our 24/7 dispatcher clear details helps shorten your roadside wait.",
      "Let dispatch know your exact location or nearest landmark/highway exit (such as I-94, Hwy 10, or Hwy 15 around St. Cloud), your vehicle make/model or weight class (light-duty passenger car vs. Class 4–6 box truck), and whether all four wheels roll or a winch-out is needed.",
      "Whenever situations allow, our dispatcher provides a transparent upfront quote over the phone before rolling a truck—with zero hidden fees.",
    ],
  },
  {
    id: "upfront-pricing",
    title: "Upfront Quotes & What Affects Your Towing Cost",
    dateLabel: "TRANSPARENT PRICING • CENTRAL MN",
    image: "/images/blog-loading.jpg",
    excerpt:
      "Because every roadside scene is unique, Central Towing provides clear upfront phone quotes tailored to location, vehicle class, and recovery scope.",
    fullText: [
      "Rather than rigid guesswork rates that surprise drivers later, Central Towing Service calculates fair pricing based on hookup type, loaded mileage, vehicle size (light-duty vs. 10,000–26,000 lbs GVWR medium-duty), and any winching required.",
      "We accept major credit and debit cards, cash, and standard digital payments, and we work smoothly with most major auto insurance providers.",
      "Call (320) 309-3361 anytime day or night for an honest quote before dispatch.",
    ],
  },
  {
    id: "winter-recovery",
    title: "Cold-Weather Winch-Outs & Careful Drop-Off Delivery",
    dateLabel: "24/7 RECOVERY • MINNESOTA",
    image: "/images/blog-recovery.jpg",
    excerpt:
      "From snowy St. Cloud commutes to late-night battery failures, our operators protect your vehicle from hookup to repair-shop photo confirmation.",
    fullText: [
      "Central Minnesota winters demand responsive recovery operators who know local highways and rural roads around St. Cloud, Sartell, Sauk Rapids, Waite Park, and St. Joseph.",
      "Whether your SUV slid off an icy shoulder or a commercial delivery truck stalled after hours, we dispatch 24 hours a day—including weekends and holidays.",
      "Need your vehicle dropped at a repair shop after hours? Our drivers routinely text confirmation photos showing exactly where your vehicle is safely parked.",
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "review-1",
    quote:
      "Fast arrival time even during a stressful roadside breakdown near St. Cloud. The driver was friendly, careful with loading, and texted a photo once the car was safely parked at our repair shop.",
    author: "St. Cloud Local Driver",
    sourceLabel: "4.7★ Public Google Review Feedback",
    rating: "★★★★★",
  },
  {
    id: "review-2",
    quote:
      "Clear communication from dispatch to drop-off and honest upfront pricing before the truck even rolled out. Great handling of lowered and everyday vehicles without a scratch.",
    author: "Central MN Motorist",
    sourceLabel: "Verified Customer Experience Theme",
    rating: "★★★★★",
  },
  {
    id: "review-3",
    quote:
      "Responsive ownership and reliable 24/7 dispatch when our commercial truck needed medium-duty towing in Waite Park. Professional operators who truly care about resolving issues fast.",
    author: "Commercial Fleet Client",
    sourceLabel: "St. Cloud Area Chamber / Google Reviews",
    rating: "★★★★★",
  },
];

export const SERVICE_AREA_PINS: ServiceAreaCommunity[] = [
  {
    name: "Sartell",
    xPercent: 45,
    yPercent: 25,
    note: "Fast light & medium-duty coverage",
  },
  {
    name: "Sauk Rapids",
    xPercent: 60,
    yPercent: 31,
    note: "Hwy 10 & Benton County corridors",
  },
  {
    name: "St. Joseph",
    xPercent: 24,
    yPercent: 49,
    note: "I-94 West & college corridor dispatch",
  },
  {
    name: "St. Cloud HQ",
    xPercent: 51,
    yPercent: 52,
    note: "1136 Kuhn Dr, St. Cloud, MN 56301",
    isPrimary: true,
  },
  {
    name: "Waite Park",
    xPercent: 39,
    yPercent: 62,
    note: "Division St & Hwy 15 roadside service",
  },
];

export const FAQS_LIST: FaqItem[] = [
  {
    id: "faq-247",
    question: "Do you offer 24/7 emergency towing & roadside assistance?",
    answer:
      "Yes. Central Towing Service operates 24 hours a day, 7 days a week, 365 days a year—including nights, weekends, and holidays—dispatching across St. Cloud, Sartell, Sauk Rapids, Waite Park, and St. Joseph.",
  },
  {
    id: "faq-info",
    question: "What information is needed when calling for a tow?",
    answer:
      "When calling (320) 309-3361, please share your exact location or nearest landmark/highway milepost, your vehicle type/make/model, and a brief description of the breakdown so our dispatcher sends the proper truck and equipment.",
  },
  {
    id: "faq-pricing",
    question: "How does your pricing work — are quotes upfront?",
    answer:
      "Yes. Because towing costs vary by location, distance, vehicle class, and recovery situation, we provide transparent, upfront quotes over the phone before dispatching whenever possible, with zero hidden fees.",
  },
  {
    id: "faq-vehicles",
    question: "What vehicle sizes can Central Towing haul?",
    answer:
      "We handle light-duty passenger cars, SUVs, pickup trucks, motorcycles, and lowered/AWD vehicles as well as medium-duty Class 4–6 commercial vehicles, box trucks, and small RVs rated from 10,000 to 26,000 lbs GVWR.",
  },
  {
    id: "faq-payment",
    question: "What payment methods & insurance options do you accept?",
    answer:
      "We accept major credit and debit cards, cash, and standard digital payments, and we work smoothly with most major auto insurance providers for towing and roadside claims.",
  },
];
