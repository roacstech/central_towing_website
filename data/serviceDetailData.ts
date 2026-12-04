import { FaqItem } from "@/data/centralTowingContent";

export interface ServiceHelpCase {
  title: string;
  description: string;
  badge?: string;
  footerTag: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceEquipmentSpec {
  label: string;
  heading: string;
  detail: string;
}

export interface ServiceDetailSpec {
  slug: string;
  serviceId: string;
  title: string;
  eyebrow: string;
  seoTitle: string;
  seoDescription: string;
  heroHeading: string;
  heroDescription: string;
  heroImage: string;
  heroAlt: string;
  introHeading: string;
  introParagraphs: [string, string];
  introHighlight: string;
  introImage: string;
  introAlt: string;
  helpHeading: string;
  helpLead: string;
  helpItems: ServiceHelpCase[];
  equipmentHeading: string;
  equipmentLead: string;
  equipmentSpecs: ServiceEquipmentSpec[];
  processSteps: ServiceProcessStep[];
  faqs: FaqItem[];
  ctaHeadline: string;
  ctaSubtext: string;
}

const SHARED_PROCESS_STEPS = (specificNote: string): ServiceProcessStep[] => [
  {
    step: "01",
    title: "Call 24/7 Dispatch",
    description:
      "Call with your exact location or landmark, vehicle type, and situation so our dispatcher has clear context right away.",
  },
  {
    step: "02",
    title: "Matched Truck & Upfront Quote",
    description: `${specificNote} Whenever conditions allow, dispatch shares an upfront quote and realistic ETA before rolling out.`,
  },
  {
    step: "03",
    title: "Careful On-Site Handling",
    description:
      "Our operator arrives with roadside safety lighting, secures the vehicle or performs the roadside fix cleanly, and avoids unnecessary drivetrain stress.",
  },
  {
    step: "04",
    title: "Verified Drop-Off or Release",
    description:
      "Your vehicle is delivered safely to your repair shop, dealership, or home—or cleared safely back onto the road after roadside service.",
  },
];

export const SERVICE_DETAILS_LIST: ServiceDetailSpec[] = [
  {
    slug: "light-duty-towing",
    serviceId: "light-duty",
    title: "Light-Duty Towing",
    eyebrow: "LIGHT-DUTY TOWING • ST. CLOUD & CENTRAL MN",
    seoTitle: "Light-Duty Towing in St. Cloud, MN | Central Towing Service",
    seoDescription:
      "24/7 light-duty flatbed and wheel-lift towing for cars, SUVs, pickups, and AWD vehicles in St. Cloud, Sartell, Sauk Rapids, Waite Park & St. Joseph. Call (320) 309-3361.",
    heroHeading: "Safe, Dependable Light-Duty Towing Across St. Cloud.",
    heroDescription:
      "24/7 flatbed and wheel-lift transport for sedans, SUVs, pickup trucks, all-wheel-drive vehicles, and low-clearance cars when a breakdown catches you off guard.",
    heroImage: "/images/service-light-duty.jpg",
    heroAlt: "Central Towing operator standing beside orange flatbed carrier loaded with silver passenger sedan",
    introHeading: "Careful Local Transport for Everyday Passenger Vehicles",
    introParagraphs: [
      "Whether your car refuses to start in a driveway, stalls on Highway 10, or needs a safe ride from a neighborhood street to your trusted St. Cloud repair shop, Central Towing Service treats every passenger vehicle with patient, methodical care.",
      "Operating 24/7/365 since 2022, our dispatchers confirm your vehicle drivetrain and clearance up front so we assign a low-angle flatbed carrier or clean wheel-lift unit—along with clear phone pricing whenever conditions allow.",
    ],
    introHighlight:
      "Flatbed transport keeps all four wheels cleanly off the pavement for AWD, 4WD, electric, and lowered passenger vehicles.",
    introImage: "/images/recoveries/recovery-14.jpg",
    introAlt: "Silver AWD passenger wagon secured smoothly up a low-angle rollback deck",
    helpHeading: "Passenger Towing Situations We Handle Every Day",
    helpLead:
      "From local shop transfers to unexpected late-night stalls across I-94, Highway 15, and County Road 75.",
    helpItems: [
      {
        badge: "PRIMARY CAPACITY",
        title: "Sedans, Coupes & Compacts",
        description:
          "Prompt mechanical breakdown towing to local dealerships, independent garages, or home driveways without curb or bumper scuffs.",
        footerTag: "Flatbed & Wheel-Lift Ready",
      },
      {
        badge: "SPECIALIZED RECOVERY",
        title: "AWD & 4WD Drivetrains",
        description:
          "Full-deck flatbed loading prevents transmission and transfer-case damage on all-wheel-drive cars, utility vehicles, and pickups.",
        footerTag: "Zero-Drivetrain Strain",
      },
      {
        title: "SUVs, Crossovers & Minivans",
        description:
          "Matched rollback load angles and clean wheel-strap securement built for modern family crossovers and utility vehicles.",
        footerTag: "Rollback Loading",
      },
      {
        title: "Low-Clearance Vehicles",
        description:
          "Gradual ramp extensions and wooden approach cribbing help load sports sedans and low front splitters safely.",
        footerTag: "Specialist Equipment",
      },
      {
        title: "Scheduled Repair Shop Transfers",
        description:
          "Non-emergency daytime transport between homes, body shops, alignment centers, and St. Cloud service bays.",
        footerTag: "Planned Booking",
      },
      {
        title: "Non-Starting Garage & Lot Pulls",
        description:
          "Compact maneuvering and clean extraction from tight apartment parking lots, residential driveways, or business complexes.",
        footerTag: "Tight-Space Extraction",
      },
    ],
    equipmentHeading: "Light-Duty Carriers & Dispatch Workflow",
    equipmentLead:
      "Matched truck geometry and soft nylon wheel tie-downs protect alignment, suspension, and undercarriage covers across Central Minnesota.",
    equipmentSpecs: [
      {
        label: "Carrier Setup",
        heading: "Low-Angle Hydraulic Rollbacks",
        detail:
          "Low-angle hydraulic rollback flatbeds & clean wheel-lift rigs designed for passenger commuter vehicles.",
      },
      {
        label: "Securement Method",
        heading: "Four-Point Over-The-Tire Straps",
        detail:
          "Over-the-tire strap systems that prevent frame damage and avoid suspension hooks entirely.",
      },
      {
        label: "Clearance Care",
        heading: "Extension Ramps & Cribbing",
        detail:
          "Wooden approach cribbing and custom ramp extensions for low-profile front splitters and fascias.",
      },
      {
        label: "Service Coverage",
        heading: "St. Cloud & Surrounding Areas",
        detail:
          "Rapid dispatch to St. Cloud, Sartell, Sauk Rapids, Waite Park & St. Joseph, available 24/7.",
      },
    ],
    processSteps: SHARED_PROCESS_STEPS(
      "Dispatch checks drivetrain (FWD/RWD/AWD) and clearance to send the right rollback or wheel-lift truck."
    ),
    faqs: [
      {
        id: "ld-1",
        question: "Should my all-wheel-drive SUV or car go on a flatbed?",
        answer:
          "Yes. All-wheel-drive and 4WD vehicles should keep all four tires off the pavement unless dolly equipment is used. Tell dispatch your make and model so we send a flatbed carrier.",
      },
      {
        id: "ld-2",
        question: "Can you tow directly to any repair shop I choose?",
        answer:
          "Yes. Central Towing delivers your vehicle directly to the dealership, repair garage, body shop, or residential address you specify around St. Cloud or surrounding communities.",
      },
      {
        id: "ld-3",
        question: "How much does a light-duty tow cost in St. Cloud?",
        answer:
          "Cost depends on your exact pickup location, towing distance, vehicle condition, and equipment required. Call (320) 309-3361 for an upfront phone quote whenever possible.",
      },
      {
        id: "ld-4",
        question: "What information helps dispatch get a truck out faster?",
        answer:
          "Share your nearest intersection, road, or highway milepost, your vehicle year/make/model, whether the car rolls or shifts into neutral, and your destination.",
      },
    ],
    ctaHeadline: "Need a Light-Duty Flatbed or Wheel-Lift Now?",
    ctaSubtext:
      "Speak directly with St. Cloud 24/7 dispatch at (320) 309-3361 for immediate assistance or request an upfront quote online.",
  },
  {
    slug: "medium-duty-towing",
    serviceId: "medium-duty",
    title: "Medium-Duty Towing",
    eyebrow: "CLASS 4–6 COMMERCIAL TOWING • UP TO 26,000 LBS GVWR",
    seoTitle: "Medium-Duty Towing (Class 4–6) St. Cloud, MN | Central Towing Service",
    seoDescription:
      "Commercial medium-duty towing for Class 4–6 vehicles rated 10,000 to 26,000 lbs GVWR across St. Cloud and Central MN. Box trucks, vans & fleets. Call (320) 309-3361.",
    heroHeading: "Commercial Medium-Duty Towing Built for Heavy Workloads.",
    heroDescription:
      "Class 4 through Class 6 recovery equipment rated for 10,000 to 26,000 lbs GVWR—keeping St. Cloud box trucks, loaded pickups, work vans, and RVs moving safely.",
    heroImage: "/images/recoveries/recovery-06.jpg",
    heroAlt: "Medium-duty white boom wrecker towing a commercial box truck safely along Minnesota highway",
    introHeading: "Higher-Capacity Equipment When Everyday Trucks Fall Short",
    introParagraphs: [
      "Larger commercial vehicles and loaded utility rigs exceed light-duty carrier limits quickly. Central Towing Service operates medium-duty Class 4–6 recovery equipment rated cleanly from 10,000 to 26,000 pounds Gross Vehicle Weight Rating (GVWR).",
      "When a box truck breaks down mid-route on I-94 or a service van loses driveability outside Waite Park, our dispatch team confirms gross weight class, wheelbase, and axle load up front so the right underlift rig arrives ready to work.",
    ],
    introHighlight:
      "Class 4–6 commercial capability covering 10,000 to 26,000 lbs GVWR for local businesses, contractors, and fleet managers.",
    introImage: "/images/service-medium-duty.jpg",
    introAlt: "White medium-duty boom wrecker rigged securely beneath commercial delivery cab",
    helpHeading: "Medium-Duty Vehicles & Fleet Units We Transport",
    helpLead:
      "Reliable underlift and heavy-boom towing across Greater St. Cloud commercial corridors, industrial parks, and regional highways.",
    helpItems: [
      {
        badge: "CLASS 4–6 FLEET",
        title: "Box Trucks & Straight Trucks",
        description:
          "Safe axle-fork and frame lifting for Class 4–6 route box trucks between distribution docks and commercial repair bays.",
        footerTag: "Axle & Frame Lifting",
      },
      {
        badge: "COMMERCIAL VANS",
        title: "High-Roof Delivery & Sprinter Vans",
        description:
          "Matched wheel-lift clearances and weight ratings designed for heavily outfitted parcel, plumbing, HVAC, and electrical vans.",
        footerTag: "Matched Weight Rating",
      },
      {
        title: "Heavy-Duty Loaded Pickups",
        description:
          "Class 4–5 dually chassis cabs, dump inserts, and utility-bed service trucks carrying tools or materials.",
        footerTag: "Chassis & Utility Ready",
      },
      {
        title: "Mid-Size RVs & Motorhomes",
        description:
          "Careful overhang protection and rear-driveline preparation before transporting Class C campers and mid-size coaches.",
        footerTag: "Overhang Protection",
      },
      {
        title: "Small Buses & Shuttles",
        description:
          "Dependable movement for regional passenger shuttles, church vans, and commercial facility transport units.",
        footerTag: "Passenger Shuttle Care",
      },
      {
        title: "Commercial Yard-to-Shop Moves",
        description:
          "Scheduled shop transfers helping Central Minnesota businesses minimize route downtime.",
        footerTag: "Minimized Downtime",
      },
    ],
    equipmentHeading: "Class 4–6 Weight Handling & Dispatch Protocol",
    equipmentLead:
      "Every commercial call starts by matching underlift ratings, frame forks, and driveshaft disconnection needs cleanly.",
    equipmentSpecs: [
      {
        label: "GVWR Range",
        heading: "Class 4–6 (10,000–26,000 lbs)",
        detail: "Rated for Class 4 through Class 6 vehicles (10,000–26,000 lbs GVWR)",
      },
      {
        label: "Lifting Interface",
        heading: "Commercial Underlifts & Forks",
        detail: "Heavy commercial wheel-lifts, frame forks & air-brake supply lines",
      },
      {
        label: "Driveline Protection",
        heading: "Axle & Driveshaft Prep",
        detail: "Careful axle inspection & driveshaft preparation prior to rear-wheel tow",
      },
      {
        label: "Highway Corridors",
        heading: "Regional Corridor Coverage",
        detail: "I-94, Highway 10, Highway 15 & Highway 23 across Central Minnesota",
      },
    ],
    processSteps: SHARED_PROCESS_STEPS(
      "Dispatch verifies GVWR class, loaded vs. empty status, and height/overhang so medium-duty Class 4–6 gear is assigned cleanly."
    ),
    faqs: [
      {
        id: "md-1",
        question: "What vehicles count as medium-duty towing?",
        answer:
          "Central Towing handles Class 4 through Class 6 commercial and larger vehicles rated from 10,000 to 26,000 lbs GVWR—such as box trucks, cargo vans, heavy service pickups, RVs, and small buses.",
      },
      {
        id: "md-2",
        question: "Does the truck need to be unloaded before towing?",
        answer:
          "Not always, as long as total loaded weight stays within equipment limits. Let our dispatcher know roughly how heavily loaded the truck is when you call (320) 309-3361.",
      },
      {
        id: "md-3",
        question: "How does medium-duty pricing work?",
        answer:
          "Rates vary by truck weight class, distance, recovery setup (such as air-line hookups or driveshaft removal), and site access. Dispatch gives transparent pricing over the phone whenever conditions permit.",
      },
      {
        id: "md-4",
        question: "Do you handle commercial fleet breakdowns outside normal hours?",
        answer:
          "Yes. Central Towing dispatches 24 hours a day, 365 days a year—including overnights, weekends, and holidays across St. Cloud and nearby communities.",
      },
    ],
    ctaHeadline: "Need Class 4–6 Medium-Duty Dispatch?",
    ctaSubtext:
      "Call (320) 309-3361 with your truck model, approximate load weight, and location for fast commercial assistance.",
  },
  {
    slug: "accident-recovery",
    serviceId: "recovery",
    title: "Accident Recovery & Winch-Outs",
    eyebrow: "COLLISION SCENE CLEARANCE & WINCHING • ST. CLOUD, MN",
    seoTitle: "Accident Recovery & Winch-Outs in St. Cloud, MN | Central Towing Service",
    seoDescription:
      "24/7 accident recovery and controlled snowbank, ditch, or mud winch-outs across St. Cloud, Sartell, Sauk Rapids, Waite Park & St. Joseph. Call (320) 309-3361.",
    heroHeading: "Controlled Accident Recovery & Minnesota Winch-Outs.",
    heroDescription:
      "Prompt, safety-focused scene recovery and careful winching for collisions, snowbanks, icy shoulders, and rural ditch slide-offs day or night.",
    heroImage: "/images/service-recovery.jpg",
    heroAlt: "Central Towing recovery operator rigging steel winch cable onto stranded crossover in roadside ditch at dusk",
    introHeading: "Calm Recovery Support When Minnesota Roads Turn Unforgiving",
    introParagraphs: [
      "Winter ice, soft rural shoulders, mud, and highway fender-benders can leave your vehicle wedged safely off the roadway in seconds. Yanking carelessly with chains or strap hooks can twist control arms and body panels quickly.",
      "Central Towing approaches every winch-out and collision recovery deliberately—anchoring the carrier securely, matching pulling angles to safe recovery points, and getting your vehicle back onto firm pavement or loaded safely onto a flatbed deck.",
    ],
    introHighlight:
      "Equipped for sub-zero St. Cloud snowbanks, county-road mud, highway slide-offs, and post-collision shop delivery.",
    introImage: "/images/recoveries/recovery-09.jpg",
    introAlt: "White SUV positioned safely behind lowered rollback ramp during rural muddy shoulder extraction",
    helpHeading: "Recovery & Winching Scenarios We Resolve Safely",
    helpLead:
      "Measured pulling force and roadside warning visibility protecting drivers, passing traffic, and your vehicle.",
    helpItems: [
      {
        badge: "WINTER RECOVERY",
        title: "Winter Snowbank & Ice Slide-Offs",
        description:
          "Controlled extraction from packed plow berms and slippery highway shoulders along I-94, Highway 10, and local county roads.",
        footerTag: "Controlled Pulls",
      },
      {
        badge: "COLLISION CLEARANCE",
        title: "Post-Collision Scene Towing",
        description:
          "Careful loading of collision-damaged passenger vehicles and safe transport to insurance-approved or customer-selected body shops.",
        footerTag: "Body Shop Delivery",
      },
      {
        title: "Mud & Soft-Shoulder Winching",
        description:
          "Measured winch-cable pulls when soft springtime gravel or rural ditches trap tires off firm pavement.",
        footerTag: "Measured Winch Force",
      },
      {
        title: "Locked-Wheel & Disabled Axles",
        description:
          "Recovery skates and low-angle winching help load vehicles with damaged wheels, bent tie-rods, or locked brakes.",
        footerTag: "Skate-Assisted Load",
      },
      {
        title: "Ditch & Embankment Extractions",
        description:
          "Snatch-block rigging allows controlled directional pulls onto flatbed ramps with minimal frame strain.",
        footerTag: "Snatch-Block Rigging",
      },
      {
        title: "Parking Garage & Barrier Incidents",
        description:
          "Careful low-speed repositioning away from curbs, bollards, or tight snow piles.",
        footerTag: "Zero Secondary Scrape",
      },
    ],
    equipmentHeading: "Winching Gear & Controlled Recovery Steps",
    equipmentLead:
      "Safety cones, strobe warning bars, recovery skates, and calibrated hydraulic winches work together on scene.",
    equipmentSpecs: [
      {
        label: "Winching Systems",
        heading: "Calibrated Hydraulic Winches",
        detail: "Hydraulic flatbed winches paired with snatch blocks & bridle straps",
      },
      {
        label: "Disabled Wheel Care",
        heading: "Go-Jacks & Recovery Skates",
        detail: "Go-jacks and low-friction skates for flat, locked, or damaged tires",
      },
      {
        label: "Scene Safety",
        heading: "Amber Strobes & Road Staging",
        detail: "High-visibility amber lighting, roadside cones & safe traffic staging",
      },
      {
        label: "Insurance Alignment",
        heading: "Itemized Scene Receipts",
        detail: "Itemized receipts and coordination compatible with major auto insurers",
      },
    ],
    processSteps: SHARED_PROCESS_STEPS(
      "Dispatch asks how far off the road your vehicle sits and whether tires still roll so the truck brings proper rigging."
    ),
    faqs: [
      {
        id: "rec-1",
        question: "Will winching my car out of a snowbank scratch or damage the bumper?",
        answer:
          "Our operators inspect underneath for factory tow eyes or reinforced crossmember attachment points and route cables with soft nylon bridles to avoid crushing plastic fascias.",
      },
      {
        id: "rec-2",
        question: "If the car still drives fine after the winch-out, do I need a full tow?",
        answer:
          "No. Once safely back on firm ground, if your vehicle drives normally and shows no fluid leaks or steering warnings, you are free to drive away—paying only for the recovery service.",
      },
      {
        id: "rec-3",
        question: "Can you tow my car to an auto body shop after an accident?",
        answer:
          "Yes. Central Towing provides 24/7 post-collision transport directly to the collision repair facility or lot you choose, and we provide clear documentation for insurance claims.",
      },
      {
        id: "rec-4",
        question: "What should I tell dispatch before you arrive for a winch-out?",
        answer:
          "Mention your highway/milepost or landmark, whether your vehicle is upright, roughly how many feet off pavement it sits, and whether you are in snow, mud, or standing water.",
      },
    ],
    ctaHeadline: "Stuck Off the Shoulder or Involved in a Fender-Bender?",
    ctaSubtext:
      "Prioritize personal safety first, then call (320) 309-3361 for calm, 24/7 St. Cloud recovery dispatch.",
  },
  {
    slug: "jump-starts-tire-changes",
    serviceId: "jump-tire",
    title: "Jump-Starts & Tire Changes",
    eyebrow: "ROADSIDE BATTERY & TIRE ASSISTANCE • ST. CLOUD, MN",
    seoTitle: "Jump-Starts & Flat Tire Changes St. Cloud, MN | Central Towing Service",
    seoDescription:
      "24/7 emergency dead-battery jump-starts and roadside flat tire changes in St. Cloud, Sartell, Sauk Rapids, Waite Park & St. Joseph. Call (320) 309-3361.",
    heroHeading: "Fast Jump-Starts & On-Site Tire Changes Without a Tow.",
    heroDescription:
      "Sub-zero morning dead batteries and roadside blowouts resolved right where you are parked—getting you rolling again safely without waiting for a repair shop tow.",
    heroImage: "/images/hero-towing.jpg",
    heroAlt: "Central Towing roadside truck stopped safely with amber emergency lighting along evening highway",
    introHeading: "Quick Roadside Power & Tire Help Right Where You Parked",
    introParagraphs: [
      "Minnesota cold snaps drain weak batteries overnight, and highway potholes can flatten a tire at the worst possible moment. Often your vehicle does not need a full tow—it simply needs reliable jump-start power or a safe spare tire install.",
      "Central Towing dispatches roadside assistance 24 hours a day across St. Cloud and neighboring towns. If a lug bolt is seized or a vehicle lacks a usable spare tire, having towing capability in our own fleet means we can transition smoothly to a safe transport option right away.",
    ],
    introHighlight:
      "Commercial-grade battery packs for freezing mornings and highway-safe jacking equipment for curb or shoulder tire swaps.",
    introImage: "/images/service-jump-tire.jpg",
    introAlt: "Roadside technician attaching heavy-duty red and black jumper clamps carefully to vehicle battery",
    helpHeading: "Battery & Flat Tire Calls We Handle On-Site",
    helpLead:
      "Fast roadside troubleshooting aimed cleanly at saving you time and getting your vehicle moving safely.",
    helpItems: [
      {
        badge: "COLD-WEATHER POWER",
        title: "Sub-Zero Dead Battery Boosts",
        description:
          "High-cranking commercial jump packs designed to wake stubborn car, SUV, and pickup batteries during harsh winters.",
        footerTag: "High-Amperage Packs",
      },
      {
        badge: "ELECTRONICS SAFE",
        title: "Left-On Lights or Weak Alternators",
        description:
          "Clean polarity-protected jump-starts at office parking lots, grocery centers, campuses, and residential garages.",
        footerTag: "Polarity Protected",
      },
      {
        title: "On-Site Spare Tire Installation",
        description:
          "Floor-jack elevation, clean lug torque, and mounting of your spare or donut wheel safely away from curb traffic.",
        footerTag: "Calibrated Torque",
      },
      {
        title: "Slow Leaks & Curb Pinches",
        description:
          "Safe swap onto your vehicle's trunk or under-body spare so you can drive directly to a local tire shop.",
        footerTag: "On-Site Spare Swap",
      },
      {
        title: "Light Commercial Van Power",
        description:
          "Heavy-gauge 12V jumper service suited for full-size pickup engines and commercial work vans.",
        footerTag: "12V Heavy-Gauge",
      },
      {
        title: "Missing Spare Backup Towing",
        description:
          "If your vehicle has two flats or no usable spare, our dispatch team can arrange safe transport straight to a tire center.",
        footerTag: "Direct Tow Ready",
      },
    ],
    equipmentHeading: "Roadside Gear & Safe Service Process",
    equipmentLead:
      "Surge-protected boosting equipment and wide-base floor jacks keep modern vehicle electronics and pinch welds safe.",
    equipmentSpecs: [
      {
        label: "Jump Equipment",
        heading: "High-Amperage Commercial Packs",
        detail: "Heavy-duty high-amperage jump boxes & reverse-polarity protection",
      },
      {
        label: "Tire Tools",
        heading: "Service Jacks & Calibrated Torque",
        detail: "Stable hydraulic service jacks, wheel chocks & calibrated lug sockets",
      },
      {
        label: "Safety Lighting",
        heading: "Shoulder Warning Visibility",
        detail: "Full amber warning bars & traffic cones on high-speed shoulder stops",
      },
      {
        label: "Escalation Option",
        heading: "Direct Tow Backup Ready",
        detail: "Seamless shift to flatbed towing if alternator or spare isn't viable",
      },
    ],
    processSteps: SHARED_PROCESS_STEPS(
      "Tell dispatch whether you have a good spare tire in the car or a wheel-lock key so the technician arrives prepared."
    ),
    faqs: [
      {
        id: "jt-1",
        question: "Can you change a flat tire if I don't have a spare tire in the vehicle?",
        answer:
          "Many newer cars ship only with a compressor kit instead of a spare. If the sidewall is torn or you have no spare, let dispatch know so we can tow your car safely to a tire shop.",
      },
      {
        id: "jt-2",
        question: "Is it safe to jump-start newer vehicles with start-stop systems or electronics?",
        answer:
          "Yes. Using commercial regulated jump packs paired with clean terminal hookups helps protect sensitive onboard control modules compared to rough vehicle-to-vehicle cables.",
      },
      {
        id: "jt-3",
        question: "Do I need my wheel-lock key ready for a tire change?",
        answer:
          "If your wheels have aftermarket or factory locking lug nuts, keep the key socket handy in the glovebox or center console before our technician arrives.",
      },
      {
        id: "jt-4",
        question: "Do you jump-start vehicles inside parking ramps or tight driveways?",
        answer:
          "Yes. Compact roadside packs allow us to service dead batteries even in tight parking stalls or covered ramps where a full flatbed cannot easily park.",
      },
    ],
    ctaHeadline: "Dead Battery or Flat Tire Leaving You Stuck?",
    ctaSubtext:
      "Call (320) 309-3361 now for quick St. Cloud roadside jump-start or tire swap dispatch.",
  },
  {
    slug: "lockouts-fuel-delivery",
    serviceId: "lockout-fuel",
    title: "Lockouts & Fuel Delivery",
    eyebrow: "DAMAGE-FREE UNLOCKING & EMERGENCY FUEL • ST. CLOUD, MN",
    seoTitle: "Car Lockouts & Emergency Fuel Delivery St. Cloud, MN | Central Towing",
    seoDescription:
      "24/7 damage-free car unlocking and roadside gasoline or diesel delivery in St. Cloud, Sartell, Sauk Rapids, Waite Park & St. Joseph. Call (320) 309-3361.",
    heroHeading: "Damage-Free Door Unlocking & Emergency Roadside Fuel.",
    heroDescription:
      "Locked keys inside the cab or ran dry miles from the nearest exit? Central Towing unlocks your vehicle cleanly or brings gasoline or diesel directly to you.",
    heroImage: "/images/blog-dispatch.jpg",
    heroAlt: "Central Towing carrier approaching stranded sedan along sunny highway shoulder",
    introHeading: "Fast, Non-Destructive Access & Fuel Delivery Day or Night",
    introParagraphs: [
      "Locking keys on the driver's seat at a gas station or realizing the fuel gauge hit empty along I-94 happens to even the most careful drivers. Coat-hangers and improvised wedges quickly bend door frames and ruin weather-seals.",
      "Our roadside technicians use dedicated non-marring air cushions and protective reach tools to unlock vehicle doors carefully—and deliver clean emergency fuel straight to your roadside stop across Greater St. Cloud.",
    ],
    introHighlight:
      "Non-marring paint and seal protection during lockouts, plus prompt unleaded gasoline or diesel delivery.",
    introImage: "/images/service-lockouts-fuel.jpg",
    introAlt: "Trained technician using precision non-marring automotive unlock tools carefully",
    helpHeading: "Lockout & Fuel Situations Covered 24/7",
    helpLead:
      "Respectful roadside assistance that respects your vehicle's paint finish, window tint, and door seals.",
    helpItems: [
      {
        badge: "DAMAGE-FREE ENTRY",
        title: "Keys Locked Inside Cars & SUVs",
        description:
          "Careful door access for modern passenger sedans, crossovers, and minivans without scratching window frames.",
        footerTag: "Non-Marring Wedges",
      },
      {
        badge: "FLEET ACCESS",
        title: "Work Trucks & Commercial Vans",
        description:
          "Prompt unlocking when cab doors auto-lock on pickups, fleet cargo vans, or job-site utility trucks.",
        footerTag: "Pickup & Van Cabs",
      },
      {
        title: "Empty Tank Gasoline Delivery",
        description:
          "Direct delivery of clean fuel enough to get your car safely off the highway to the nearest open service station.",
        footerTag: "Direct Roadside Fill",
      },
      {
        title: "Highway Diesel Fuel Delivery",
        description:
          "Emergency diesel delivery to help heavy-duty pickups and commercial trucks avoid long walks along highway shoulders.",
        footerTag: "Highway Assistance",
      },
      {
        title: "Cold-Weather Auto-Lock Glitches",
        description:
          "Quick roadside response during cold snaps when central locking triggers unexpectedly while engines warm up.",
        footerTag: "Quick Local Dispatch",
      },
      {
        title: "Shopping Centers & Workplace Lots",
        description:
          "Quick local dispatch anywhere across Waite Park retail corridors, downtown St. Cloud, Sartell, and St. Joseph.",
        footerTag: "All St. Cloud Lots",
      },
    ],
    equipmentHeading: "Safe Entry & Fuel Handling Standards",
    equipmentLead:
      "Purpose-built automotive entry kits and DOT-compliant fuel containers protect both your vehicle and safety.",
    equipmentSpecs: [
      {
        label: "Unlock Kits",
        heading: "Non-Marring Entry Tools",
        detail: "Non-marring polymer wedges, soft air cushions & coated reach tools",
      },
      {
        label: "Fuel Containers",
        heading: "Sealed Gasoline & Diesel Cans",
        detail: "Dedicated sealed gasoline & diesel cans for clean emergency fill",
      },
      {
        label: "Verification",
        heading: "On-Site Ownership Check",
        detail: "Basic ownership/ID check prior to unlocking doors for your security",
      },
      {
        label: "24/7 Reach",
        heading: "Overnight & Holiday Coverage",
        detail: "Overnight & holiday roadside help across Greater St. Cloud",
      },
    ],
    processSteps: SHARED_PROCESS_STEPS(
      "Tell dispatch your make/model (for lockout entry) or whether you need unleaded gasoline or diesel (for fuel delivery)."
    ),
    faqs: [
      {
        id: "lf-1",
        question: "Will unlocking my car door damage the weatherstripping or paint?",
        answer:
          "No. Our technicians use soft inflatable air bladders and coated non-marring reach tools placed gently to protect window trim, door paint, and weather-seals.",
      },
      {
        id: "lf-2",
        question: "How much fuel do you bring on a fuel delivery call?",
        answer:
          "We deliver enough gasoline or diesel to get your vehicle safely moving off the roadside and to the closest open fuel station. Specify unleaded or diesel when calling dispatch.",
      },
      {
        id: "lf-3",
        question: "What if my key fob battery died rather than getting locked inside?",
        answer:
          "Once we unlock the door safely, many push-button vehicles still start by pressing the fob directly against the start button or emergency backup slot—we can help check on site.",
      },
      {
        id: "lf-4",
        question: "Do I need ID or proof of ownership for a lockout?",
        answer:
          "Yes, a valid driver's license matching vehicle registration or authorization inside the vehicle helps protect vehicle owners from unauthorized access.",
      },
    ],
    ctaHeadline: "Locked Out or Out of Gas Around St. Cloud?",
    ctaSubtext:
      "Call (320) 309-3361 for prompt damage-free unlocking or fuel delivery directly to your vehicle.",
  },
  {
    slug: "motorcycle-towing",
    serviceId: "motorcycle",
    title: "Motorcycle Towing",
    eyebrow: "DEDICATED MOTORCYCLE TRANSPORT • ST. CLOUD, MN",
    seoTitle: "Motorcycle Towing in St. Cloud, MN | Central Towing Service",
    seoDescription:
      "Safe, scratch-free motorcycle towing with front wheel chocks, padded soft straps & low-angle flatbeds across St. Cloud and Central MN. Call (320) 309-3361.",
    heroHeading: "Dedicated Motorcycle Transport Built for Zero Paint or Fork Wear.",
    heroDescription:
      "Soft-strap tie-down rigging, stabilized front-wheel positioning, and low-angle flatbed loading crafted to protect cruisers, touring bikes, and sport motorcycles.",
    heroImage: "/images/service-motorcycle.jpg",
    heroAlt: "Touring motorcycle secured upright on Central Towing carrier deck with padded fork soft-straps",
    introHeading: "Two-Wheel Equipment Designed Around Balance & Finish Care",
    introParagraphs: [
      "Unlike four-wheel cars, motorcycles balance cleanly only when front forks and rear geometry are stabilized upright at balanced tension. Standard hook chains or hasty bed loading can easily mar chrome pipes, handlebars, or fairings.",
      "Central Towing uses low-angle flatbed decks, padded loop soft straps, and stable chocking methods to keep your cruiser, sportbike, dual-sport, or touring motorcycle level and protected from pickup through drop-off.",
    ],
    introHighlight:
      "Fleece-wrapped soft straps wrap gently around fork tubes—never scraping paint, cables, or chrome housings.",
    introImage: "/images/central-towing-truck.jpg",
    introAlt: "Central Towing Freightliner carrier ready for delicate motorcycle and local vehicle transport",
    helpHeading: "Motorcycle Transport Needs We Support",
    helpLead:
      "Careful two-wheel hauling from sudden highway flats to seasonal storage or dealership maintenance.",
    helpItems: [
      {
        badge: "TOURING & CRUISER",
        title: "Heavy Touring Bikes & Cruisers",
        description:
          "Balanced upright wheel-chock stabilization and multi-point tension straps protecting wide saddlebags and chrome trim.",
        footerTag: "Front Wheel Chocked",
      },
      {
        badge: "FAIRING PROTECTION",
        title: "Sportbikes & Fairing-Equipped Bikes",
        description:
          "Clean strap clearance around delicate lower fairings, handlebars, and brake lines during low-angle deck loading.",
        footerTag: "Fleece Soft-Straps",
      },
      {
        title: "Roadside Punctures & Stalls",
        description:
          "Immediate highway pickup along I-94, Highway 10, and scenic Mississippi River routes when a rear tire loses air.",
        footerTag: "Low-Angle Flatbed",
      },
      {
        title: "Dealership & Service Transfers",
        description:
          "Scheduled transport cleanly between your St. Cloud garage and regional motorcycle repair specialists.",
        footerTag: "Shop-to-Garage Care",
      },
      {
        title: "Non-Running & Project Motorcycles",
        description:
          "Gentle manual ramp loading and balance stabilization for non-running vintage bikes and custom builds.",
        footerTag: "Upright Balance Load",
      },
      {
        title: "Fair-Weather or Shoulder-Season Moves",
        description:
          "Prompt dispatch year-round whenever sudden rain or early snow makes riding unsafe.",
        footerTag: "Year-Round Dispatch",
      },
    ],
    equipmentHeading: "Motorcycle Cradle & Soft-Tie Security",
    equipmentLead:
      "Every tie-down point is checked for zero contact against painted tanks, switches, hydraulic lines, or exhaust shields.",
    equipmentSpecs: [
      {
        label: "Tie-Down System",
        heading: "Fleece Soft-Loop Tie-Downs",
        detail: "Fleece-lined loop soft-straps matched with tension ratchets",
      },
      {
        label: "Loading Angle",
        heading: "Low-Grade Hydraulic Ramps",
        detail: "Low-grade hydraulic flatbed ramps minimizing bottom-out belly contact",
      },
      {
        label: "Upright Stability",
        heading: "Front Wheel Chocking",
        detail: "Front wheel chocking & balanced suspension compression checking",
      },
      {
        label: "Local Knowledge",
        heading: "24/7 Greater St. Cloud Routes",
        detail: "24/7 highway & town dispatch around Greater St. Cloud",
      },
    ],
    processSteps: SHARED_PROCESS_STEPS(
      "Tell dispatch your motorcycle make/style and whether it rolls freely so soft-strap cradles and ramps arrive ready."
    ),
    faqs: [
      {
        id: "mc-1",
        question: "Do you haul motorcycles on standard hook trucks?",
        answer:
          "No. Motorcycles require stable upright deck support using flatbeds paired with front-wheel stabilization and padded soft-strap loops rather than hook-and-chain setups.",
      },
      {
        id: "mc-2",
        question: "Will the straps touch my motorcycle's handlebars, switches, or fairings?",
        answer:
          "We route soft fleece-lined loops carefully around rigid triple-tree or lower frame mounts specifically to clear switch housings, brake cables, fuel tanks, and painted fairings.",
      },
      {
        id: "mc-3",
        question: "Can you move heavy baggers and touring motorcycles?",
        answer:
          "Yes. Low-angle hydraulic flatbed decks and heavy-rated wheel tie-downs easily support large touring cruisers, baggers, and full-dress bikes.",
      },
      {
        id: "mc-4",
        question: "Can I ride along or wait at the shop for drop-off?",
        answer:
          "Ask dispatch when calling (320) 309-3361 about passenger cab space or timing coordination with your St. Cloud motorcycle service shop.",
      },
    ],
    ctaHeadline: "Need Careful, Soft-Strap Motorcycle Transport?",
    ctaSubtext:
      "Call (320) 309-3361 to dispatch a dedicated flatbed crew across St. Cloud & Central Minnesota.",
  },
];

export const SERVICE_DETAILS_BY_SLUG: Record<string, ServiceDetailSpec> =
  Object.fromEntries(SERVICE_DETAILS_LIST.map((item) => [item.slug, item]));
