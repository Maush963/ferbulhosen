"use client";

import { useEffect, useRef } from "react";
import styles from "./SimplePlan.module.css";

export default function SimplePlan() {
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

  const steps = [
    {
      number: "01",
      title: "Diagnóstico del Interference Gap",
      desc: "Identificamos exactamente dónde estás perdiendo adaptación.",
      icon: "🔍",
    },
    {
      number: "02",
      title: "Diseño Dual Engine Personalizado",
      desc: "Plan estructurado según:",
      details: [
        "Tu nivel actual",
        "Tus métricas base",
        "Tu calendario competitivo",
        "Tu capacidad de recuperación",
      ],
      icon: "📐",
    },
    {
      number: "03",
      title: "Sincronización y Ajustes",
      desc: "Ajustes semanales según:",
      details: [
        "Fatiga neural",
        "HRV",
        "Rendimiento real",
        "Adaptación progresiva",
      ],
      icon: "⚙️",
    },
  ];

  return (
    <section className={`section ${styles.section}`} id="proceso" ref={sectionRef}>
      <div className="container">
        <div className={`${styles.header} animate-in`}>
          <span className="section-label">El Proceso</span>
          <h2>
            Así funciona el <span className="gradient-text">proceso</span>
          </h2>
        </div>

        <div className={styles.timeline}>
          {steps.map((step, i) => (
            <div
              key={i}
              className={`${styles.step} animate-in`}
              style={{ transitionDelay: `${i * 0.2}s` }}
            >
              <div className={styles.stepLine}>
                <div className={styles.stepDot}>
                  <span>{step.icon}</span>
                </div>
                {i < steps.length - 1 && <div className={styles.stepConnector} />}
              </div>
              <div className={styles.stepContent}>
                <span className={styles.stepNumber}>Paso {step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
                {step.details && (
                  <ul className={styles.detailList}>
                    {step.details.map((d, j) => (
                      <li key={j}>
                        <span className={styles.detailBullet}>›</span> {d}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className={`${styles.bottomLine} animate-in`}>
          <div className={styles.bottomTag}>Sin improvisación.</div>
          <div className={styles.bottomTag}>Sin sobreentrenamiento.</div>
          <div className={styles.bottomTag}>Sin ciclos desperdiciados.</div>
        </div>
      </div>
    </section>
  );
}
