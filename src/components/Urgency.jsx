"use client";

import { useEffect, useRef } from "react";
import styles from "./Urgency.module.css";

export default function Urgency() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    const els = sectionRef.current?.querySelectorAll(".animate-in");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className={`section ${styles.section}`} ref={sectionRef}>
      <div className={styles.bgPulse} />
      <div className="container">
        <div className={`${styles.content} animate-in`}>
          <div className={styles.urgencyLines}>
            <p className={styles.urgencyLine}>
              Cada ciclo mal estructurado <strong>refuerza</strong> patrones de interferencia.
            </p>
            <p className={styles.urgencyLine}>
              Cada semana sin sincronización es <strong>adaptación perdida</strong>.
            </p>
          </div>

          <div className={styles.divider} />

          <p className={styles.conclusion}>
            No necesitas entrenar <span className={styles.strikethrough}>más</span>.
          </p>
          <p className={styles.conclusionHighlight}>
            Necesitas entrenar con estructura híbrida <span className="accent-text">real</span>.
          </p>
        </div>
      </div>
    </section>
  );
}
