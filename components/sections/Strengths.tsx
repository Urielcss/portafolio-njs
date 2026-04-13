"use client";
import { useEffect, useRef, useState } from "react";

import { strengths } from "@/lib/data";
import ScrollReveal from "@/components/ui/ScrollReveal";

type BarProps = {
  label: string;
  level: number;
  delay: number;
};

function Bar({ label, level, delay }: BarProps) {
  const [go, setGo] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setGo(true);
      },
      { threshold: 0.3 }
    );

    if (ref.current) obs.observe(ref.current);

    return () => obs.disconnect();
  }, []);

  // 👇 Tipado correcto del evento
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    e.currentTarget.style.setProperty("--x", `${x}px`);
    e.currentTarget.style.setProperty("--y", `${y}px`);
  };

  return (
    <div
      ref={ref}
      className="skill-card"
      onMouseMove={handleMouseMove}
    >
      <div className="skill-header">
        <span className="skill-name">{label}</span>
        <span className="skill-percent">{level}%</span>
      </div>

      <div className="skill-bar">
        <div
          className="skill-fill"
          style={{
            width: go ? `${level}%` : "0%",
            transition: `width 1.4s cubic-bezier(0.16,1,0.3,1) ${delay}ms`
          }}
        />
      </div>
    </div>
  );
}

export default function Strengths() {
  return (
    <section id="strengths" className="portfolio-section">
      <div className="section-inner">

        {/* HEADER */}
        <ScrollReveal>
          <div className="strengths-header">
           

            <h2 className="strengths-title">
              Mis fortalezas
            </h2>

            <p className="strengths-subtitle">
              Una combinación de habilidades técnicas y pensamiento estratégico
              para construir experiencias digitales modernas y escalables.
            </p>
          </div>
        </ScrollReveal>

        {/* GRID */}
        <div className="skills-grid">
          {strengths.map((s: { label: string; level: number }, i: number) => (
            <ScrollReveal key={s.label} delay={i * 80}>
              <Bar label={s.label} level={s.level} delay={i * 70} />
            </ScrollReveal>
          ))}
        </div>

      </div>

      <style>{`
        .strengths-header {
          text-align: center;
          max-width: 640px;
          margin: 0 auto 70px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .strengths-title {
          font-family: var(--font-display);
          font-size: clamp(42px, 6vw, 76px);
          font-weight: 300;
          color: var(--text-primary);
          margin: 0;
          letter-spacing: -0.02em;
        }

        .strengths-subtitle {
          font-family: var(--font-body);
          font-size: 15px;
          color: var(--text-secondary);
          line-height: 1.7;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 22px;
        }

        .skill-card {
          position: relative;
          padding: 20px;
          border-radius: 16px;
          background: rgba(255,255,255,0.04);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.08);
          overflow: hidden;
          transition: all 0.35s ease;
        }

        .skill-card::before {
          content: "";
          position: absolute;
          top: var(--y);
          left: var(--x);
          width: 200px;
          height: 200px;
          background: radial-gradient(circle, rgba(120,200,255,0.25), transparent 60%);
          transform: translate(-50%, -50%);
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
        }

        .skill-card:hover::before {
          opacity: 1;
        }

        .skill-card:hover {
          transform: translateY(-6px);
          border-color: rgba(120,200,255,0.35);
          box-shadow:
            0 10px 40px rgba(0,0,0,0.35),
            0 0 30px rgba(120,200,255,0.08);
        }

        .skill-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 12px;
        }

        .skill-name {
          font-size: 14px;
          color: var(--text-primary);
        }

        .skill-percent {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--accent);
          opacity: 0.7;
        }

        .skill-bar {
          height: 6px;
          background: rgba(255,255,255,0.08);
          border-radius: 999px;
          overflow: hidden;
        }

        .skill-fill {
          height: 100%;
          border-radius: 999px;
          background: linear-gradient(
            90deg,
            #4facfe,
            #00f2fe,
            #4facfe
          );
          background-size: 200% 100%;
          animation: gradientMove 3s linear infinite;
          box-shadow: 0 0 12px rgba(120,200,255,0.6);
        }

        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }

        @media (max-width: 700px) {
          .skills-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}