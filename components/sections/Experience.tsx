"use client";
import { experience } from "@/lib/data";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { MouseEvent } from "react";

export default function Experience() {

  // 🔥 Glow dinámico (DESKTOP)
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    e.currentTarget.style.setProperty("--x", `${x}px`);
    e.currentTarget.style.setProperty("--y", `${y}px`);
  };

  return (
    <section id="experience" className="portfolio-section">
      <div className="section-inner">

        {/* Header */}
        <ScrollReveal>
          <div className="exp-header">
            <h2 className="exp-title">Mi experiencia profesional</h2>
            <p className="exp-subtitle">
              Proyectos y empresas donde he desarrollado mis habilidades
            </p>
          </div>
        </ScrollReveal>

        {/* Badge */}
        <ScrollReveal delay={100}>
          <div className="exp-badge">
            <span className="exp-badge-number">+5</span>
            <span className="exp-badge-text">años de experiencia</span>
          </div>
        </ScrollReveal>

        {/* Timeline */}
        <div className="exp-timeline">
          <div className="exp-line" />

          {experience.map((job, i) => (
            <ScrollReveal key={i} delay={i * 120}>
              <div
                className="exp-card"
                onMouseMove={handleMouseMove}
              >

                <div className={`exp-dot ${i === 0 ? "active" : ""}`} />

                <div className="exp-left">
                  <div className="exp-period">{job.period}</div>
                  <div className="exp-company">{job.company}</div>
                </div>

                <div className="exp-right">
                  <h3 className="exp-role">{job.role}</h3>
                  <p className="exp-description">{job.description}</p>
                </div>

              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <style>{`

        /* HEADER */
        .exp-header {
          text-align: center;
          margin-bottom: 56px;
        }

        .exp-title {
          font-family: var(--font-display);
          font-size: clamp(36px, 5vw, 64px);
          font-weight: 300;
          margin-bottom: 12px;
        }

        .exp-subtitle {
          font-size: 15px;
          color: var(--text-secondary);
        }

        /* BADGE */
        .exp-badge {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 12px;
          margin: 0 auto 64px;
          padding: 18px 36px;
          border-radius: 14px;
          background: rgba(255,255,255,0.04);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.08);
          width: fit-content;
        }

        .exp-badge-number {
          font-family: var(--font-display);
          font-size: 36px;
          color: var(--accent);
        }

        .exp-badge-text {
          font-size: 15px;
          color: var(--text-secondary);
        }

        /* TIMELINE */
        .exp-timeline {
          position: relative;
          padding-left: 28px;
        }

        .exp-line {
          position: absolute;
          left: 0;
          top: 8px;
          bottom: 8px;
          width: 1px;
          background: linear-gradient(to bottom, var(--accent), transparent);
          opacity: 0.25;
        }

        /* CARD */
        .exp-card {
          position: relative;
          display: grid;
          grid-template-columns: 200px 1fr;
          gap: 36px;
          padding: 28px;
          margin-bottom: 20px;
          border-radius: 16px;

          background: rgba(255,255,255,0.03);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.06);

          transition: all 0.35s ease;
          overflow: hidden;
        }

        /* 🔥 GLOW QUE SIGUE EL MOUSE */
        .exp-card::before {
          content: "";
          position: absolute;
          top: var(--y, 50%);
          left: var(--x, 50%);
          width: 220px;
          height: 220px;
          background: radial-gradient(circle, rgba(120,200,255,0.25), transparent 60%);
          transform: translate(-50%, -50%);
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
        }

        .exp-card:hover::before {
          opacity: 1;
        }

        .exp-card:hover {
          transform: translateY(-6px);
          border-color: rgba(120,200,255,0.35);
          box-shadow:
            0 12px 40px rgba(0,0,0,0.35),
            0 0 30px rgba(120,200,255,0.08);
        }

        /* DOT */
        .exp-dot {
          position: absolute;
          left: -32px;
          top: 40px;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          border: 1px solid var(--accent);
          background: var(--black);
        }

        .exp-dot.active {
          background: var(--accent);
          box-shadow: 0 0 12px var(--accent);
        }

        /* TEXT */
        .exp-period {
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.1em;
          color: var(--text-tertiary);
          margin-bottom: 10px;
        }

        .exp-company {
          font-family: var(--font-display);
          font-size: 17px;
          color: var(--text-secondary);
        }

        .exp-role {
          font-family: var(--font-display);
          font-size: clamp(19px, 2vw, 25px);
          font-weight: 300;
          color: var(--accent);
          margin-bottom: 12px;
        }

        .exp-description {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.8;
          white-space: pre-line;
        }

        /* MOBILE */
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 640px) {

          .exp-timeline {
            margin: 0 16px;
          }

          .exp-card {
            grid-template-columns: 1fr;
            gap: 12px;
            padding: 20px;
            animation: fadeUp 0.6s ease forwards;
          }

          .exp-card:active {
            transform: scale(0.98);
            box-shadow: 0 0 20px var(--accent);
            border: 1px solid var(--accent);
          }

          .exp-dot {
            left: -28px;
            top: 24px;
          }
        }

      `}</style>
    </section>
  );
}