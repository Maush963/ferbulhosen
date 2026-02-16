"use client";

import { useEffect, useRef } from "react";
import styles from "./DualEngineMethod.module.css";

export default function DualEngineMethod() {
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

  const rules = [
    {
      number: "01",
      title: "Separación Estratégica de Señales",
      desc: "El cuerpo no puede priorizar dos adaptaciones máximas al mismo tiempo.",
      detail: "Aprendes cuándo separar estímulos y cuándo integrarlos.",
      icon: "🎯",
    },
    {
      number: "02",
      title: "Ventanas de Dominancia Neural",
      desc: "Hay momentos donde el sistema nervioso debe liderar. Y momentos donde el sistema metabólico toma prioridad.",
      detail: "Si los cruzas mal → interferencia. Si los sincronizas → sinergia.",
      icon: "🧠",
    },
    {
      number: "03",
      title: "Acumulación Sin Conflicto",
      desc: "En lugar de que fuerza y resistencia se estorben, una empieza a potenciar la otra.",
      detail: "+10% en tu 1RM. -8% en tu tiempo de carrera. En el mismo ciclo de 90 días.",
      icon: "🔗",
    },
  ];

  return (
    <section className={`section ${styles.section}`} id="metodo" ref={sectionRef}>
      <div className="container">
        <div className={`${styles.header} animate-in`}>
          <span className="section-label">El Método</span>
          <h2>
            <span className={styles.dna}>🧬</span> El{" "}
            <span className="gradient-text">Dual Engine Protocol</span>™
          </h2>
          <div className={styles.headerStatements}>
            <p>No es &quot;entrena más&quot;.</p>
            <p>No es &quot;divide la semana&quot;.</p>
            <p className={styles.headerHighlight}>
              Es un <strong>principio fisiológico aplicado</strong>.
            </p>
          </div>
        </div>

        <div className={styles.intro}>
          <p className="animate-in">
            El Dual Engine Protocol™ funciona porque sincroniza ambos motores bajo{" "}
            <strong className="accent-text">3 reglas</strong>:
          </p>
        </div>

        <div className={styles.rulesGrid}>
          {rules.map((rule, i) => (
            <div
              key={i}
              className={`${styles.ruleCard} animate-in`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div className={styles.ruleTop}>
                <span className={styles.ruleNumber}>{rule.number}</span>
                <span className={styles.ruleIcon}>{rule.icon}</span>
              </div>
              <h3 className={styles.ruleTitle}>{rule.title}</h3>
              <p className={styles.ruleDesc}>{rule.desc}</p>
              <div className={styles.ruleDivider} />
              <p className={styles.ruleDetail}>{rule.detail}</p>
            </div>
          ))}
        </div>

        <div className={`${styles.resultBox} animate-in`}>
          <p className={styles.resultText}>
            Eso es lo que permite:
          </p>
          <div className={styles.resultStats}>
            <div className={styles.stat}>
              <span className={styles.statValue}>+10%</span>
              <span className={styles.statLabel}>en tu 1RM</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statValue}>-8%</span>
              <span className={styles.statLabel}>en tu tiempo de carrera</span>
            </div>
          </div>
          <p className={styles.resultSub}>En el mismo ciclo de 90 días.</p>
        </div>
      </div>
    </section>
  );
}
