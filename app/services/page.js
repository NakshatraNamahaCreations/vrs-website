import Link from "next/link";
import {
  HiOutlineWrenchScrewdriver,
  HiOutlineShieldCheck,
  HiOutlineArrowPath,
  HiOutlineBeaker,
  HiOutlineSparkles,
  HiOutlineBuildingOffice2,
  HiOutlineCog6Tooth,
  HiOutlineClipboardDocumentCheck,
  HiArrowRight,
  HiOutlinePhone,
  HiCheck,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa6";
import Faq from "../components/Faq";
import styles from "./services.module.css";

export const metadata = {
  title: "Water Purifier Service in Bangalore | RO Repair & AMC",
  description:
    "Water purifier service in Bangalore: installation, same-day RO repair, AMC from ₹1,499, genuine filters, tank cleaning and free TDS test. All brands.",
  keywords: [
    "water purifier service in Bangalore",
    "RO repair in Bangalore",
    "water purifier installation",
    "RO AMC plans in Bangalore",
    "RO filter replacement",
    "water tank cleaning",
    "free TDS water test",
    "commercial RO plant service",
    "RO service near me",
  ],
  alternates: {
    canonical: "https://www.vrswaterpurifiersalesandservices.com/services/",
  },
  openGraph: {
    title: "Water Purifier Service in Bangalore | RO Repair & AMC",
    description:
      "Water purifier service in Bangalore: installation, same-day RO repair, AMC from ₹1,499, genuine filters, tank cleaning and free TDS test. All brands.",
    url: "https://www.vrswaterpurifiersalesandservices.com/services/",
    type: "website",
  },
};

const services = [
  {
    slug: "water-purifier-installation",
    icon: <HiOutlineWrenchScrewdriver />,
    title: "Water Purifier Installation",
    body:
      "Professional installation by trained technicians. Clean, tidy and on time.",
    features: ["Free installation on new units", "Wall mount, under-sink or countertop", "Complete water inlet setup"],
  },
  {
    slug: "ro-repair-in-bangalore",
    icon: <HiOutlineArrowPath />,
    title: "RO Repair & Service",
    body:
      "Same-day RO repair in Bangalore for every leading brand, with genuine parts and warrantied work. The fastest water purifier service in Bangalore when your purifier stops working.",
    features: ["Same-day doorstep visit", "All brands supported", "3-month service warranty"],
    featured: true,
  },
  {
    slug: "ro-amc-plans",
    icon: <HiOutlineShieldCheck />,
    title: "RO AMC Plans",
    body:
      "Scheduled filter changes, priority visits and discounted spares on one yearly contract.",
    features: ["Scheduled quarterly visits", "Priority same-day support", "Discounted spare-parts pricing"],
  },
  {
    slug: "ro-filter-replacement",
    icon: <HiOutlineCog6Tooth />,
    title: "RO Filter &amp; Spare Replacement",
    body:
      "Genuine sediment filters, carbon filters, RO membranes, UV lamps and OEM spares.",
    features: ["100% original parts", "Bulk discounts", "Same-day availability"],
  },
  {
    slug: "free-tds-water-test",
    icon: <HiOutlineBeaker />,
    title: "Free TDS Water Testing",
    body:
      "A doorstep TDS, hardness and pH check with honest advice and no obligation.",
    features: ["Free on-site TDS check", "Written water quality report", "Personalised purifier advice"],
  },
  {
    slug: "water-tank-cleaning",
    icon: <HiOutlineSparkles />,
    title: "Water Tank Cleaning & Sanitisation",
    body:
      "Food-grade cleaning of storage tanks, pipes and the purifier's internal chambers.",
    features: ["Food-grade cleaning agents", "Every 6 – 12 months", "Included in AMC plans"],
  },
  {
    slug: "commercial-ro-plants",
    icon: <HiOutlineBuildingOffice2 />,
    title: "Commercial &amp; Industrial RO Services",
    body:
      "RO plants, softeners and multi-outlet systems for offices, clinics, cafés and factories.",
    features: ["25 – 500 LPH capacity", "Custom plant design", "Annual service contracts"],
  },
  {
    slug: "water-purifier-consultation",
    icon: <HiOutlineClipboardDocumentCheck />,
    title: "Water Consultation & Audit",
    body:
      "A 30-minute expert session to audit your current setup.",
    features: ["30-minute expert session", "Independent brand advice", "Free water quality report"],
  },
];

const amcPlans = [
  {
    name: "Basic",
    price: "₹1,499",
    period: "per year",
    tagline: "Peace of mind for a single home purifier.",
    perks: [
      "2 scheduled visits",
      "Free TDS &amp; water quality check",
      "Priority phone support",
      "10% off on spare parts",
    ],
  },
  {
    name: "Standard",
    price: "₹2,999",
    period: "per year",
    tagline: "Everything most homes need.",
    perks: [
      "4 scheduled visits",
      "Free filter cleaning &amp; tank wash",
      "Free RO membrane check",
      "20% off on spare parts",
      "24-hour response window",
    ],
    featured: true,
  },
  {
    name: "Premium",
    price: "₹4,499",
    period: "per year",
    tagline: "Full-cover plan with parts included.",
    perks: [
      "Unlimited visits",
      "Sediment &amp; carbon filters included",
      "Tank sanitisation twice a year",
      "30% off on major spares",
      "Same-day priority visits",
    ],
  },
];

const process = [
  {
    n: "01",
    title: "Book",
    body: "Call, WhatsApp or fill in the form in under 60 seconds.",
  },
  {
    n: "02",
    title: "Confirm your slot",
    body: "Get a same-day or next-day slot confirmed.",
  },
  {
    n: "03",
    title: "Diagnose & quote",
    body: "A certified technician checks your purifier on site and gives you a fixed quote.",
  },
  {
    n: "04",
    title: "Service & Water Test",
    body: "The work is done, your water is tested, and you get a written report.",
  },
];

const serviceFaqs = [
  {
    q: "How quickly can I get water purifier service in Bangalore?",
    a: "Most bookings get a same-day or next-day slot. Same-day doorstep visits are available within Bangalore city limits.",
  },
  {
    q: "Do you service all brands?",
    a: "Yes. We provide water purifier service in Bangalore for every leading brand, including Aquaguard, Kent, AO Smith, Livpure and Pureit.",
  },
  {
    q: "How much does an RO AMC cost?",
    a: "Our AMC plans cost ₹1,499 (Basic), ₹2,999 (Standard) and ₹4,499 (Premium) per year.",
  },
  {
    q: "How often should a water tank be cleaned?",
    a: "Every 6 to 12 months. Tank sanitisation is included in our AMC plans.",
  },
  {
    q: "Is the water test really free?",
    a: "Yes. The on-site TDS, hardness and pH check and the written report are free, with no obligation to buy.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className={styles.hero}>
        <div className={styles.heroDecor} aria-hidden />
        <div className={`container ${styles.heroInner}`}>
          <span className={styles.eyebrow}>
            Our Services <em />
          </span>
          <h1>
            Water Purifier Service in<br/> Bangalore:
            Everything <br/>Your  <span className={styles.hilite}>Purifier Needs</span>
          </h1>
          <p>
           From installation and RO repair to AMC plans, genuine spares, water testing and commercial plants, VRS gives you complete water purifier service in Bangalore. One trusted team, 17+ years, every leading brand.
          </p>
        </div>
      </section>

      {/* ============ SERVICES GRID ============ */}
      <section className={styles.servicesSection}>
        <div className="container">
          <div className={styles.servicesHead}>
            <div>
              <span className={styles.eyebrow}>
                What we do <em />
              </span>
              <h2>
                End-to-End Water Purifier <br />
                <span className={styles.hilite}> Service in Bangalore</span>
              </h2>
            </div>
            <p>
              Eight services that cover your purifier's whole life, from the first installation to the tenth-year filter change.
            </p>
          </div>

          <div className={styles.servicesGrid}>
            {services.map((s, i) => (
              <article
                key={s.title}
                className={`${styles.serviceCard} ${s.featured ? styles.serviceCardFeatured : ""}`}
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <span className={styles.serviceIcon}>{s.icon}</span>
                <h3 dangerouslySetInnerHTML={{ __html: s.title }} />
                <p dangerouslySetInnerHTML={{ __html: s.body }} />
                <ul className={styles.serviceFeatures}>
                  {s.features.map((f) => (
                    <li key={f}>
                      <span className={styles.tickIcon}><HiCheck /></span>
                      <span dangerouslySetInnerHTML={{ __html: f }} />
                    </li>
                  ))}
                </ul>
                <Link href={`/services/${s.slug}`} className={styles.serviceLink}>
                  Know more <HiArrowRight />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ AMC PLANS ============ */}
      <section className={styles.amcSection}>
        <div className="container">
          <div className={styles.amcHead}>
            <span className={styles.eyebrow} style={{ justifyContent: "center" }}>AMC Plans <em /></span>
            <h2>
              RO AMC Plans in Bangalore: Annual maintenance,
              done <span className={styles.hilite}>right.</span>
            </h2>
            <p>
              Scheduled visits, genuine parts and priority support at one fixed yearly price. Our AMC is the easiest way to get regular water purifier service in Bangalore without chasing technicians.
            </p>
          </div>

          <div className={styles.amcGrid}>
            {amcPlans.map((p, i) => (
              <article key={p.name} className={`${styles.amcCard} ${p.featured ? styles.amcCardFeatured : ""}`} style={{ animationDelay: `${i * 80}ms` }}>
                {p.featured && <span className={styles.amcBadge}>Most popular</span>}
                <span className={styles.amcName}>{p.name}</span>
                <div className={styles.amcPrice}>
                  <b>{p.price}</b>
                  <span>{p.period}</span>
                </div>
                <p className={styles.amcTagline}>{p.tagline}</p>
                <ul className={styles.amcPerks}>
                  {p.perks.map((perk) => (
                    <li key={perk}>
                      <span className={styles.tickIcon}><HiCheck /></span>
                      <span dangerouslySetInnerHTML={{ __html: perk }} />
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className={styles.amcCta}>
                  Choose {p.name} <HiArrowRight />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PROCESS ============ */}
      <section className={styles.processSection}>
        <div className="container">
          <div className={styles.processHead}>
            <span className={styles.eyebrow}>How it works <em /></span>
            <h2>
              Four simple steps.<br />
              <span className={styles.hilite}>Zero hassle.</span>
            </h2>
            <p>
              Booking <strong>water purifier service in Bangalore</strong> with VRS takes less than a minute.
            </p>
          </div>
          <div className={styles.processGrid}>
            {process.map((step, i) => (
              <div key={step.n} className={styles.processStep} style={{ animationDelay: `${i * 80}ms` }}>
                <span className={styles.processNum}>{step.n}</span>
                <b>{step.title}</b>
                <em dangerouslySetInnerHTML={{ __html: step.body }} />
                {i < process.length - 1 && <span className={styles.processConnector} aria-hidden />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className={styles.cta}>
        <div className={styles.ctaBg} aria-hidden />
        <div className={`container ${styles.ctaInner}`}>
          <div className={styles.ctaCopy}>
            <h2>
              Book Your Water Purifier Service in Bangalore{" "}
              <span className={styles.hilite}>Today</span>
            </h2>
            <p>
              Looking for <strong>RO service near me</strong> in Uttarahalli or anywhere in Bangalore? Book a visit or a free TDS test now.
            </p>
          </div>
          <div className={styles.ctaBtns}>
            <Link href="/contact" className={styles.ctaCall}>
              <HiOutlineWrenchScrewdriver /> Book a Service
            </Link>
            <a href="tel:+919008155065" className={styles.ctaBook}>
              <HiOutlinePhone /> Call +91 9008155065
            </a>
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <Faq
        items={serviceFaqs}
        lede={
          <>
            Quick answers on <strong>water purifier service in Bangalore</strong> —
            response time, brands, AMC pricing, tank cleaning and TDS testing.
          </>
        }
      />
    </>
  );
}
