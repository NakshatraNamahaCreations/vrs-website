"use client";

import { useState } from "react";
import { HiPlus } from "react-icons/hi2";
import styles from "./Faq.module.css";

const defaultFaqs = [
  {
    q: "Which areas do you cover for water purifier sales and service in Bangalore?",
    a: "Our workshop is on Uttarahalli Main Road, Poorna Prajna Layout. We make same-day doorstep visits within Bangalore city limits.",
  },
  {
    q: "Do you service all water purifier brands?",
    a: "Yes. We repair and service every brand, including Aquaguard, Kent, AO Smith, Livpure, Pureit, Blue Star, Havells and Eureka Forbes, using genuine parts.",
  },
  {
    q: "How much does an RO AMC cost in Bangalore?",
    a: "Our AMC plans cost ₹1,499 (Basic), ₹2,999 (Standard) and ₹4,499 (Premium) per year.",
  },
  {
    q: "Is water purifier installation free?",
    a: "Yes. Installation is free on every new purifier bought from VRS.",
  },
  {
    q: "Do you install commercial RO plants?",
    a: "Yes. We design and install commercial RO plants in Bangalore from 25 to 500 LPH, with annual service contracts.",
  },
  {
    q: "Do you offer water tank cleaning?",
    a: "Yes. We do food-grade cleaning of tanks, pipes and purifier chambers, and it is included in our AMC plans.",
  },
];

const defaultLede = (
  <>
    Quick answers on <strong>water purifier sales and service in Bangalore</strong> —
    coverage, brands, AMC pricing and installation.
  </>
);

export default function Faq({ items = defaultFaqs, lede = defaultLede }) {
  const [open, setOpen] = useState(0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section className={`section ${styles.section}`}>
      <div className={styles.decor} aria-hidden />
      <div className="container">
        <div className={styles.wrap}>
          <div className={styles.head}>
            <span className="eyebrow">FAQ</span>
            <h2>
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
            <p className={styles.headLede}>{lede}</p>
            <div className={styles.contactCard}>
              <b>Still have a question?</b>
              <span>
                Call{" "}
                <a href="tel:+919008155065">+91 9008155065</a>
                {" "}or{" "}
                <a href="/contact">book a free visit</a>.
              </span>
            </div>
          </div>

          <div className={styles.list}>
            {items.map((f, i) => {
              const isOpen = open === i;
              const panelId = `faq-panel-${i}`;
              const btnId = `faq-btn-${i}`;
              return (
                <div
                  key={f.q}
                  className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}
                >
                  <button
                    id={btnId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className={styles.q}
                  >
                    <span>{f.q}</span>
                    <span className={styles.icon} aria-hidden>
                      <HiPlus />
                    </span>
                  </button>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className={`${styles.a} ${isOpen ? styles.aOpen : ""}`}
                  >
                    {f.a}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </section>
  );
}
