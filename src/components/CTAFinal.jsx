"use client";

import { useEffect, useRef } from "react";
import styles from "./CTAFinal.module.css";

export default function CTAFinal() {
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
    <section className={`section ${styles.section}`} id="cta" ref={sectionRef}>
      <div className={styles.bgEffect} />
      <div className={styles.bgLines} />

      <div className={`container ${styles.container}`}>
        <div className={`${styles.content} animate-in`}>
          <span className="section-label" style={{ justifyContent: "center" }}>
            Da el Paso
          </span>
          <h2 className={styles.headline}>
            Cierra el <span className="gradient-text">Interference Gap</span>.
          </h2>
          <p className={styles.subtext}>
            Aplica al programa Dual Engine Protocol™ hoy
            y sincroniza ambos motores de una vez.
          </p>

          <a href="https://wa.me/TUNUMERO" target="_blank" rel="noopener noreferrer" className={`btn-primary ${styles.ctaBtn}`}>
            Aplicar al Programa
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>

          <p className={styles.micro}>
            Lugares limitados · Respuesta en menos de 24h
          </p>
        </div>
      </div>
    </section>
  );
}
