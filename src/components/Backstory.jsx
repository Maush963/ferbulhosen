"use client";

import { useEffect, useRef } from "react";
import styles from "./Backstory.module.css";

export default function Backstory() {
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
      <div className="container">
        <div className={styles.layout}>
          <div className={`${styles.imageCol} animate-in`}>
            <div className={styles.imageContainer}>
              <img
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=750&fit=crop"
                alt="Coach entrenando"
                className={styles.image}
              />
              <div className={styles.imageGlow} />
            </div>
          </div>

          <div className={styles.contentCol}>
            <span className="section-label animate-in">Mi Historia</span>

            <h2 className="animate-in">
              Yo también estaba <span className="accent-text">ahí</span>.
            </h2>

            <div className={`${styles.storyBlock} animate-in`}>
              <p>Metía sesiones dobles.</p>
              <p>Seguía programas &quot;híbridos&quot; genéricos.</p>
              <p>Creía que solo necesitaba más disciplina.</p>
            </div>

            <div className={`${styles.resultBlock} animate-in`}>
              <p className={styles.resultLabel}>Y cada ciclo terminaba igual:</p>
              <div className={styles.resultList}>
                <span>Cansado.</span>
                <span>Sin PR real.</span>
                <span>Sin progreso claro.</span>
              </div>
            </div>

            <div className={`${styles.realization} animate-in`}>
              <p>Hasta que entendí algo clave:</p>
              <blockquote className={styles.quote}>
                No estaba entrenando dos capacidades.
                <br />
                <strong>Estaba haciendo que compitieran entre sí.</strong>
              </blockquote>
            </div>

            <div className={`${styles.discovery} animate-in`}>
              <div className={styles.discoveryBadge}>
                <span>🔬</span> Interference Gap
              </div>
              <p>
                El espacio invisible donde pierdes adaptación cuando combinas mal
                fuerza y resistencia.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
