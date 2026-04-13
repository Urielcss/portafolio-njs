"use client"; 
import { personal } from "@/lib/data";
import Image from "next/image";
import { useEffect, useRef } from "react";

type Btn = {
  label: string;
  href: string;
  accent: boolean;
};

export default function Hero() {
  const photoRef = useRef<HTMLDivElement>(null);

  const buttons: Btn[] = [
    { label: "Contáctame", href: `mailto:${personal.email}`, accent: false },
    { label: "LinkedIn", href: personal.linkedin, accent: false },
    { label: "CV", href: personal.cv, accent: true },
  ];

  useEffect(() => {
    const el = photoRef.current;
    if (!el) return;

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);

      el.style.transform = `perspective(600px) rotateY(${dx * 14}deg) rotateX(${-dy * 14}deg) scale(1.06)`;
    };

    const handleLeave = () => {
      el.style.transform =
        "perspective(600px) rotateY(0deg) rotateX(0deg) scale(1)";
    };

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);

    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <section
      id="hero"
      className="portfolio-section"
      style={{
        minHeight: "100svh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px 20px",
      }}
    >
      <div className="hero-grid">

        {/* TEXTO */}
        <div className="hero-text">
          <h1 className="hero-name">{personal.name}</h1>

          {/* 🔥 BADGE CON GLOW */}
          <div className="hero-badge">
            <span className="dot" />
            <span>{personal.title}</span>
          </div>

          <p className="hero-bio">{personal.subtitle}</p>

          <div className="hero-buttons">
            {buttons.map((btn) => (
              <a
                key={btn.label}
                href={btn.href}
                target={btn.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className={btn.accent ? "btn accent" : "btn"}
              >
                {btn.label}
              </a>
            ))}
          </div>
        </div>

        {/* FOTO */}
        <div className="hero-photo-wrap">
          <div className="hero-photo-inner">
            <div className="photo-glow" />
            <div className="photo-ring" />
            <div className="photo-border" />

            <div ref={photoRef} className="photo-container">
              <Image
                src={personal.photo}
                alt={personal.name}
                fill
                style={{
                  objectFit: "cover",
                  filter: "brightness(0.92) contrast(1.05)",
                }}
                priority
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          align-items: center;
          gap: 40px;
          max-width: 1100px;
          width: 100%;
        }

        .hero-text {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
        }

        .hero-name {
          font-family: var(--font-display);
          font-size: clamp(60px, 6vw, 110px);
          font-weight: 300;
          line-height: 0.95;
          margin: 0 0 16px 0;
        }

        /* 🔥 BADGE ESTILO GLOW */
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          border-radius: 999px;
          padding: 6px 18px;
          margin: 0 0 20px 0;
          border: 1px solid rgba(120,200,255,0.6);
          box-shadow: 0 0 6px rgba(120,200,255,0.6);
        }

        .hero-badge:hover {
          border-color: rgba(120,200,255,1);
          box-shadow:
            0 0 8px rgba(120,200,255,1),
            0 0 18px rgba(120,200,255,0.6);
        }

        .hero-bio {
          color: var(--text-secondary);
          margin: 0 0 28px 0;
          max-width: 500px;
        }

        .hero-buttons {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--accent);
        }

        .hero-photo-wrap {
          display: flex;
          justify-content: flex-end;
        }

        .hero-photo-inner {
          position: relative;
          width: 340px;
          aspect-ratio: 1 / 1;
        }

        .photo-glow {
          position: absolute;
          inset: -20px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(120,200,255,0.18), transparent 70%);
          animation: breathe 4s ease-in-out infinite;
        }

        .photo-ring {
          position: absolute;
          inset: -10px;
          border-radius: 50%;
          border: 1px dashed rgba(120,200,255,0.18);
          animation: spin 10s linear infinite;
        }

        .photo-border {
          position: absolute;
          inset: -3px;
          border-radius: 50%;
          border: 1px solid rgba(120,200,255,0.12);
        }

        .photo-container {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          overflow: hidden;
          border: 1px solid rgba(120,200,255,0.12);
          position: relative;
          transition: transform 0.15s ease-out;
        }

        /* 🔥 BOTONES TIPOGRAFÍA ORIGINAL */
        .btn {
          padding: 2px 22px;
          border-radius: 999px;
          border: 1px solid rgba(120,200,255,0.6);
          background: transparent;
          color: #fff;
          transition: all 0.25s ease;
          font-size: 14px;
          font-weight: 400;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
        }

        .btn:hover {
          border-color: rgba(120,200,255,1);
          box-shadow:
            0 0 6px rgba(120,200,255,0.8),
            0 0 14px rgba(120,200,255,0.5);
          transform: translateY(-1px);
        }

        .btn.accent {
          border-color: rgba(120,200,255,1);
          box-shadow:
            0 0 10px rgba(120,200,255,1),
            0 0 20px rgba(120,200,255,0.6);
        }

        @media (max-width: 767px) {
          .hero-grid {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .hero-photo-wrap {
            order: -1;
            justify-content: center;
          }

          .hero-photo-inner {
            width: 260px;
          }

          .hero-text {
            align-items: center;
          }

          .hero-name {
            text-align: center;
            font-size: clamp(44px, 7vw, 100px);
          }

          .hero-badge {
            align-self: center;
          }

          .hero-bio {
            text-align: center;
          }

          .hero-buttons {
            justify-content: center;
          }
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @keyframes breathe {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.12); }
        }
      `}</style>
    </section>
  );
}