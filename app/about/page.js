import Link from "next/link";
import styles from "./about.module.css";

export const metadata = {
  title: "About VRS | Trusted Water Purifier Dealer in Bangalore",
  description:
    "VRS is a trusted water purifier dealer in Bangalore since 2008. Genuine RO, UV & UF purifiers, expert installation, repair & AMC from Uttarahalli.",
  keywords: [
    "trusted water purifier dealer in Bangalore",
    "RO water purifier service in Uttarahalli",
    "RO UV UF water purifier",
    "genuine water purifier spare parts",
    "water purifier installation",
    "free TDS test at home",
    "Aquaguard",
    "Kent",
    "AO Smith",
    "Livpure",
    "Pureit",
  ],
  alternates: {
    canonical: "https://www.vrswaterpurifiersalesandservices.com/about/",
  },
  openGraph: {
    title: "About VRS | Trusted Water Purifier Dealer in Bangalore",
    description:
      "VRS is a trusted water purifier dealer in Bangalore since 2008. Genuine RO, UV & UF purifiers, expert installation, repair & AMC from Uttarahalli.",
    url: "https://www.vrswaterpurifiersalesandservices.com/about/",
    type: "website",
  },
};

const pillars = [
  {
    mark: "01",
    title: "Our Mission",
    body:
      "To provide innovative water purifiers that deliver 100% pure, safe and great-tasting water for a healthier tomorrow.",
  },
  {
    mark: "02",
    title: "Our Vision",
    body:
      "To be the most trusted water purifier dealer in Bangalore, setting the standard for quality, transparency and after-sales care.",
  },
  {
    mark: "03",
    title: "Our Values",
    body:
      "Honesty over upsell. Quality over quick fixes. Long-term relationships over one-time sales.",
  },
];

const features = [
  {
    mark: "RO",
    title: "RO Purification",
    body:
      "A 0.0001-micron reverse osmosis membrane removes dissolved solids, heavy metals and microplastics. It is the heart of every system.",
    featured: true,
  },
  {
    mark: "UV",
    title: "UV Protection",
    body: "A high-intensity ultraviolet chamber kills 99.9% of bacteria, viruses and cysts.",
  },
  {
    mark: "UF",
    title: "UF Filtration",
    body: "Hollow-fibre ultrafiltration polishes the water while keeping essential minerals.",
  },
  {
    mark: "TDS",
    title: "TDS Control",
    body: "Fine-tunes the taste and mineral balance of your drinking water.",
  },
  {
    mark: "AF",
    title: "Advanced Filters",
    body: "Sediment, carbon and post-carbon layers work together to remove dirt, odour and bad taste.",
  },
  {
    mark: "SI",
    title: "Smart Indicators",
    body: "Real-time LEDs and app alerts for filter life, TDS levels and service reminders.",
  },
];

const certifications = ["NSF", "CE", "ISO 9001:2015", "WQA", "BIS"];

export default function AboutPage() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className={styles.hero}>
        <div className={styles.heroWater} aria-hidden />
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>
              About Us <em />
            </span>
            <h1 className={styles.heroTitle}>
              About VRS: Trusted Water<br />
              Purifier Dealer <span className={styles.hilite}>in Bangalore</span>
            </h1>
            <p className={styles.heroTagline}>Pure Water. Better Life.</p>
            <p className={styles.heroLede}>
              At VRS Water Purifiers, we believe every drop should be pure, safe and healthy. As a trusted water purifier dealer in Bangalore since 2008, our mission is simple: water your family can trust, every single day.
            </p>
          </div>

        </div>
      </section>

      {/* ============ STORY ============ */}
      <section className={styles.story}>
        <div className={`container ${styles.storyGrid}`}>
          <div className={styles.storyCopy}>
            <span className={styles.eyebrow}>Our Story <em /></span>
            <h2>
              Driven by a Simple<br />
              Purpose: <span className={styles.hilite}>Your Family's Health.</span>
            </h2>
            <p>
              VRS was founded to make pure, healthy drinking water accessible to every home. Today, VRS is a trusted water purifier dealer in Bangalore and the go-to name for RO water purifier service in Uttarahalli and beyond, relied on by thousands of families across the city.

            </p>
            <p>
             17+ years on, we still keep the same promise: honest advice, genuine spare parts and on-time service. That is why families looking for a trusted water purifier dealer in Bangalore keep coming back to VRS for expert installation, repair and AMC care.

            </p>
          </div>

          <div className={styles.storyImgWrap}>
            <img
              src="/images/abt-img.png"
              alt="VRS Water Purifier service in a family home"
              className={styles.storyImg}
              loading="lazy"
            />
            <div className={styles.storyImgBadge}>
              <b>17+</b>
              <span>Years serving Bangalore</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============ MISSION / VISION / VALUES ============ */}
      <section className={styles.pillars}>
        <div className="container">
          <header className={styles.pillarsHead}>
            <h2>Our Mission, Vision and Values</h2>
            <p>
              Three principles guide every purifier we sell and every service visit we make as a <strong>trusted water purifier dealer in Bangalore</strong>.
            </p>
          </header>
          <div className={styles.pillarsCard}>
            {pillars.map((p) => (
              <div key={p.title} className={styles.pillar}>
                <span className={styles.pillarIcon}>{p.mark}</span>
                <h3>{p.title}</h3>
                {p.body && <p>{p.body}</p>}
                {p.list && (
                  <ul>
                    {p.list.map((item) => (
                      <li key={item}>
                        <span className={styles.tickIcon}>✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                <span className={styles.pillarDots}>
                  <i /><i />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TECHNOLOGY ============ */}
      <section className={styles.tech}>
        <div className={styles.techBg} aria-hidden />
        <div className="container">
          <header className={styles.techHead}>
            <div>
              <span className={styles.eyebrow}>
                Advanced Technology <em />
              </span>
              <h2 className={styles.techHeading}>
                Purity in <span className={styles.hilite}>Every Drop:</span> RO, UV and UF Water Purification

              </h2>
            </div>
            <div className={styles.techIntro}>
              <p>
                Every VRS purifier uses a six-stage RO, UV and UF purification stack, from coarse sediment removal to ionic-level polishing, engineered to work as one system. This technology is why families see VRS as a trusted water purifier dealer in Bangalore.
              </p>
            </div>
          </header>

          <div className={styles.techGridInner}>
            {features.map((f) => (
              <article
                key={f.title}
                className={`${styles.techFeature} ${f.featured ? styles.techFeatureFeatured : ""}`}
              >
                <span className={styles.techFeatureIcon}>{f.mark}</span>
                <b>{f.title}</b>
                <em dangerouslySetInnerHTML={{ __html: f.body }} />
                <span className={styles.techAccent} aria-hidden />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CERTIFICATIONS ============ */}
      {/* <section className={styles.certs}>
        <div className="container">
          <div className={styles.certsCard}>
            <div className={styles.certsCopy}>
              <span className={styles.eyebrow}>Certifications <em /></span>
              <h2>Trust Built on Quality</h2>
              <p>
                Our products are tested and certified by leading national and
                international bodies to ensure the highest standards of safety
                and performance.
              </p>
            </div>
            <div className={styles.certsList}>
              {certifications.map((c) => (
                <span key={c} className={styles.certBadge}>{c}</span>
              ))}
            </div>
          </div>
        </div>
      </section> */}

      {/* ============ CTA ============ */}
      <section className={styles.cta}>
        <div className={styles.ctaBg} aria-hidden />
        <div className={`container ${styles.ctaInner}`}>
          <div className={styles.ctaCopy}>
            <h2>Make the Pure Choice</h2>
            <p>Choose VRS, the trusted water purifier dealer in Bangalore that puts your family's health first, and give your home the purity it deserves.
</p>
            <Link href="/products" className={styles.ctaBtn}>
              Explore Products
              <span className={`${styles.arrowCircle} ${styles.arrowCircleDark}`}>→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

