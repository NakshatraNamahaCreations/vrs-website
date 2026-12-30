import Link from "next/link";
import { HiArrowRight } from "react-icons/hi2";
import styles from "./blog.module.css";
import { posts } from "./blog-data";
import BlogGrid from "./BlogGrid";

export const metadata = {
  title: "Blog | VRS Water Purifiers – Tips, Guides & Water Quality Insights",
  description:
    "Expert water purifier tips, maintenance guides, and water quality insights from VRS — Bangalore's trusted RO service team since 2008.",
  keywords: [
    "water purifier tips Bangalore",
    "RO filter maintenance guide",
    "RO vs UV vs UF water purifier",
    "water quality Bangalore",
    "water purifier blog",
  ],
  alternates: {
    canonical: "https://www.vrswaterpurifiersalesandservices.com/blog/",
  },
  openGraph: {
    title: "Blog | VRS Water Purifiers – Tips, Guides & Water Quality Insights",
    description:
      "Expert water purifier tips, maintenance guides, and water quality insights from VRS — Bangalore's trusted RO service team since 2008.",
    url: "https://www.vrswaterpurifiersalesandservices.com/blog/",
    type: "website",
  },
};


export default function BlogPage() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section
        className={styles.hero}
        style={{ backgroundImage: "url('/blogs/blog-banner.png')" }}
      >
        <div className={styles.heroDecor} aria-hidden />
        <div className={`container ${styles.heroInner}`}>
          <span className={styles.eyebrow}>
            Our Blog <em />
          </span>
          <h1>
            Water Wisdom From{" "}
            <span className={styles.hilite}>Bangalore's Experts</span>
          </h1>
          <p className={styles.heroLede}>
            Practical guides, maintenance tips and water quality insights —
            written by the VRS team with 17+ years of RO service experience.
          </p>
        </div>
      </section>

      {/* ============ POSTS GRID + PAGINATION ============ */}
      <BlogGrid posts={[...posts].reverse()} />

      {/* ============ CTA ============ */}
      <section className={styles.cta}>
        <div className={styles.ctaBg} aria-hidden />
        <div className={`container ${styles.ctaInner}`}>
          <div className={styles.ctaCopy}>
            <h2>
              Need Help With Your <span className={styles.hilite}>Purifier?</span>
            </h2>
            <p>
              Put the advice into action — book a free TDS test or get same-day
              RO repair anywhere in Bangalore.
            </p>
          </div>
          <div className={styles.ctaBtns}>
            <Link href="/contact" className={styles.ctaPrimary}>
              Book a Service <HiArrowRight />
            </Link>
            <a href="tel:+919008155065" className={styles.ctaSecondary}>
              Call +91 9008155065
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
