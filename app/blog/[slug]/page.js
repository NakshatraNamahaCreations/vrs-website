import { notFound } from "next/navigation";
import Link from "next/link";
import {
  HiOutlineClock,
  HiOutlineCalendarDays,
  HiArrowLeft,
  HiArrowRight,
  HiOutlineLightBulb,
} from "react-icons/hi2";
import { posts } from "../blog-data";
import BlogFaq from "./BlogFaq";
import styles from "./blog-detail.module.css";

const SITE_ORIGIN = "https://www.vrswaterpurifiersalesandservices.com";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};

  const canonical = `${SITE_ORIGIN}/blog/${post.slug}/`;
  return {
    title: `${post.title} | VRS Water Purifiers Blog`,
    description: post.metaDescription || post.excerpt,
    alternates: { canonical },
    openGraph: {
      title: `${post.title} | VRS Water Purifiers Blog`,
      description: post.metaDescription || post.excerpt,
      url: canonical,
      type: "article",
    },
  };
}

function BodyText({ text, className }) {
  if (!text) return null;
  return text.split("\n\n").map((para, i) => (
    <p key={i} className={className}>{para}</p>
  ));
}

function Section({ s }) {
  return (
    <div className={styles.section}>
      {s.heading && <h2 className={styles.sectionHeading}>{s.heading}</h2>}

      {s.body && <BodyText text={s.body} className={styles.sectionBody} />}

      {s.bullets && (
        <ul className={styles.bullets}>
          {s.bullets.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      )}

      {s.steps && (
        <>
          <ol className={styles.steps}>
            {s.steps.map((step, i) => (
              <li key={i} className={styles.step}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div>
                  <strong className={styles.stepTitle}>{step.title}</strong>
                  {step.body && <span className={styles.stepBody}>{step.body}</span>}
                </div>
              </li>
            ))}
          </ol>
          {s.note && <p className={styles.note}>{s.note}</p>}
        </>
      )}

      {s.table && (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                {s.table.headers.map((h, i) => <th key={i}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {s.table.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => <td key={j}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {s.bodyAfter && <BodyText text={s.bodyAfter} className={styles.sectionBody} />}

      {s.faqs && <BlogFaq faqs={s.faqs} />}
    </div>
  );
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const currentIndex = posts.indexOf(post);
  const prevPost = posts[currentIndex - 1] ?? null;
  const nextPost = posts[currentIndex + 1] ?? null;

  return (
    <>
      {/* ============ HERO ============ */}
      <section
        className={styles.hero}
        style={post.bannerImage ? { backgroundImage: `url(${post.bannerImage})` } : undefined}
      >
        <div
          className={styles.heroDecor}
          aria-hidden
          style={post.bannerImage ? {
            background: "linear-gradient(160deg, rgba(5,42,74,0.88) 0%, rgba(10,77,122,0.80) 55%, rgba(10,110,138,0.72) 100%)"
          } : undefined}
        />
        <div className={`container ${styles.heroInner}`}>
          <nav className={styles.breadcrumb} aria-label="breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden>›</span>
            <Link href="/blog">Blog</Link>
            <span aria-hidden>›</span>
            <span>{post.title}</span>
          </nav>

          <div className={styles.heroMeta}>
            <span className={`${styles.categoryBadge} ${styles[`badge--${post.accent}`]}`}>
              {post.category}
            </span>
            <span className={styles.metaItem}>
              <HiOutlineCalendarDays /> {post.date}
            </span>
            <span className={styles.metaItem}>
              <HiOutlineClock /> {post.readTime}
            </span>
          </div>

          <h1 className={styles.heroTitle}>{post.title}</h1>
          <p className={styles.heroExcerpt}>{post.excerpt}</p>
        </div>
      </section>

      {/* ============ ARTICLE BODY ============ */}
      <section className={styles.articleSection}>
        <div className={`container ${styles.articleInner}`}>
          <article className={styles.article}>

            {post.sections.map((s, i) => <Section key={i} s={s} />)}

            {post.tip && (
              <aside className={styles.tipBox}>
                <span className={styles.tipIcon}><HiOutlineLightBulb /></span>
                <div>
                  <strong className={styles.tipHeading}>{post.tip.heading}</strong>
                  <p className={styles.tipBody}>{post.tip.body}</p>
                </div>
              </aside>
            )}

            <div className={styles.backRow}>
              <Link href="/blog" className={styles.backLink}>
                <HiArrowLeft /> Back to Blog
              </Link>
            </div>
          </article>

          <aside className={styles.sidebar}>
            <div className={styles.sidebarCard}>
              <span className={styles.sidebarEyebrow}>Free Service</span>
              <h3 className={styles.sidebarTitle}>Get a Free TDS Water Test</h3>
              <p className={styles.sidebarBody}>
                Our technician visits your home, tests your water quality on-site and gives you a written report — no cost, no obligation.
              </p>
              <Link href="/contact" className={styles.sidebarCta}>
                Book Free Test <HiArrowRight />
              </Link>
            </div>

            <div className={styles.sidebarCard}>
              <span className={styles.sidebarEyebrow}>Need a Repair?</span>
              <h3 className={styles.sidebarTitle}>Same-Day RO Service in Bangalore</h3>
              <p className={styles.sidebarBody}>
                Call or WhatsApp for a same-day slot. All brands. 3-month service warranty on every job.
              </p>
              <a href="tel:+919008155065" className={`${styles.sidebarCta} ${styles.sidebarCtaAlt}`}>
                Call +91 9008155065
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* ============ PREV / NEXT ============ */}
      {(prevPost || nextPost) && (
        <section className={styles.navSection}>
          <div className={`container ${styles.navInner}`}>
            {prevPost ? (
              <Link href={`/blog/${prevPost.slug}`} className={styles.navCard}>
                <span className={styles.navLabel}><HiArrowLeft /> Previous</span>
                <span className={styles.navTitle}>{prevPost.title}</span>
              </Link>
            ) : <span />}

            {nextPost ? (
              <Link href={`/blog/${nextPost.slug}`} className={`${styles.navCard} ${styles.navCardNext}`}>
                <span className={styles.navLabel}>Next <HiArrowRight /></span>
                <span className={styles.navTitle}>{nextPost.title}</span>
              </Link>
            ) : <span />}
          </div>
        </section>
      )}
    </>
  );
}
