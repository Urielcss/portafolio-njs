"use client";
import { useEffect, useState } from "react";
import { personal } from "@/lib/data";

const sections = [
  {
    id: "hero",
    label: "Inicio",
    icon: (active: boolean) => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth={active ? 1.8 : 1.2}
        strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M20 21a8 8 0 10-16 0" />
      </svg>
    ),
  },
  {
    id: "experience",
    label: "Experiencia",
    icon: (active: boolean) => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth={active ? 1.8 : 1.2}
        strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
      </svg>
    ),
  },
  {
    id: "certifications",
    label: "Certificaciones",
    icon: (active: boolean) => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth={active ? 1.8 : 1.2}
        strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
  {
    id: "education",
    label: "Educación",
    icon: (active: boolean) => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth={active ? 1.8 : 1.2}
        strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="6" />
        <path d="M8.56 14.5L8 21l4-2 4 2-.56-6.5" />
      </svg>
    ),
  },
  {
    id: "strengths",
    label: "Fortalezas",
    icon: (active: boolean) => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth={active ? 1.8 : 1.2}
        strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    id: "languages",
    label: "Idiomas",
    icon: (active: boolean) => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth={active ? 1.8 : 1.2}
        strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 5h7M9 3v2c0 4.418-2.239 8-5 8" />
        <path d="M11 8c0 2.21-2.686 4-6 4" />
        <path d="M2 12h4M15 11l5 10M15 11l-5 10M17.5 16h-5" />
      </svg>
    ),
  },
];

export default function SideNav() {
  const [active, setActive] = useState("hero");
  const [tooltip, setTooltip] = useState<string | null>(null);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { threshold: 0.4 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      {/* ── Desktop: píldora vertical flotante ── */}
      <nav className="sidenav-desktop">
        <ul className="sidenav-list">
          {sections.map(({ id, label, icon }) => {
            const isActive = active === id;
            return (
              <li key={id} style={{ position: "relative" }}>
                <button
                  onClick={() => scrollTo(id)}
                  onMouseEnter={() => setTooltip(label)}
                  onMouseLeave={() => setTooltip(null)}
                  aria-label={label}
                  className={`sidenav-btn ${isActive ? "sidenav-btn--active" : ""}`}
                >
                  {icon(isActive)}
                </button>

                {tooltip === label && (
                  <div className="sidenav-tooltip">{label}</div>
                )}
              </li>
            );
          })}

          <li>
            <button
              onClick={() => scrollTo("hero")}
              className={`sidenav-initials ${active === "hero" ? "sidenav-initials--active" : ""}`}
            >
              {personal.initials}
            </button>
          </li>
        </ul>
      </nav>

      {/* ── Mobile: píldora horizontal flotante ── */}
      <nav className="sidenav-mobile">
        {sections.map(({ id, label, icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              aria-label={label}
              className={`sidenav-btn ${isActive ? "sidenav-btn--active" : ""}`}
            >
              {icon(isActive)}
            </button>
          );
        })}
        <button
          onClick={() => scrollTo("hero")}
          className={`sidenav-initials ${active === "hero" ? "sidenav-initials--active" : ""}`}
        >
          {personal.initials}
        </button>
      </nav>

      <style>{`

        /* ══════════════════════════════
           DESKTOP — píldora vertical
        ══════════════════════════════ */
        .sidenav-desktop {
          display: flex;
          position: fixed;
          left: 20px;
          top: 50%;
          transform: translateY(-50%);
          z-index: 100;
          background: rgba(255, 255, 255, 0.04);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: 999px;
          padding: 12px 0;
        }

        .sidenav-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
          padding: 0;
          margin: 0;
        }

        /* ══════════════════════════════
           MOBILE — píldora horizontal
        ══════════════════════════════ */
        .sidenav-mobile {
          display: none;
          position: fixed;
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 100;
          background: rgba(255, 255, 255, 0.04);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: 999px;
          padding: 8px 12px;
          flex-direction: row;
          align-items: center;
          gap: 2px;
          width: auto;
          max-width: calc(100vw - 40px);
        }

        /* ══════════════════════════════
           Botones compartidos
        ══════════════════════════════ */
        .sidenav-btn {
          width: 40px;
          height: 40px;
          transform: rotate(90deg);
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          border: none;
          cursor: pointer;
          background: transparent;
          color: rgba(232, 232, 240, 0.35);
          transition: color 0.25s, background 0.25s;
          flex-shrink: 0;
        }

        .sidenav-btn:hover {
          color: rgba(232, 232, 240, 0.9);
          background: rgba(255, 255, 255, 0.05);
        }

        .sidenav-btn--active {
          color: var(--accent) !important;
          background: rgba(120, 200, 255, 0.08) !important;
        }

        /* Initials */
        .sidenav-initials {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          border: none;
          cursor: pointer;
          background: transparent;
          font-family: var(--font-mono);
          font-size: 9px;
          letter-spacing: 0.08em;
          color: rgba(232, 232, 240, 0.35);
          transition: color 0.25s;
          flex-shrink: 0;
        }

        .sidenav-initials--active {
          color: var(--accent);
        }

        .sidenav-initials:hover {
          color: rgba(232, 232, 240, 0.9);
        }

        /* Tooltip */
        .sidenav-tooltip {
          position: absolute;
          left: calc(100% + 12px);
          top: 50%;
          transform: translateY(-50%);
          background: rgba(10, 10, 16, 0.75);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 8px;
          padding: 6px 12px;
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.1em;
          color: var(--text-primary);
          white-space: nowrap;
          pointer-events: none;
          z-index: 200;
        }

        /* ══════════════════════════════
           Responsive
        ══════════════════════════════ */
        @media (max-width: 768px) {
          .sidenav-desktop { display: none; }
          .sidenav-mobile  { display: flex; }
        }
      `}</style>
    </>
  );
}