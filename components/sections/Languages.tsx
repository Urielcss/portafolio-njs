"use client";
import { languages } from "@/lib/data";
import { MouseEvent } from "react";

export default function Languages() {
  const C = 2 * Math.PI * 38;

  // Glow dinámico (desktop)
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    e.currentTarget.style.setProperty("--x", `${x}px`);
    e.currentTarget.style.setProperty("--y", `${y}px`);
  };

  return (
    <section id="languages" className="portfolio-section">
      <div className="lang-container">

        {/* HEADER */}
        <div className="lang-header">
          <span className="lang-label">Comunicación</span>
          <h2 className="lang-title">Idiomas</h2>
        </div>

        {/* GRID */}
        <div className="lang-grid">
          {languages.map((lang, i) => {
            const offset = C - (lang.percent / 100) * C;

            return (
              <div
                key={i}
                className="lang-card"
                onMouseMove={handleMouseMove}
              >
                {/* Glow */}
                <div className="lang-glow" />

                {/* Circle */}
                <div className="lang-circle">
                  <svg width="96" height="96">
                    <circle
                      cx="48"
                      cy="48"
                      r="38"
                      className="lang-bg"
                    />
                    <circle
                      cx="48"
                      cy="48"
                      r="38"
                      className="lang-progress"
                      strokeDasharray={C}
                      strokeDashoffset={offset}
                    />
                  </svg>

                  <div className="lang-percent">
                    {lang.percent}
                    <span>%</span>
                  </div>
                </div>

                {/* Text */}
                <div className="lang-info">
                  <div className="lang-name">{lang.name}</div>
                  <div className="lang-level">{lang.level}</div>
                </div>

              </div>
            );
          })}
        </div>
      </div>

      <style>{`

        /* CONTAINER */
        .lang-container {
          max-width: 1000px;
          margin: 0 auto;
          width: 100%;
        }

        /* HEADER */
        .lang-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .lang-label {
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 0.15em;
          color: var(--accent);
          opacity: 0.7;
        }

        .lang-title {
          font-family: var(--font-display);
          font-size: clamp(36px, 5vw, 60px);
          font-weight: 300;
          margin-top: 10px;
        }

        /* GRID */
        .lang-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
        }

        /* CARD */
        .lang-card {
          position: relative;
          padding: 36px 28px;
          border-radius: 18px;
          background: rgba(255,255,255,0.03);
          backdrop-filter: blur(14px);
          border: 1px solid rgba(255,255,255,0.08);

          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 22px;

          transition: all 0.35s ease;
          overflow: hidden;
        }

        /* Glow dinámico */
        .lang-card::before {
          content: "";
          position: absolute;
          top: var(--y, 50%);
          left: var(--x, 50%);
          width: 200px;
          height: 200px;
          background: radial-gradient(circle, rgba(120,200,255,0.25), transparent 60%);
          transform: translate(-50%, -50%);
          opacity: 0;
          transition: opacity 0.3s;
          pointer-events: none;
        }

        .lang-card:hover::before {
          opacity: 1;
        }

        .lang-card:hover {
          transform: translateY(-6px);
          border-color: rgba(120,200,255,0.35);
          box-shadow:
            0 10px 35px rgba(0,0,0,0.35),
            0 0 25px rgba(120,200,255,0.1);
        }

        /* CIRCLE */
        .lang-circle {
          position: relative;
          width: 96px;
          height: 96px;
        }

        svg {
          transform: rotate(-90deg);
        }

        .lang-bg {
          fill: none;
          stroke: rgba(255,255,255,0.05);
          stroke-width: 2;
        }

        .lang-progress {
          fill: none;
          stroke: var(--accent);
          stroke-width: 2;
          stroke-linecap: round;
          transition: stroke-dashoffset 1s ease;
        }

        /* PERCENT */
        .lang-percent {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-mono);
          font-size: 16px;
        }

        .lang-percent span {
          font-size: 10px;
          opacity: 0.6;
          margin-left: 2px;
        }

        /* TEXT */
        .lang-name {
          font-family: var(--font-display);
          font-size: 22px;
        }

        .lang-level {
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.1em;
          color: var(--accent);
          opacity: 0.7;
        }

        /* MOBILE */
        @media (max-width: 640px) {

          .lang-card {
            padding: 28px 20px;
            animation: fadeUp 0.6s ease forwards;
          }

          .lang-card:active {
            transform: scale(0.97);
            box-shadow: 0 0 20px var(--accent);
            border: 1px solid var(--accent);
          }
        }

        /* ANIMACIÓN */
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

      `}</style>
    </section>
  );
}