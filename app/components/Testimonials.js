"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Testimonials.module.css";

const testimonials = [
  {
    name: "Charan S",
    role: "Homemaker, Chennai",
    quote:
      "water purifier with minerals good of health. I will refer this purifier to all. Good service with 1 year warranty including 2 time service free in 1 year.",
    avatar: "PR",
    rating: 5,
  },
  {
    name: "Ashwin RKay",
    role: "Dentist, Coimbatore",
    quote:
      "Perfect Suggestion Provided. Excellent Service and Person is highly professional. Happy with the RO Purchase at a reasonable price",
    avatar: "KS",
    rating: 5,
  },
  {
    name: "Suresh Babu",
    role: "Café Owner, Bangalore",
    quote:
      "I am very satisfied with the service provided by AO Smith water purifier technician Abhishek. He was professional, polite, and knowledgeable. Highly recommended!",
    avatar: "MI",
    rating: 5,
  },
  {
    name: "Shashank K Athreya",
    role: "IT Manager, Kochi",
    quote:
      "Excellent job! I had my water purifier fully serviced; the person was experienced and the service was very thorough. Highly recommended.",
    avatar: "RM",
    rating: 5,
  },
  {
    name: "Meena",
    role: "Doctor, Hyderabad",
    quote:
      "The service provided by VRS Water Filter is excellent. The technicians are polite, knowledgeable, and arrive on time. Overall, VRS offers reliable and customer-friendly service.",
    avatar: "SR",
    rating: 5,
  },
  {
    name: "Ganesh Pillai",
    role: "Restaurant Owner, Madurai",
    quote:
      "Switched from a competitor to VRS's Blue Star commercial plant. Water quality and pressure improved instantly. Wish I'd switched sooner.",
    avatar: "GP",
    rating: 4,
  },
];

export default function Testimonials() {
  const scrollRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateArrows = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 2);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateArrows();
    el.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    return () => {
      el.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, []);

  const scrollBy = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector("article");
    if (!card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap || getComputedStyle(el).gap) || 0;
    const step = card.getBoundingClientRect().width + gap;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <header className={styles.head}>
          <div>
            <span className="eyebrow">Loved by families &amp; businesses</span>
            <h2>
              What Our Customers Say 

              <span className="gradient-text"> About VRS</span>
            </h2>

            <p className={styles.headLede}>
              From families in <strong>Uttarahalli</strong> to restaurant owners running commercial RO plants, customers trust VRS for clean water, quick support and honest service.
            </p>
          </div>
          <div className={styles.navGroup}>
            <button
              onClick={() => scrollBy(-1)}
              className={styles.navBtn}
              aria-label="Previous testimonial"
              disabled={!canPrev}
            >
              ‹
            </button>
            <button
              onClick={() => scrollBy(1)}
              className={styles.navBtn}
              aria-label="Next testimonial"
              disabled={!canNext}
            >
              ›
            </button>
          </div>
        </header>

        <div className={styles.carousel} ref={scrollRef}>
          {testimonials.map((t, i) => (
            <article
              key={t.name}
              className={styles.card}
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <div className={styles.cardTop}>
                <span className={styles.quote} aria-hidden>&ldquo;</span>
                <span className={styles.stars} aria-label={`${t.rating} out of 5 stars`}>
                  {"★".repeat(t.rating)}
                  <em>{"★".repeat(5 - t.rating)}</em>
                </span>
              </div>
              <p className={styles.body}>{t.quote}</p>
              <div className={styles.person}>
                <span className={styles.avatar}>{t.avatar}</span>
                <div>
                  <b>{t.name}</b>
                  {/* <em>{t.role}</em> */}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
