"use client";

import { useState } from "react";
import Link from "next/link";
import {
  HiOutlineClock,
  HiOutlineCalendarDays,
  HiArrowRight,
  HiChevronLeft,
  HiChevronRight,
} from "react-icons/hi2";
import styles from "./blog.module.css";

const PER_PAGE = 10;

export default function BlogGrid({ posts }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(posts.length / PER_PAGE);
  const start = (page - 1) * PER_PAGE;
  const visible = posts.slice(start, start + PER_PAGE);

  function goTo(n) {
    setPage(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <section className={styles.gridSection}>
      <div className="container">
        <div className={styles.postsGrid}>
          {visible.map((post) => (
            <article key={post.slug} className={styles.postCard}>
              <div className={`${styles.cardBanner} ${!post.cardImage ? styles[`banner--${post.accent}`] : ""}`}>
                {post.cardImage ? (
                  <img src={post.cardImage} alt={post.title} className={styles.bannerImg} />
                ) : (
                  <>
                    <div className={styles.bannerDecor} aria-hidden>
                      <span className={styles.drop} />
                      <span className={styles.drop} />
                      <span className={styles.drop} />
                      <span className={styles.ring} />
                      <span className={styles.ring} />
                    </div>
                    <div className={styles.bannerMeta}>
                      <span className={styles.readTime}>
                        <HiOutlineClock /> {post.readTime}
                      </span>
                    </div>
                  </>
                )}
              </div>

              <div className={styles.cardBody}>
                <div className={styles.cardMeta}>
                  <span className={styles.cardDate}>
                    <HiOutlineCalendarDays /> {post.date}
                  </span>
                </div>
                <h2 className={styles.cardTitle}>{post.title}</h2>
                <p className={styles.cardExcerpt}>{post.excerpt}</p>
                <div className={styles.cardFooter}>
                  <Link href={`/blog/${post.slug}`} className={styles.readLink}>
                    Read Article <HiArrowRight />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {totalPages > 1 && (
          <nav className={styles.pagination} aria-label="Blog pages">
            <button
              className={`${styles.pageBtn} ${styles.pageArrow}`}
              onClick={() => goTo(page - 1)}
              disabled={page === 1}
              aria-label="Previous page"
            >
              <HiChevronLeft />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                className={`${styles.pageBtn} ${page === n ? styles.pageBtnActive : ""}`}
                onClick={() => goTo(n)}
                aria-label={`Page ${n}`}
                aria-current={page === n ? "page" : undefined}
              >
                {n}
              </button>
            ))}

            <button
              className={`${styles.pageBtn} ${styles.pageArrow}`}
              onClick={() => goTo(page + 1)}
              disabled={page === totalPages}
              aria-label="Next page"
            >
              <HiChevronRight />
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}
