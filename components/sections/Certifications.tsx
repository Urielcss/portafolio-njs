"use client";

import { certifications } from "@/lib/data";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function Certifications() {
  return (
    <section id="certifications" className="portfolio-section">
      <div className="section-inner">

        {/* Heading */}
        <ScrollReveal>
          <div className="cert-heading">

            <h2 className="cert-title">Certificaciones</h2>
            <p className="cert-subtitle">
              Formación continua y especialización técnica en desarrollo moderno
            </p>
          </div>
        </ScrollReveal>

        {/* Grid */}
        <div className="cert-grid">
          {certifications.map((cert, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <div
                className="cert-card"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                {/* Top */}
                <div className="cert-card-top">
                  <div className="cert-logo-area">
                    <span className="cert-logo-text">{cert.issuer}</span>
                  </div>
                </div>

                {/* Body */}
                <div className="cert-card-body">
                  <span className="cert-category">{cert.credential}</span>
                  <h3 className="cert-name">{cert.name}</h3>

                  <div className="cert-meta">
                    <div className="cert-meta-row">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="7" height="7" rx="1" />
                        <rect x="14" y="3" width="7" height="7" rx="1" />
                        <rect x="3" y="14" width="7" height="7" rx="1" />
                        <rect x="14" y="14" width="7" height="7" rx="1" />
                      </svg>
                      {cert.issuer}
                    </div>

                    <div className="cert-meta-row">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="4" width="18" height="18" rx="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                      </svg>
                      {cert.year}
                    </div>

                    <div className="cert-id">
                      ID: {cert.credential}
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <a
                  href={cert.url ?? "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-validate"
                >
                  Validar credencial
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </a>

              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <style>{`
        /* Heading */
        .cert-heading {
          text-align: center;
          margin-bottom: 56px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }

        .cert-badge-label {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border: 1px solid var(--border);
          border-radius: 999px;
          padding: 6px 16px;
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.12em;
          color: var(--text-secondary);
        }

        .cert-title {
          font-family: var(--font-display);
          font-size: clamp(40px, 6vw, 80px);
          font-weight: 300;
          color: var(--text-primary);
          margin: 0;
          line-height: 1.05;
          letter-spacing: -0.01em;
        }

        .cert-subtitle {
          font-family: var(--font-body);
          font-size: 15px;
          font-weight: 300;
          color: var(--text-secondary);
          margin: 0;
          max-width: 520px;
        }

        /* Grid */
        .cert-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        /* Card */
        .cert-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 320px;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px;
          background: rgba(255,255,255,0.02);
          animation: float var(--float-dur, 4s) ease-in-out infinite;
          transition: border-color 0.35s ease, box-shadow 0.35s ease;
        }

        .cert-card:nth-child(1) { --float-dur: 4.0s; }
        .cert-card:nth-child(2) { --float-dur: 4.6s; animation-delay: 0.4s; }
        .cert-card:nth-child(3) { --float-dur: 3.8s; animation-delay: 0.8s; }
        .cert-card:nth-child(4) { --float-dur: 4.3s; animation-delay: 0.2s; }
        .cert-card:nth-child(5) { --float-dur: 4.8s; animation-delay: 0.6s; }
        .cert-card:nth-child(6) { --float-dur: 4.1s; animation-delay: 1.0s; }

        .cert-card:hover {
          border-color: rgba(120,200,255,0.35);
          box-shadow:
            0 0 20px rgba(120,200,255,0.06),
            0 16px 40px rgba(0,0,0,0.3);
          animation-play-state: paused;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }

        /* Top */
        .cert-card-top {
          padding: 28px 20px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .cert-logo-area {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
        }

        .cert-logo-text {
          font-family: var(--font-display);
          font-size: 26px;
          font-weight: 300;
          color: var(--text-primary);
          letter-spacing: -0.01em;
        }

        /* Body */
        .cert-card-body {
          padding: 18px 20px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          flex: 1;
          text-align: center;
        }

        .cert-category {
          display: inline-block;
          font-family: var(--font-mono);
          font-size: 9px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          background: rgba(255,255,255,0.06);
          color: var(--text-secondary);
          padding: 4px 10px;
          border-radius: 4px;
          width: fit-content;
          margin: 0 auto;
        }

        .cert-name {
          font-family: var(--font-body);
          font-size: clamp(14px, 1.3vw, 16px);
          font-weight: 400;
          color: var(--text-primary);
          line-height: 1.4;
          margin: 0;
        }

        .cert-meta {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 4px;
          align-items: center;
        }

        .cert-meta-row {
          font-family: var(--font-body);
          font-size: 13px;
          font-weight: 300;
          color: var(--text-secondary);
          display: flex;
          gap: 8px;
          align-items: center;
        }

        .cert-id {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--text-tertiary);
          padding-top: 6px;
          border-top: 1px solid rgba(255,255,255,0.05);
        }

        /* Validate */
        .cert-validate {
          margin: 0 16px 16px;
          padding: 14px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border: 1px solid rgba(255,255,255,0.08);
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 0.08em;
          color: var(--text-primary);
          text-decoration: none;
          transition: all 0.25s ease;
        }

        .cert-validate:hover {
          background: rgba(120,200,255,0.08);
          border-color: rgba(120,200,255,0.3);
          color: var(--accent);
        }

        /* Responsive */
        @media (max-width: 900px) {
          .cert-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 580px) {
          .cert-grid {
            grid-template-columns: 1fr;
            padding: 0 16px;
          }
        }
      `}</style>
    </section>
  );
}
