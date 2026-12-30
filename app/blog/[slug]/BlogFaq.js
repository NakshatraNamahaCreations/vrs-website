"use client";

import { useState } from "react";
import { HiPlus } from "react-icons/hi2";
import styles from "./blog-detail.module.css";

export default function BlogFaq({ faqs }) {
  const [open, setOpen] = useState(null);

  return (
    <div className={styles.faqAccordion}>
      {faqs.map((faq, i) => {
        const isOpen = open === i;
        const panelId = `blog-faq-panel-${i}`;
        const btnId = `blog-faq-btn-${i}`;
        return (
          <div
            key={i}
            className={`${styles.faqAccItem} ${isOpen ? styles.faqAccItemOpen : ""}`}
          >
            <button
              id={btnId}
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpen(isOpen ? null : i)}
              className={styles.faqAccBtn}
            >
              <span>{faq.q}</span>
              <span className={styles.faqAccIcon} aria-hidden>
                <HiPlus />
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className={`${styles.faqAccPanel} ${isOpen ? styles.faqAccPanelOpen : ""}`}
            >
              {faq.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
