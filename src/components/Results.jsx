"use client";

import { useEffect, useRef } from "react";
import styles from "./Results.module.css";

export default function Results() {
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

  const results = [
    {
      icon: "🏋️",
      text: "PR reales sin subir volumen total",
    },
    {
      icon: "🏃",
      text: "Mejores tiempos sin perder masa muscular",
    },
    {
      icon: "🔄",
      text: "Recuperación más eficiente",
    },
    {
      icon: "🛡️",
      text: "Menos lesiones por fatiga acumulada",
    },
  ];

  return (
    <section className={`section ${styles.section}`} id="resultados" ref={sectionRef}>
      <div className="container">
        <div className={`${styles.header} animate-in`}>
          <span className="section-label">Resultados</span>
          <h2>
            Atletas que aplican el{" "}
            <span className="gradient-text">Dual Engine Protocol™</span> logran:
          </h2>
        </div>

        <div className={styles.grid}>
          {results.map((r, i) => (
            <div
              key={i}
              className={`${styles.card} animate-in`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className={styles.cardIconWrapper}>
                <span className={styles.cardIcon}>{r.icon}</span>
              </div>
              <p className={styles.cardText}>{r.text}</p>
              <div className={styles.cardGlow} />
            </div>
          ))}
        </div>

        <div className={`${styles.imageRow} animate-in`}>
          <div className={styles.imageCard}>
            <img
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=400&fit=crop"
              alt="Resultado de entrenamiento"
            />
            <div className={styles.imageOverlay} />
          </div>
          <div className={styles.imageCard}>
            <img
              src="https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600&h=400&fit=crop"
              alt="Atleta corriendo"
            />
            <div className={styles.imageOverlay} />
          </div>
        </div>

        <div className={`${styles.bottomLine} animate-in`}>
          <p>
            Porque ahora el cuerpo recibe una señal <strong className="accent-text">clara</strong>.
          </p>
          <p className={styles.bottomMuted}>No caos.</p>
        </div>
      </div>
    </section>
  );
}
