"use client";
import Link from "next/link";
import React from "react";

export default function HeroSection({ title, subtitle }) {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,500;1,600&family=Outfit:wght@300;400;500;600;700&display=swap');

        .bp-hero-header {
          position: relative;
          background: linear-gradient(145deg, #160F09 0%, #201318 55%, #180D09 100%);
          padding: 64px 20px 56px;
          overflow: hidden;
          text-align: center;
          font-family: 'Outfit', sans-serif;
        }

        /* Ambient glowing highlights */
        .bp-hero-header::before {
          content: '';
          position: absolute;
          top: -40%;
          left: 50%;
          transform: translateX(-50%);
          width: 640px;
          height: 380px;
          background: radial-gradient(ellipse at center, rgba(200, 146, 42, 0.18) 0%, rgba(107, 39, 55, 0.08) 50%, transparent 75%);
          pointer-events: none;
        }

        /* Background grid texture */
        .bp-hero-header::after {
          content: '';
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(200, 146, 42, 0.08) 1px, transparent 1px);
          background-size: 28px 28px;
          pointer-events: none;
          opacity: 0.7;
        }

        .bp-hero-container {
          position: relative;
          z-index: 1;
          max-width: 800px;
          margin: 0 auto;
        }

        .bp-hero-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #C8922A;
          margin-bottom: 12px;
          background: rgba(200, 146, 42, 0.10);
          border: 1px solid rgba(200, 146, 42, 0.25);
          padding: 5px 16px;
          border-radius: 100px;
          backdrop-filter: blur(8px);
        }

        .bp-hero-eyebrow i {
          font-size: 9px;
          color: #C8922A;
        }

        .bp-hero-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(28px, 4.5vw, 48px);
          font-weight: 700;
          color: #FDFAF5;
          line-height: 1.15;
          letter-spacing: -0.02em;
          margin: 0 0 16px;
          text-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
        }

        .bp-hero-title em {
          font-style: italic;
          color: #C8922A;
          font-weight: 600;
        }

        .bp-hero-subtitle {
          font-size: 14px;
          font-weight: 300;
          color: rgba(253, 250, 245, 0.7);
          max-width: 520px;
          margin: 0 auto 20px;
          line-height: 1.6;
        }

        /* Glassmorphic breadcrumb */
        .bp-hero-breadcrumb {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 100px;
          padding: 6px 18px;
          backdrop-filter: blur(12px);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
        }

        .bp-crumb-link {
          color: rgba(253, 250, 245, 0.65);
          font-size: 12.5px;
          font-weight: 500;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: color 0.2s ease;
        }

        .bp-crumb-link:hover {
          color: #C8922A;
          text-decoration: none;
        }

        .bp-crumb-sep {
          color: rgba(200, 146, 42, 0.6);
          font-size: 10px;
        }

        .bp-crumb-current {
          color: #FDFAF5;
          font-size: 12.5px;
          font-weight: 600;
        }

        @media (max-width: 576px) {
          .bp-hero-header {
            padding: 44px 16px 36px;
          }
          .bp-hero-eyebrow {
            font-size: 10px;
            padding: 4px 12px;
          }
        }
      `}</style>

      <section className="bp-hero-header">
        <div className="bp-hero-container">
          <div className="bp-hero-eyebrow">
            <i className="fa-solid fa-feather-pointed" />
            <span>BookPlaza Collection</span>
          </div>

          <h1 className="bp-hero-title">
            {title}
          </h1>

          {subtitle && (
            <p className="bp-hero-subtitle">{subtitle}</p>
          )}

          <nav className="bp-hero-breadcrumb" aria-label="Breadcrumb">
            <Link href="/" className="bp-crumb-link">
              <i className="fa-solid fa-house" style={{ fontSize: "11px" }} />
              Home
            </Link>
            <span className="bp-crumb-sep">
              <i className="fa-solid fa-chevron-right" />
            </span>
            <span className="bp-crumb-current" aria-current="page">
              {title}
            </span>
          </nav>
        </div>
      </section>
    </>
  );
}
