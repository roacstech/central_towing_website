export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string;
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

export interface WhyPillarItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imagePos: string;
  alt: string;
  iconName: "mapPin" | "truck" | "message";
}

export type RecoveryCategory =
  | "Flatbed"
  | "Winch-Outs"
  | "Medium-Duty"
  | "Roadside";

export interface RecoveryGalleryItem {
  id: string;
  title: string;
  location: string;
  category: RecoveryCategory;
  image: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  sourceLabel: string;
  avatar: string;
  rating: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ServiceAreaCommunity {
  name: string;
  mapQuery: string;
  corridor: string;
  note: string;
  isPrimary?: boolean;
}

export const CENTRAL_TOWING_INFO = {
  businessName: "Central Towing Service",
  shortName: "Central Towing",
  websiteUrl: "https://centraltowing.net/",
  phoneDisplay: "(320) 309-3361",
  phoneHref: "tel:+13203093361",
  email: "info@centraltowing.net",
  emailHref: "mailto:info@centraltowing.net",
  address: "1136 Kuhn Dr, St. Cloud, MN 56301",
  streetAddress: "1136 Kuhn Dr",
  cityStateZip: "St. Cloud, MN 56301",
  directionsHref:
    "https://www.google.com/maps/search/?api=1&query=1136+Kuhn+Dr,+St.+Cloud,+MN+56301",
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
  titleTop: "Professional Towing",
  titleAccent: "When You Need It Most.",
  subtitle:
    "Fast, professional towing and roadside assistance across St. Cloud and surrounding communities. From everyday breakdowns to medium-duty commercial vehicles, Central Towing Service is ready day or night.",
};

export const ABOUT_SECTION = {
  headingLight: "ABOUT",
  headingBold: "CENTRAL TOWING",
  subCaption: "Local service. Professional response.",
  paragraphs: [
    "Since 2022, Central Towing Service has served St. Cloud and nearby communities with prompt towing, roadside assistance, and vehicle recovery support. Because breakdowns and roadside emergencies happen at any hour, our dispatchers remain on duty 24/7/365—including nights, weekends, and holidays—to get the proper truck and equipment moving toward your location as quickly as possible.",
    "Every call is handled with clear communication, respectful service, and careful attention to your vehicle from arrival to drop-off. Whenever conditions allow, we also provide upfront pricing before service begins so you always know what to expect with zero surprises.",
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
    slug: "light-duty-towing",
    title: "Light-Duty Towing",
    description:
      "Safe flatbed and wheel-lift towing for everyday sedans, SUVs, pickup trucks, all-wheel-drive vehicles, and lowered cars across St. Cloud.",
    image: "/images/service-light-duty.jpg",
    iconName: "truck",
  },
  {
    id: "medium-duty",
    slug: "medium-duty-towing",
    title: "Medium-Duty Towing",
    description:
      "Heavy-capable Class 4–6 recovery equipment rated for 10,000 to 26,000 lbs GVWR, including box trucks, commercial work vans, and small RVs.",
    image: "/images/service-medium-duty.jpg",
    iconName: "shield",
  },
  {
    id: "recovery",
    slug: "accident-recovery",
    title: "Accident Recovery & Winch-Outs",
    description:
      "Prompt collision scene clearance and controlled winching for vehicles stuck in Minnesota snowbanks, mud, off-road shoulders, or ditches.",
    image: "/images/service-recovery.jpg",
    iconName: "alert",
  },
  {
    id: "jump-tire",
    slug: "jump-starts-tire-changes",
    title: "Jump-Starts & Tire Changes",
    description:
      "Fast roadside dead-battery jump-starts and safe on-site flat tire swaps so you can get moving again without waiting for a shop tow.",
    image: "/images/service-jump-tire.jpg",
    iconName: "battery",
  },
  {
    id: "lockout-fuel",
    slug: "lockouts-fuel-delivery",
    title: "Lockouts & Fuel Delivery",
    description:
      "Damage-free vehicle unlocking when keys are locked inside, plus emergency gasoline or diesel delivery straight to your roadside location.",
    image: "/images/service-lockouts-fuel.jpg",
    iconName: "key",
  },
  {
    id: "motorcycle",
    slug: "motorcycle-towing",
    title: "Motorcycle Towing",
    description:
      "Dedicated soft-strap tie-down systems and low-angle flatbed loading designed specifically to protect motorcycles during short or long hauls.",
    image: "/images/service-motorcycle.jpg",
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

export const RECENT_RECOVERIES: RecoveryGalleryItem[] = [
  {
    id: "rec-01",
    title: "Winter Snowbank CR-V Extraction",
    location: "Hwy 15 North, St. Cloud",
    category: "Winch-Outs",
    image: "/images/recoveries/recovery-01.jpg",
  },
  {
    id: "rec-02",
    title: "F-150 Winter Curbside Rollback Tow",
    location: "Sartell, MN",
    category: "Flatbed",
    image: "/images/recoveries/recovery-02.jpg",
  },
  {
    id: "rec-03",
    title: "Highway Shoulder Flat-Tire SUV Load",
    location: "I-94 Westbound, Waite Park",
    category: "Flatbed",
    image: "/images/recoveries/recovery-03.jpg",
  },
  {
    id: "rec-04",
    title: "Missing-Wheel Dollies Flatbed Recovery",
    location: "St. Cloud Residential",
    category: "Roadside",
    image: "/images/recoveries/recovery-04.png",
  },
  {
    id: "rec-05",
    title: "Commercial High-Roof Transit Van Tow",
    location: "St. Cloud Industrial Park",
    category: "Medium-Duty",
    image: "/images/recoveries/recovery-05.jpg",
  },
  {
    id: "rec-06",
    title: "Class 6 Straight Box Truck Axle Haul",
    location: "Hwy 10 Corridor, Sauk Rapids",
    category: "Medium-Duty",
    image: "/images/recoveries/recovery-06.jpg",
  },
  {
    id: "rec-07",
    title: "After-Hours Highway Beacon Recovery",
    location: "I-94 Near St. Joseph",
    category: "Roadside",
    image: "/images/recoveries/recovery-07.jpg",
  },
  {
    id: "rec-09",
    title: "Muddy Gravel Ditch SUV Winch-Out",
    location: "Stearns County Rd 75",
    category: "Winch-Outs",
    image: "/images/recoveries/recovery-09.jpg",
  },
  {
    id: "rec-10",
    title: "Heavy Work Pickup Rollback Chain-Down",
    location: "St. Cloud Rest Area Turnoff",
    category: "Flatbed",
    image: "/images/recoveries/recovery-10.jpg",
  },
  {
    id: "rec-11",
    title: "Curbside Wheel-Lift Sedan Recovery",
    location: "Division St, Waite Park",
    category: "Roadside",
    image: "/images/recoveries/recovery-11.png",
  },
  {
    id: "rec-12",
    title: "AWD Hatchback Four-Point Strap Load",
    location: "Sauk Rapids Neighborhood",
    category: "Flatbed",
    image: "/images/recoveries/recovery-12.png",
  },
  {
    id: "rec-13",
    title: "Rural Snowy Pine Shoulder Pull-Out",
    location: "Clearwater / St. Cloud Area",
    category: "Winch-Outs",
    image: "/images/recoveries/recovery-13.jpg",
  },
  {
    id: "rec-14",
    title: "Sedan Rollback Transport with Wheel Chocks",
    location: "Hwy 23 East, St. Cloud",
    category: "Flatbed",
    image: "/images/recoveries/recovery-14.jpg",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "review-1",
    quote:
      "Fast arrival time even during a stressful breakdown near St. Cloud. Driver loaded carefully and texted a drop-off photo.",
    author: "St. Cloud Driver",
    sourceLabel: "Light Tow",
    avatar: "/images/avatars/avatar-1.jpg",
    rating: "★★★★★",
  },
  {
    id: "review-2",
    quote:
      "Clear communication from dispatch to drop-off and honest upfront pricing before the truck rolled out. Zero scratches.",
    author: "Central MN Driver",
    sourceLabel: "Flatbed",
    avatar: "/images/avatars/avatar-2.jpg",
    rating: "★★★★★",
  },
  {
    id: "review-3",
    quote:
      "Responsive 24/7 dispatch when our delivery truck needed medium-duty towing in Waite Park. Fast and dependable crew.",
    author: "Fleet Manager",
    sourceLabel: "Medium-Duty",
    avatar: "/images/avatars/avatar-3.jpg",
    rating: "★★★★★",
  },
  {
    id: "review-4",
    quote:
      "Slid off an icy shoulder outside Sartell after hours. Accurate ETA and smooth winch-out without any damage.",
    author: "Sartell Driver",
    sourceLabel: "Winch-Out",
    avatar: "/images/avatars/avatar-4.jpg",
    rating: "★★★★★",
  },
  {
    id: "review-5",
    quote:
      "Dead battery in sub-zero morning weather before work. Arrived fast with jump equipment and got us back on the road.",
    author: "Sauk Rapids",
    sourceLabel: "Roadside",
    avatar: "/images/avatars/avatar-5.jpg",
    rating: "★★★★★",
  },
  {
    id: "review-6",
    quote:
      "Needed a late-night flatbed tow off I-94 near St. Joseph. Courteous operator, transparent upfront phone quote, zero fees.",
    author: "St. Joseph",
    sourceLabel: "24/7 Dispatch",
    avatar: "/images/avatars/avatar-6.jpg",
    rating: "★★★★★",
  },
];

export const SERVICE_AREA_PINS: ServiceAreaCommunity[] = [
  {
    name: "St. Cloud HQ",
    mapQuery: "1136 Kuhn Dr, St. Cloud, MN 56301",
    corridor: "I-94 • Hwy 10 • Hwy 15",
    note: "Central Towing Dispatch Yard — 1136 Kuhn Dr, St. Cloud, MN 56301",
    isPrimary: true,
  },
  {
    name: "Sartell",
    mapQuery: "Sartell, MN",
    corridor: "Hwy 15 North • Benton Dr",
    note: "Fast light & medium-duty towing and roadside rescue across Sartell",
  },
  {
    name: "Sauk Rapids",
    mapQuery: "Sauk Rapids, MN",
    corridor: "Hwy 10 • Benton County",
    note: "24/7 flatbed recovery, jump-starts & lockouts in Sauk Rapids",
  },
  {
    name: "Waite Park",
    mapQuery: "Waite Park, MN",
    corridor: "Division St • Hwy 23",
    note: "Immediate roadside assistance & commercial truck towing in Waite Park",
  },
  {
    name: "St. Joseph",
    mapQuery: "St. Joseph, MN",
    corridor: "I-94 West • County Rd 75",
    note: "Westbound I-94 highway recovery, winch-outs & student roadside help",
  },
];

export const FAQS_LIST: FaqItem[] = [
  {
    id: "faq-eta",
    question: "How quickly can you reach me if I'm stranded?",
    answer:
      "Response time varies based on your location, current traffic, weather conditions, and active call volume. When you call (320) 309-3361, dispatch gives you an estimated arrival time tailored to your exact location.",
  },
  {
    id: "faq-cost",
    question: "How much does towing cost?",
    answer:
      "Pricing depends on your vehicle type, towing distance, equipment needed, and recovery conditions. Central Towing provides transparent, upfront quotes over the phone before dispatch whenever the situation allows.",
  },
  {
    id: "faq-medium-duty",
    question: "Do you provide medium-duty towing?",
    answer:
      "Yes. We operate Class 4 through Class 6 equipment rated from 10,000 to 26,000 lbs GVWR—handling box trucks, delivery vans, large pickups, RVs, and commercial vehicles across Central Minnesota.",
  },
  {
    id: "faq-info",
    question: "What information should I share when calling for a tow?",
    answer:
      "Have your exact road, highway, parking lot, or nearest landmark ready, along with your vehicle type, make, and a brief note on what happened so our dispatcher sends the proper truck right away.",
  },
  {
    id: "faq-coverage",
    question: "What hours and areas does Central Towing cover?",
    answer:
      "Dispatch runs 24 hours a day, 7 days a week—including nights, weekends, and holidays—serving St. Cloud, Sartell, Sauk Rapids, Waite Park, St. Joseph, and major I-94, Hwy 10, and Hwy 15 corridors.",
  },
];

export const WHY_CENTRAL_TOWING = {
  eyebrow: "WHY CENTRAL TOWING",
  headingLight: "WHY",
  headingBold: "CHOOSE US?",
  subCaption: "HELP YOU CAN COUNT ON.",
  lead: "The goal is simple: make a stressful roadside situation easier with clear communication and professional service.",
  pillars: [
    {
      id: "local-response",
      title: "Local Response",
      description:
        "Focused on St. Cloud and nearby communities, helping us serve local drivers, businesses and fleets efficiently.",
      image: "/images/central-towing-truck.jpg",
      imagePos: "object-[42%_center]",
      alt: "Central Towing flatbed cab ready for local St. Cloud dispatch",
      iconName: "mapPin",
    },
    {
      id: "right-equipment",
      title: "Right Equipment",
      description:
        "Light-duty and medium-duty service allows dispatch to better match the towing equipment to the vehicle and situation.",
      image: "/images/service-recovery.jpg",
      imagePos: "object-[62%_center]",
      alt: "Tow operator rigging heavy recovery winch cable and safety hitch",
      iconName: "truck",
    },
    {
      id: "clear-communication",
      title: "Clear Communication",
      description:
        "We ask the right questions up front so you know what service is being dispatched and what to expect next.",
      image: "/images/recoveries/recovery-01.jpg",
      imagePos: "object-[58%_center]",
      alt: "Flatbed winter roadside recovery crew loading stranded SUV safely",
      iconName: "message",
    },
  ] as WhyPillarItem[],
};

export interface EquipmentCapabilityItem {
  id: string;
  title: string;
  spec: string;
  description: string;
  image: string;
  alt: string;
}

export const ABOUT_PAGE_CONTENT = {
  hero: {
    headline: "About",
    image: "/images/hero-towing.jpg",
    alt: "Central Towing flatbed operator working at roadside along pine-lined highway at dusk",
  },
  story: {
    eyebrow: "OUR STORY",
    heading: "Built Around Calm, Dependable Help When You Need It Most",
    paragraphs: [
      "Operating in St. Cloud, Minnesota since 2022, Central Towing Service was established to make unexpected breakdowns and roadside disruptions easier to navigate. Whether you are stranded in winter weather or managing a commercial vehicle schedule, every call receives direct local attention.",
      "Because breakdowns rarely follow a 9-to-5 clock, our dispatch desk remains active 24 hours a day, 7 days a week—including nights, weekends, and holidays. By asking focused questions on vehicle type, location, and situation up front, dispatch sends equipment suited for your recovery from the very first call.",
    ],
    placeholderNote:
      "[Company history placeholder: verified founder background, yard expansion dates, or additional company milestones can be added here when provided by Central Towing management.]",
    image: "/images/central-towing-truck.jpg",
    imageAlt: "Central Towing Freightliner cab parked ready for St. Cloud dispatch",
    dispatchHub: "1136 Kuhn Dr, St. Cloud, MN 56301",
    quotePolicy: "Upfront phone pricing when conditions allow",
  },
  stats: [
    {
      id: "since",
      value: "2022",
      label: "Serving St. Cloud Since",
      detail: "Local St. Cloud Dispatch",
    },
    {
      id: "rating",
      value: "4.7",
      label: "Google Rating",
      detail: "Public Customer Reviews",
    },
    {
      id: "capacity",
      value: "26K lbs",
      label: "Maximum Capacity",
      detail: "Class 4–6 Medium-Duty GVWR",
    },
    {
      id: "availability",
      value: "24/7",
      label: "Active Dispatch",
      detail: "365 Days / Nights & Holidays",
    },
  ],
  whyChoose: {
    eyebrow: "WHY CHOOSE CENTRAL TOWING",
    heading: "Help You Can Count On.",
    lead: "The goal is simple: make a stressful roadside situation easier with clear communication and professional service.",
    items: [
      {
        number: "01",
        title: "Local Response",
        description:
          "Focused on St. Cloud and nearby communities, helping us serve local drivers, businesses and fleets efficiently.",
        image: "/images/why-local-response.jpg",
        alt: "White Freightliner flatbed tow truck transporting a sedan along a St. Cloud street",
      },
      {
        number: "02",
        title: "Right Equipment",
        description:
          "Light-duty and medium-duty service allows dispatch to better match the towing equipment to the vehicle and situation.",
        image: "/images/why-right-equipment.jpg",
        alt: "Towing operator inspecting heavy recovery boom and winch rigging on flatbed truck",
      },
      {
        number: "03",
        title: "Clear Communication",
        description:
          "We ask the right questions up front so you know what service is being dispatched and what to expect next.",
        image: "/images/why-clear-communication.jpg",
        alt: "Dispatcher wearing headset at dual monitors coordinating local towing calls",
      },
    ],
  },
  equipment: {
    eyebrow: "EQUIPMENT & CAPABILITIES",
    heading: "Matched Gear for Passenger Vehicles & Commercial Fleets",
    lead: "Maintaining versatile carrier, wheel-lift, and recovery equipment allows dispatch to handle everyday passenger cars alongside Class 4–6 commercial vehicles up to 26,000 lbs GVWR.",
    items: [
      {
        id: "cap-flatbed",
        title: "Light-Duty Flatbed Carriers",
        spec: "Sedans • SUVs • AWD • Motorcycles",
        description:
          "Low-angle rollbacks and soft-strap tie-downs designed for damage-free loading of passenger vehicles, AWD drivetrains, lowered cars, and motorcycles.",
        image: "/images/recoveries/recovery-02.jpg",
        alt: "Pickup truck secured with four-point yellow wheel straps on Central Towing flatbed",
      },
      {
        id: "cap-medium",
        title: "Medium-Duty Recovery Units",
        spec: "Class 4–6 • 10,000–26,000 lbs GVWR",
        description:
          "Heavy-capable underlift and boom rigs built for delivery vans, box trucks, heavy pickups, small buses, and mid-size RVs.",
        image: "/images/service-medium-duty.jpg",
        alt: "White medium-duty tow rig hauling commercial box truck safely",
      },
      {
        id: "cap-winch",
        title: "Winch-Out & Collision Recovery",
        spec: "Off-Road • Snow • Mud • Highways",
        description:
          "Controlled cable winching and scene clearance for vehicles slid off icy shoulders, winter snowbanks, rural ditches, or highway intersections.",
        image: "/images/service-recovery.jpg",
        alt: "Operator attaching heavy steel recovery winch cable at roadside ditch",
      },
      {
        id: "cap-roadside",
        title: "Commercial Wheel-Lift & Roadside",
        spec: "Jump-Starts • Tires • Lockouts • Fuel",
        description:
          "Tight-clearance wheel-lift capability and mobile roadside gear for dead batteries, flat tires, locked doors, and emergency fuel delivery.",
        image: "/images/recoveries/recovery-05.jpg",
        alt: "White commercial service van positioned on tow truck wheel-lift",
      },
    ] as EquipmentCapabilityItem[],
  },
  commitment: {
    eyebrow: "OUR COMMITMENT",
    headline:
      "Clear expectations before dispatch. Respectful care for every vehicle.",
    image: "/images/recoveries/recovery-11.png",
    alt: "Central Towing operator carefully rigging a stranded vehicle while a calm driver looks on safely beside traffic cones",
    pillars: [
      {
        number: "01",
        title: "Upfront Pricing Policy",
        detail:
          "Transparent phone quotes provided before dispatch whenever conditions allow, with clear pricing factors.",
      },
      {
        number: "02",
        title: "Drivetrain-Safe Handling",
        detail:
          "Matched flatbed and wheel-lift securing techniques from hookup through repair-shop drop-off.",
      },
      {
        number: "03",
        title: "24/7 Local Availability",
        detail:
          "Direct local dispatch in St. Cloud, Sartell, Sauk Rapids, Waite Park, and St. Joseph day or night.",
      },
    ],
  },
  finalCta: {
    eyebrow: "24/7 DISPATCH & QUOTES",
    headline: "Need Roadside Help or an Upfront Quote Right Now?",
    subtext:
      "Call our dispatch line directly for immediate assistance across Greater St. Cloud, or send trip details online for an upfront estimate.",
    primaryCta: "Call (320) 309-3361",
    secondaryCta: "Request a Quote",
  },
};
