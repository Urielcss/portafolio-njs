"use client";
import { about, personal } from "@/lib/data";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function About() {
  return (
    <section id="about" className="portfolio-section">
      <div className="section-inner">
        <ScrollReveal>
          <div className="section-label">Sobre mí</div>
          <h2 className="section-title">
            Quien soy<br />
            <em style={{ color: "var(--text-secondary)" }}>y qué hago</em>
          </h2>
        </ScrollReveal>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(32px, 6vw, 72px)",
        }}>
          <ScrollReveal delay={80}>
            <p style={{ fontSize: "clamp(15px, 1.3vw, 17px)", color: "var(--text-secondary)", lineHeight: 1.85 }}>
              {about.bio}
            </p>
          </ScrollReveal>

          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            {[
              { label: "Ubicación",     value: personal.location },
              { label: "Disponibilidad", value: "Inmediata" },
              { label: "Email",         value: personal.email },
              { label: "Modalidad",     value: "Remoto / Híbrido" },
            ].map((item, i) => (
              <ScrollReveal key={item.label} delay={100 + i * 70}>
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "15px 0",
                  borderBottom: "1px solid var(--border)",
                  gap: "20px",
                }}>
                  <span style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "9px",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "var(--text-tertiary)",
                    flexShrink: 0,
                  }}>
                    {item.label}
                  </span>
                  <span style={{ fontSize: "14px", color: "var(--text-primary)", textAlign: "right" }}>
                    {item.value}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          #about .section-inner > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}