/**
 * Shared services catalogue — used by the home page section and the
 * per-service detail pages under /services/[slug].
 *
 * `iconKey` is mapped to an actual react-icon at the render site (client
 * component) so this file stays icon-free and importable server-side.
 */

export function slugifyService(name) {
  return String(name || "")
    .toLowerCase()
    // Decode HTML-encoded ampersands (`&amp;`) and plain `&` to dashes so
    // "Repair &amp; Service" and "Repair & Service" both slugify identically.
    .replace(/&amp;/g, "-")
    .replace(/&/g, "-")
    // Turn the word "and" into a dash too (word boundary avoids matching
    // "handout" and friends).
    .replace(/\band\b/g, "-")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export const services = [
  {
    slug: "water-purifier-installation",
    title: "Water Purifier Installation in Bangalore",
    metaTitle: "Water Purifier Installation in Bangalore | Free | VRS",
    metaDescription:
      "Free water purifier installation in Bangalore on every new unit from VRS. Wall-mount, under-sink or countertop RO setup in 24 hrs. 3-month warranty.",
    keywords: [
      "water purifier installation in Bangalore",
      "RO installation",
      "free water purifier installation",
      "wall-mount, under-sink and countertop RO setup",
      "RO installation in Uttarahalli",
      "Aquaguard installation",
      "Kent installation",
      "AO Smith installation",
    ],
    iconKey: "wrench",
    tagline: "Clean, tidy, on time. Every time.",
    body:
      "Get professional water purifier installation in Bangalore from VRS. Our trained technicians fit every type of new purifier, from wall-mounted RO units to under-sink systems, and commission each one to the manufacturer's specifications.",
    features: [
      "Wall-mount, under-sink or countertop setup",
      "Complete water inlet connection",
      "Same-day or next-day slot",
    ],
    detailFeatures: [
      "Free installation on new purifiers bought from VRS",
      "Wall-mount, under-sink or countertop setup",
      "Water inlet plumbing and mounting hardware",
      "Performance check after installation, plus a hand-over demo",
    ],
    whyHeading: "Why Choose VRS for RO Installation?",
    whyIntro:
      "Families choose VRS for water purifier installation in Bangalore because the job is done right the first time.",
    whyItems: [
      {
        title: "Certified Technicians",
        body: "Factory-trained and background-verified.",
      },
      {
        title: "Genuine OEM Parts",
        body: "Original spares only, and every replacement is warrantied.",
      },
      {
        title: "Transparent Pricing",
        body: "Upfront quotes with no hidden charges.",
      },
    ],
    faqs: [
      {
        q: "Is water purifier installation in Bangalore free with VRS?",
        a: "Yes. Water purifier installation in Bangalore is free on every new purifier you buy from VRS.",
      },
      {
        q: "What types of purifiers do you install?",
        a: "Wall-mounted, under-sink and countertop purifiers from Aquaguard, Kent, AO Smith, Livpure and Pureit.",
      },
      {
        q: "How soon can you install my purifier?",
        a: "Most installations are scheduled within 24 hours of booking, in a same-day or next-day slot.",
      },
      {
        q: "What is included in the installation?",
        a: "Mounting hardware, water inlet plumbing, a performance check and a hand-over demo.",
      },
      {
        q: "Is the installation covered by warranty?",
        a: "Yes. Every installation carries a 3-month workmanship warranty.",
      },
    ],
    faqLedeKeyword: "water purifier installation in Bangalore",
    faqLedeRest: "— pricing, brands, timelines and warranty.",
    process: [
      { title: "Schedule a slot", body: "Book online or by phone. Most installs happen within 24 hours." },
      { title: "Site survey", body: "Our technician checks the space and confirms the best mounting position." },
      { title: "Install & demo", body: "Plumbing, mounting, a live water quality check and a walkthrough of how to use your purifier." },
    ],
    accent: "linear-gradient(135deg, #0f7fbf, #14c9a1)",
  },
  {
    slug: "ro-repair-in-bangalore",
    title: "Water Purifier Repair in Bangalore",
    metaTitle: "Water Purifier Repair in Bangalore | Same-Day | VRS",
    metaDescription:
      "Same-day water purifier repair in Bangalore for Aquaguard, Kent, Livpure and all brands. Genuine parts, upfront quote, 3-month warranty. Book now.",
    keywords: [
      "water purifier repair in Bangalore",
      "RO repair in Bangalore",
      "RO service near me",
      "same-day RO repair",
      "water purifier service centre",
      "Aquaguard repair",
      "Kent RO repair",
      "RO not working repair",
    ],
    iconKey: "repair",
    tagline: " Same-day diagnosis for every brand.",
    body:
      "Book same-day water purifier repair in Bangalore and a VRS technician comes to your door. We carry genuine OEM parts, quote the price before work starts, and back every RO repair with a 3-month workmanship warranty.",
    features: [
      "Genuine OEM spare parts",
      "Fixed quote after diagnosis, no hidden charges",
      "3-month workmanship warranty",
    ],
    detailFeatures: [
      "Same-day doorstep visit within city limits",
      "All major brands supported, including Aquaguard, Kent and Livpure",
      "Genuine spare parts with warranty",
      "3-month service warranty on all repairs",
    ],
    faqs: [
      {
        q: "How fast can I get water purifier repair in Bangalore?",
        a: "We offer same-day water purifier repair in Bangalore. A technician usually reaches you within a few hours within city limits.",
      },
      {
        q: "Which brands do you repair?",
        a: "All major brands, including Aquaguard, Kent, AO Smith, Livpure and Pureit.",
      },
      {
        q: "Will I know the cost before the repair?",
        a: "Yes. Our technician diagnoses the problem on site and gives you an upfront quote before any work starts.",
      },
      {
        q: "Is the repair covered by warranty?",
        a: "Yes. Every repair carries a 3-month workmanship warranty, and replacement parts are genuine and warrantied.",
      },
      {
        q: "My RO is leaking or not giving water. Can you fix it?",
        a: "Yes. Leaks, no water, low flow and bad taste are among the most common problems we fix on the same day.",
      },
    ],
    faqLedeKeyword: "water purifier repair in Bangalore",
    faqLedeRest: "— response time, brands, pricing and warranty.",
    process: [
      { title: "Describe the issue", body: "Tell us what is wrong by phone or WhatsApp: a leak, no water, low flow or a bad taste" },
      { title: "Same-day visit", body: "A technician arrives with a full parts kit, usually within a few hours." },
      { title: "Repair & sign-off", body: "You get a transparent quote, a quick fix and a 3-month workmanship warranty." },
    ],
    accent: "linear-gradient(135deg, #14c9a1, #0f7fbf)",
  },
  {
    slug: "ro-amc-plans",
    title: "Water Purifier AMC in Bangalore",
    metaTitle: "Water Purifier AMC in Bangalore | From ₹1,499 | VRS",
    metaDescription:
      "Water purifier AMC in Bangalore from ₹1,499 a year. Scheduled visits, priority same-day support, filter cover and up to 30% off spares. All brands.",
    keywords: [
      "water purifier AMC in Bangalore",
      "RO AMC in Bangalore",
      "RO annual maintenance contract",
      "water purifier AMC plans",
      "RO AMC price",
      "water purifier maintenance service",
      "RO service contract",
    ],
    iconKey: "shield",
    tagline: "Set it and forget it maintenance.",
    body:
      "A water purifier AMC in Bangalore from VRS puts your purifier's health on autopilot. You get scheduled service visits, priority same-day support and discounted spare parts, all for one predictable annual fee.",
    features: [
      "Scheduled check-up visits",
      "Priority same-day call-outs",
      "Up to 30% off spare parts",
    ],
    detailFeatures: [
      "Scheduled service visits through the year",
      "Priority same-day support call-outs",
      "Discounted pricing on spare parts",
      "Complete filter-change coverage on the Premium plan",
    ],
    amcHeading: "Choose Your RO AMC Plan",
    amcIntro:
      "Three plans, one yearly price each. Pick the cover that suits your home.",
    amcPlans: [
      {
        name: "Basic",
        price: "₹1,499",
        period: "/ year",
        tagline: "Peace of mind for a single home purifier.",
        perks: [
          "2 scheduled visits",
          "Free TDS and water quality check",
          "Priority phone support",
          "10% off spare parts",
        ],
      },
      {
        name: "Standard",
        price: "₹2,999",
        period: "/ year",
        tagline: "Everything most homes need.",
        perks: [
          "4 scheduled visits",
          "Free filter cleaning and tank wash",
          "Free RO membrane check",
          "20% off spare parts",
          "24-hour response window",
        ],
        featured: true,
      },
      {
        name: "Premium",
        price: "₹4,499",
        period: "/ year",
        tagline: "Full cover, with filters included.",
        perks: [
          "Unlimited visits",
          "Sediment and carbon filters included",
          "Tank sanitisation twice a year",
          "30% off major spares",
          "Same-day priority visits",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a water purifier AMC in Bangalore cost?",
        a: "A water purifier AMC in Bangalore from VRS costs ₹1,499 (Basic), ₹2,999 (Standard) or ₹4,499 (Premium) per year.",
      },
      {
        q: "Which AMC plan includes filters?",
        a: "The Premium plan includes sediment and carbon filters, plus tank sanitisation twice a year.",
      },
      {
        q: "Do you offer AMC for all brands?",
        a: "Yes. Our AMC plans cover Aquaguard, Kent, AO Smith, Livpure, Pureit and other leading brands.",
      },
      {
        q: "What happens if my purifier breaks down between visits?",
        a: "AMC customers get priority support. Premium customers get same-day priority visits.",
      },
      {
        q: "How many service visits do I get?",
        a: "Basic includes 2 scheduled visits, Standard includes 4, and Premium includes unlimited visits.",
      },
    ],
    faqLedeKeyword: "water purifier AMC in Bangalore",
    faqLedeRest: "— pricing, plan cover, brands and service visits.",
    process: [
      { title: "Choose a plan", body: "Basic, Standard or Premium. One predictable annual fee." },
      { title: "Scheduled visits", body: "We arrive on time for a full check-up and a filter change if needed." },
      { title: "Priority support", body: "Something wrong between visits? You skip the queue." },
    ],
    accent: "linear-gradient(135deg, #052a4a, #0f7fbf)",
  },
  {
    slug: "free-tds-water-test",
    title: "Free Water Testing in Bangalore",
    metaTitle: "Free Water Testing in Bangalore | TDS Test at Home",
    metaDescription:
      "Free water testing in Bangalore at your door. TDS, hardness and pH check with a written report and brand-neutral purifier advice. No obligation.",
    keywords: [
      "free water testing in Bangalore",
      "free TDS test at home",
      "water quality test",
      "TDS hardness and pH test",
      "drinking water testing",
      "home water test",
      "water quality report",
    ],
    iconKey: "beaker",
    tagline: "Know your water. Choose right.",
    body:
      "Book free water testing in Bangalore and find out whether your home needs an RO, a UV purifier or a softener. We test TDS, hardness and pH at your door, then give you a written report and an honest recommendation. There is no obligation to buy.",
    features: [
      "On-site TDS, hardness and pH check",
      "Written water quality report",
      "No-obligation purifier advice",
    ],
    detailFeatures: [
      "Free on-site TDS, hardness and pH check",
      "Written water quality report delivered at your door",
      "Independent, brand-neutral purifier advice",
      "No obligation and no upselling",
    ],
    faqs: [
      {
        q: "Is your free water testing in Bangalore really free of charge?",
        a: "Yes. Our free water testing in Bangalore costs nothing, and there is no obligation to buy a purifier.",
      },
      {
        q: "What do you test?",
        a: "We test TDS, hardness and pH using calibrated instruments.",
      },
      {
        q: "Will I get a written report?",
        a: "Yes. You get a written water quality report at your door, with a recommendation.",
      },
      {
        q: "How does the test help me choose a purifier?",
        a: "Your results show whether you need an RO, a UV purifier or a softener, so you buy only what your water needs.",
      },
      {
        q: "Will you push me to buy a purifier?",
        a: "No. Our advice is independent and brand-neutral, with no upselling.",
      },
    ],
    faqLedeKeyword: "free water testing in Bangalore",
    faqLedeRest: "— cost, what we test, the report and our advice.",
    process: [
      { title: "Book a slot", body: "Zero cost, zero obligation." },
      { title: "Doorstep test", body: "We test TDS, hardness and pH with calibrated instruments." },
      { title: "Report & Advice", body: "You get a written report and advice on what, if anything, your water needs." },
    ],
    accent: "linear-gradient(135deg, #14c9a1, #052a4a)",
  },
  {
    slug: "ro-filter-replacement",
    title: "RO Filter Replacement in Bangalore",
    metaTitle: "RO Filter Replacement in Bangalore | Same-Day | VRS",
    metaDescription:
      "Same-day RO filter replacement in Bangalore: sediment, carbon, RO membrane and UV lamp. 100% original parts, warranty on every spare. All brands.",
    keywords: [
      "RO filter replacement in Bangalore",
      "RO membrane replacement",
      "water purifier spare parts",
      "RO filter change",
      "UV lamp replacement",
      "sediment and carbon filter replacement",
      "genuine RO spares",
    ],
    iconKey: "cog",
    tagline: "Genuine parts, on the same day.",
    body:
      "Get same-day RO filter replacement in Bangalore from VRS. Sediment filters, carbon filters, RO membranes, UV lamps and every OEM spare are in stock. Each replacement is fitted by our certified technicians and comes with a proper warranty.",
    features: [
      "100% original OEM parts",
      "Same-day availability across most brands",
      "Bulk discounts for offices and cafés",
      "Warranty on all replacement parts",
    ],
    detailFeatures: [
      "100% original OEM parts",
      "Same-day availability across most brands",
      "Bulk discounts for offices and cafés",
      "Warranty on all replacement parts",
    ],
    faqs: [
      {
        q: "How quickly can I get RO filter replacement in Bangalore?",
        a: "Most RO filter replacement in Bangalore is done on the same day, because we stock spares for most brands.",
      },
      {
        q: "Which parts do you replace?",
        a: "Sediment filters, carbon filters, RO membranes, UV lamps and other OEM spares.",
      },
      {
        q: "Are the spare parts original?",
        a: "Yes. We use 100% original OEM parts, and every replacement part carries a warranty.",
      },
      {
        q: "Do you offer discounts for offices?",
        a: "Yes. Offices and cafés get bulk discounts on filters and spares.",
      },
      {
        q: "How do I know which filter my purifier needs?",
        a: "Send us your purifier model or a photo, and we will match the correct spare before you confirm the quote.",
      },
    ],
    faqLedeKeyword: "RO filter replacement in Bangalore",
    faqLedeRest: "— turnaround, parts, pricing and warranty.",
    process: [
      { title: "Tell us the model", body: "Share your purifier model or a photo so we can match the right spare." },
      { title: "Confirm the quote", body: "Transparent OEM pricing, with the warranty period stated upfront." },
      { title: "Same-day fit", body: "Delivery and installation on the same day, with a leak test before we leave." },
    ],
    accent: "linear-gradient(135deg, #0f7fbf, #6cc7ec)",
  },
  {
    slug: "water-tank-cleaning",
    title: "Water Tank Cleaning in Bangalore",
    metaTitle: "Water Tank Cleaning in Bangalore | Food-Grade | VRS",
    metaDescription:
      "Water tank cleaning in Bangalore with food-grade sanitiser. Full drain, scrub, pipe flush and refill in a 90-minute slot. Free with Premium AMC.",
    keywords: [
      "water tank cleaning in Bangalore",
      "water tank cleaning service",
      "tank sanitisation",
      "overhead tank cleaning",
      "sump cleaning",
      "water purifier deep cleaning",
      "food-grade tank cleaning",
      "water tank cleaning service near me in Bangalore",
      "overhead water tank cleaning in Bangalore",
      "sump and tank cleaning in Uttarahalli",
      "food-grade water tank sanitisation",
      "water tank cleaning cost in Bangalore",
      "how often to clean water tank",
      "RO purifier tank cleaning service",
    ],
    iconKey: "sparkles",
    tagline: "Food-grade cleaning, top to bottom.",
    body:
      "VRS offers deep water tank cleaning in Bangalore for storage tanks, pipes and your purifier's internal chambers. We use food-grade sanitising agents that remove biofilm, algae and mineral scale.",
    features: [
      "Food-grade sanitising agents, zero residue",
      "Recommended every 6 – 12 months",
      "Bundled free with all AMC Premium plans",
      "Complete tank drain, scrub and re-fill",
    ],
    detailFeatures: [
      "Food-grade sanitising agents with zero residue",
      "Complete tank drain, scrub and refill",
      "Recommended every 6 to 12 months",
      "Included free with the Premium AMC plan",
    ],
    faqs: [
      {
        q: "How often should I book water tank cleaning in Bangalore?",
        a: "We recommend water tank cleaning in Bangalore every 6 to 12 months to keep biofilm, algae and scale away.",
      },
      {
        q: "Is the cleaning agent safe?",
        a: "Yes. We use food-grade sanitising agents that leave zero residue.",
      },
      {
        q: "How long does the cleaning take?",
        a: "Most jobs fit into a 90-minute slot, including the drain, scrub, refill and TDS check.",
      },
      {
        q: "Is tank sanitisation included in your AMC?",
        a: "Yes. The Premium AMC plan includes tank sanitisation twice a year at no extra cost.",
      },
      {
        q: "What does the service remove?",
        a: "Biofilm, algae and mineral scale from tanks, pipes and purifier chambers.",
      },
    ],
    faqLedeKeyword: "water tank cleaning in Bangalore",
    faqLedeRest: "— frequency, safety, timing and AMC cover.",
    process: [
      { title: "Schedule a slot", body: "Book a 90-minute window that fits your family or office routine." },
      { title: "Full drain & scrub", body: "Tank drained, chambers scrubbed and pipes flushed with food-grade sanitiser." },
      { title: "Refill & sign-off", body: "System refilled, TDS checked and a fresh-taste demo before we leave." },
    ],
    accent: "linear-gradient(135deg, #14c9a1, #6cc7ec)",
  },
  {
    slug: "commercial-ro-plants",
    title: "Commercial RO Plant in Bangalore",
    metaTitle: "Commercial RO Plant in Bangalore | 25–500 LPH | VRS",
    metaDescription:
      "Commercial RO plant in Bangalore from 25 to 500 LPH for offices, clinics, cafés and factories. Custom design, turnkey install and annual service.",
    keywords: [
      "commercial RO plant in Bangalore",
      "industrial RO plant",
      "commercial water purifier",
      "RO plant for office",
      "RO plant for restaurant",
      "water softener plant",
      "RO plant AMC",
    ],
    iconKey: "building",
    tagline: "25 to 500 LPH systems, custom-built.",
    body:
      "VRS designs every commercial RO plant in Bangalore around your site. We supply large-capacity RO plants, water softeners and multi-outlet systems for offices, clinics, cafés and factories, then deliver and maintain the whole setup.",
    features: [
      "25 – 500 LPH capacity systems",
      "Custom plant design and site survey",
      "Multi-outlet distribution and storage",
      "Annual service contracts and priority support",
    ],
    detailFeatures: [
      "25 to 500 LPH capacity systems",
      "Custom plant design and site survey",
      "Multi-outlet distribution and storage",
      "Annual service contracts and priority support",
    ],
    faqs: [
      {
        q: "What capacity can a commercial RO plant in Bangalore from VRS handle?",
        a: "We build every commercial RO plant in Bangalore to your load, from 25 LPH to 500 LPH.",
      },
      {
        q: "Which businesses do you serve?",
        a: "Offices, clinics, cafés, restaurants and factories.",
      },
      {
        q: "Do you supply water softeners too?",
        a: "Yes. We install water softeners and multi-outlet distribution systems along with RO plants.",
      },
      {
        q: "Do you service the plant after installation?",
        a: "Yes. Every plant can come with an annual service contract and priority support.",
      },
      {
        q: "How do you decide the right plant size?",
        a: "Our team surveys your site, tests the water source and maps your daily usage before designing the plant.",
      },
    ],
    faqLedeKeyword: "commercial RO plant in Bangalore",
    faqLedeRest: "— capacity, use-cases, softeners, service and sizing.",
    process: [
      { title: "Site survey", body: "We visit, measure the water source and map out your usage load." },
      { title: "Custom design", body: "Bespoke plant spec — capacity, footprint, storage and distribution." },
      { title: "Install & AMC", body: "Turnkey install with an annual service contract for zero-downtime uptime." },
    ],
    accent: "linear-gradient(135deg, #052a4a, #14c9a1)",
  },
  {
    slug: "water-purifier-consultation",
    title: "Water Purifier Consultation in Bangalore",
    metaTitle: "Water Purifier Consultation in Bangalore | Free | VRS",
    metaDescription:
      "Free 30-minute water purifier consultation in Bangalore, at home or on video. Water test, setup audit and a brand-neutral written recommendation.",
    keywords: [
      "water purifier consultation in Bangalore",
      "water purifier expert advice",
      "water quality audit",
      "which water purifier to buy",
      "RO vs UV advice",
      "brand-neutral purifier advice",
      "home water audit",
    ],
    iconKey: "clipboard",
    tagline: "Straight advice, no sales pitch.",
    body:
      "Book a free 30-minute water purifier consultation in Bangalore. We audit your current setup, test your source water and recommend the right system, whatever the brand.",
    features: [
      "30-minute expert consultation",
      "Free water-quality report",
      "Independent, brand-neutral recommendation",
      "Follow-up support after installation",
    ],
    detailFeatures: [
      "30-minute expert consultation",
      "Free water quality report",
      "Independent, brand-neutral recommendation",
      "Follow-up support after installation",
    ],
    faqs: [
      {
        q: "Is the water purifier consultation in Bangalore free?",
        a: "Yes. The 30-minute water purifier consultation in Bangalore and the water quality report are free.",
      },
      {
        q: "Can I have the consultation on a video call?",
        a: "Yes. Choose a home visit or a video call, whichever suits you.",
      },
      {
        q: "Will you recommend only one brand?",
        a: "No. Our recommendation is brand-neutral, with options across leading brands and honest trade-offs.",
      },
      {
        q: "What do you check during the audit?",
        a: "Your source water, your current purifier setup and how much water your household uses.",
      },
      {
        q: "Do you help after I buy a purifier?",
        a: "Yes. Follow-up support after installation is part of the consultation.",
      },
    ],
    faqLedeKeyword: "water purifier consultation in Bangalore",
    faqLedeRest: "— cost, format, brand neutrality, the audit and follow-up.",
    process: [
      { title: "Book a session", body: "Pick a 30-minute slot — home visit or video call, whichever you prefer." },
      { title: "Audit & test", body: "We check your source water, current setup and household usage patterns." },
      { title: "Get a plan", body: "Written recommendation with brand-neutral options and honest trade-offs." },
    ],
    accent: "linear-gradient(135deg, #0f7fbf, #052a4a)",
  },
];
