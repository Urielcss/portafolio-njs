"use client";
import { education } from "@/lib/data";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function Education() {
  return (
    <section id="education" className="portfolio-section">
      <div className="section-inner">

        {/* Heading centrado */}
        <ScrollReveal>
          <div className="edu-heading">
            
            <h2 className="edu-title">Educación</h2>
          </div>
        </ScrollReveal>

        {/* Cards */}
        <div className="edu-list">
          {education.map((edu, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <div
                className="edu-card"
                style={{ animationDelay: `${i * 0.2}s` }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(120,200,255,0.4)";
                  el.style.boxShadow = "0 0 24px rgba(120,200,255,0.08), 0 0 1px rgba(120,200,255,0.3)";
                  el.style.animationPlayState = "paused";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(255,255,255,0.07)";
                  el.style.boxShadow = "none";
                  el.style.animationPlayState = "running";
                }}
              >
                <div className="edu-card-left">
                  <h3 className="edu-degree">{edu.degree}</h3>
                  <p className="edu-institution">{edu.institution}</p>
                  <p className="edu-note">{edu.note}</p>
                </div>
                <div className="edu-period">{edu.period}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <style>{`

        /* Heading */
        .edu-heading {
          text-align: center;
          margin-bottom: 56px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
        }

        .edu-label {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: var(--accent);
          opacity: 0.75;
        }

        .edu-label::before {
          content: '';
          display: block;
          width: 28px;
          height: 1px;
          background: var(--accent);
          opacity: 0.6;
        }

        .edu-title {
          font-family: var(--font-display);
          font-size: clamp(40px, 6vw, 72px);
          font-weight: 300;
          letter-spacing: -0.01em;
          line-height: 1.05;
          color: var(--text-primary);
          margin: 0;
        }

        /* List */
        .edu-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        /* Card con float + glow */
        .edu-card {
          display: grid;
          grid-template-columns: 1fr auto;
          align-items: center;
          gap: 28px;
          padding: 26px 30px;
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 12px;
          cursor: default;
          transition:
            border-color 0.35s ease,
            box-shadow 0.35s ease;
          animation: eduFloat var(--float-dur, 4s) ease-in-out infinite;
        }

        .edu-card:nth-child(1) { --float-dur: 4.2s; }
        .edu-card:nth-child(2) { --float-dur: 4.8s; animation-delay: 0.3s; }
        .edu-card:nth-child(3) { --float-dur: 4.0s; animation-delay: 0.6s; }
        .edu-card:nth-child(4) { --float-dur: 4.5s; animation-delay: 0.9s; }

        @keyframes eduFloat {
          0%,  100% { transform: translateY(0px);  }
          50%        { transform: translateY(-6px); }
        }

        /* Card content */
        .edu-degree {
          font-family: var(--font-display);
          font-size: clamp(16px, 1.8vw, 21px);
          font-weight: 400;
          color: var(--text-primary);
          margin: 0 0 5px 0;
        }

        .edu-institution {
          font-family: var(--font-body);
          font-size: 13px;
          font-weight: 300;
          color: var(--text-secondary);
          margin: 0 0 4px 0;
        }

        .edu-note {
          font-family: var(--font-mono);
          font-size: 10px;
          color: var(--accent);
          letter-spacing: 0.08em;
          opacity: 0.6;
          margin: 0;
        }

        .edu-period {
          font-family: var(--font-mono);
          font-size: 10px;
          color: var(--text-tertiary);
          letter-spacing: 0.1em;
          white-space: nowrap;
        }

        /* Móvil */
        @media (max-width: 520px) {
          .edu-card {
            grid-template-columns: 1fr;
            gap: 12px;
          }
        }
      `}</style>
    </section>
  );
}