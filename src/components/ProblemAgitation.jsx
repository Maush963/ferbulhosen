"use client";

import { useEffect, useRef } from "react";
import styles from "./ProblemAgitation.module.css";

export default function ProblemAgitation() {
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

  const problems = [
    { icon: "⚡", title: "Fatiga neural acumulada", desc: "Tu sistema nervioso no se recupera porque recibe demasiados estímulos contradictorios." },
    { icon: "🔀", title: "Señales fisiológicas en conflicto", desc: "Tu cuerpo no sabe si debe construir potencia o eficiencia aeróbica." },
    { icon: "📉", title: "Adaptaciones incompletas", desc: "Empiezas a mejorar pero nunca consolidas. Ciclo tras ciclo." },
    { icon: "🔒", title: "Estancamiento crónico", desc: "Trabajas más que nunca, pero los números no se mueven." },
  ];

  return (
    <section className={`section ${styles.section}`} ref={sectionRef}>
      <div className="container">
        <div className={`${styles.header} animate-in`}>
          <span className="section-label">El Problema</span>
          <h2>
            La mayoría de atletas híbridos cometen el{" "}
            <span className="accent-text">mismo error</span>
          </h2>
          <p className={styles.headerSub}>
            Mezclan estímulos sin estructura. Y eso provoca:
          </p>
        </div>

        <div className={styles.grid}>
          {problems.map((p, i) => (
            <div
              key={i}
              className={`${styles.card} glass-card animate-in`}
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              <span className={styles.cardIcon}>{p.icon}</span>
              <h4>{p.title}</h4>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>

        <div className={`${styles.bottom} animate-in`}>
          <div className={styles.bottomBox}>
            <p className={styles.bottomLead}>
              Estás trabajando duro.
            </p>
            <p className={styles.bottomMuted}>
              Pero tu cuerpo está recibiendo mensajes contradictorios.
            </p>
            <div className={styles.bottomResult}>
              <p>No eres <strong>débil</strong>.</p>
              <p>No eres <strong>lento</strong>.</p>
              <p className={styles.resultHighlight}>
                Pero tampoco dominas nada.
              </p>
            </div>
            <p className={styles.bottomCta}>
              Eso es el <strong className="accent-text">Interference Gap</strong>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
