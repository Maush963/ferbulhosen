"use client";

import { useEffect, useRef } from "react";
import styles from "./Offer.module.css";

export default function Offer() {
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

  const features = [
    "Plan híbrido personalizado",
    "Periodización Dual Engine™",
    "Monitoreo de carga e interferencia",
    "Ajustes semanales",
    "Acceso directo al coach",
    "Métricas de progreso cuantificables",
  ];

  return (
    <section className={`section ${styles.section}`} id="programa" ref={sectionRef}>
      <div className="container">
        <div className={`${styles.header} animate-in`}>
          <span className="section-label">El Programa</span>
          <h2>
            Dual Engine Coaching{" "}
            <span className="gradient-text">1:1</span>
          </h2>
          <p className={styles.headerSub}>90 días de transformación real</p>
        </div>

        <div className={styles.layout}>
          <div className={`${styles.offerCard} animate-in`}>
            <div className={styles.offerBadge}>PROGRAMA COMPLETO</div>
            <h3 className={styles.offerTitle}>Dual Engine Protocol™</h3>
            <p className={styles.offerDuration}>90 días · Coaching 1:1</p>

            <ul className={styles.featureList}>
              {features.map((f, i) => (
                <li key={i} className={styles.feature}>
                  <span className={styles.checkmark}>✔</span>
                  {f}
                </li>
              ))}
            </ul>

            <a href="#cta" className="btn-primary" style={{ width: "100%", marginTop: "1.5rem" }}>
              Aplicar al Programa
            </a>
          </div>

          <div className={`${styles.guaranteeCard} animate-in`} style={{ transitionDelay: "0.15s" }}>
            <div className={styles.guaranteeIcon}>🛡️</div>
            <h3>Garantía Total</h3>
            <p className={styles.guaranteeText}>
              Si en 90 días no mejoras al menos una de tus métricas clave (fuerza o
              carrera), <strong>seguimos trabajando contigo sin costo adicional</strong> hasta lograrlo.
            </p>
            <div className={styles.guaranteeTags}>
              <span className={styles.guaranteeTag}>Riesgo cero.</span>
              <span className={styles.guaranteeTag}>Interferencia cero.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
