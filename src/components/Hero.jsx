"use client";

import { useEffect, useRef } from "react";
import styles from "./Hero.module.css";

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = heroRef.current?.querySelectorAll(".animate-in");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.hero} ref={heroRef}>
      {/* Background effects */}
      <div className={styles.bgGrid} />
      <div className={styles.bgGlow} />
      <div className={styles.bgGlowSecondary} />

      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.content}>
          <div className={`${styles.badge} animate-in`}>
            <span className={styles.badgeDot} />
            DUAL ENGINE PROTOCOL™
          </div>

          <h1 className={`${styles.headline} animate-in`}>
            <span className="gradient-text">+10%</span> en tu 1RM y{" "}
            <span className="gradient-text">-8%</span> en tu tiempo de carrera en{" "}
            <span className={styles.highlight}>90 días</span>
          </h1>

          <p className={`${styles.subheadline} animate-in`}>
            El sistema que elimina el <strong>&quot;Interference Gap&quot;</strong> que
            está frenando tu progreso híbrido.
          </p>

          <div className={`${styles.bulletPoints} animate-in`}>
            <div className={styles.bullet}>
              <span className={styles.bulletIcon}>✕</span> Sin duplicar volumen.
            </div>
            <div className={styles.bullet}>
              <span className={styles.bulletIcon}>✕</span> Sin sacrificar recuperación.
            </div>
            <div className={styles.bullet}>
              <span className={styles.bulletIcon}>✕</span> Sin convertirte en promedio en todo.
            </div>
          </div>

          <div className={`${styles.actions} animate-in`}>
            <a href="#cta" className="btn-primary">
              Quiero Aplicar
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#metodo" className="btn-outline">
              Conoce el Método
            </a>
          </div>
        </div>

        <div className={`${styles.imageWrapper} animate-in`}>
          <div className={styles.imageFrame}>
            <img
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700&h=900&fit=crop"
              alt="Atleta híbrido entrenando"
              className={styles.heroImage}
            />
            <div className={styles.imageOverlay} />
          </div>
          {/* Floating stat cards */}
          <div className={`${styles.floatingCard} ${styles.floatingCardTop}`}>
            <span className={styles.floatingCardValue}>+10%</span>
            <span className={styles.floatingCardLabel}>1RM Increase</span>
          </div>
          <div className={`${styles.floatingCard} ${styles.floatingCardBottom}`}>
            <span className={styles.floatingCardValue}>-8%</span>
            <span className={styles.floatingCardLabel}>Race Time</span>
          </div>
        </div>
      </div>

      {/* Attention Grabber */}
      <div className={`container ${styles.attentionSection}`}>
        <div className={`${styles.attentionGrid} animate-in`}>
          <div className={styles.attentionCol}>
            <p className={styles.attentionLead}>
              Entrenas <strong>fuerza</strong>.<br />
              Entrenas <strong>resistencia</strong>.
            </p>
            <p className={styles.attentionSub}>
              Pero tu cuerpo no se adapta como debería.
            </p>
          </div>
          <div className={styles.attentionDivider} />
          <div className={styles.attentionCol}>
            <div className={styles.attentionProblem}>
              <p>Subes volumen… y tu 1RM <span className="accent-text">baja</span>.</p>
              <p>Priorizas fuerza… y tu pace se <span className="accent-text">arruina</span>.</p>
            </div>
          </div>
          <div className={styles.attentionDivider} />
          <div className={styles.attentionCol}>
            <p className={styles.attentionConclusion}>
              No es falta de disciplina.<br />
              No es genética.<br />
              No es que &quot;no seas híbrido&quot;.
            </p>
            <p className={styles.attentionFinal}>
              Es <strong className="accent-text">interferencia adaptativa</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className={styles.scrollHint}>
        <div className={styles.scrollLine} />
      </div>
    </section>
  );
}
