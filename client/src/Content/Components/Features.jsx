"use client";
import Link from "next/link";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";

const features = [
  {
    icon: "fa-solid fa-book-bookmark",
    title: "Verified Editions",
    desc: "100% genuine titles curated directly from reputed publishing houses and independent authors.",
    accentColor: "#C4620C",
    accentBg: "rgba(196,98,12,0.08)",
    number: "01",
  },
  {
    icon: "fa-solid fa-tablet-screen-button",
    title: "Instant E-Books",
    desc: "Read immediately in our online reader or download digital formats directly upon checkout.",
    accentColor: "#0D7A50",
    accentBg: "rgba(13,122,80,0.08)",
    number: "02",
  },
  {
    icon: "fa-solid fa-rotate-left",
    title: "7-Day Hassle-Free Returns",
    desc: "Read with complete confidence. Free, no-questions-asked returns within 7 days of delivery.",
    accentColor: "#4355C4",
    accentBg: "rgba(67,85,196,0.08)",
    number: "03",
  },
  {
    icon: "fa-solid fa-headset",
    title: "Reader Concierge",
    desc: "Dedicated support team for book inquiries, tracking assistance, and personalized recommendations.",
    accentColor: "#C0183B",
    accentBg: "rgba(192,24,59,0.08)",
    number: "04",
  },
  {
    icon: "fa-solid fa-users",
    title: "1 Lakh+ Happy Readers",
    desc: "A thriving community of book lovers discovering their next favorite read with BookPlaza.",
    accentColor: "#7C3AED",
    accentBg: "rgba(124,58,237,0.08)",
    number: "05",
  },
  {
    icon: "fa-solid fa-box-archive",
    title: "Pristine Packaging",
    desc: "Reinforced protective packaging ensures your physical books arrive in flawless mint condition.",
    accentColor: "#EA580C",
    accentBg: "rgba(234,88,12,0.08)",
    number: "06",
  },
];

function FeatureCard({ icon, title, desc, accentColor, accentBg, number }) {
  return (
    <div className="feat-card">
      <span className="feat-number">{number}</span>
      <div className="feat-icon-wrap" style={{ background: accentBg }}>
        <i className={icon} style={{ color: accentColor }} />
      </div>
      <h3 className="feat-title">{title}</h3>
      <p className="feat-desc">{desc}</p>
      <Link href="/shop" className="feat-link" style={{ color: accentColor }}>
        Explore Books <i className="fa-solid fa-arrow-right" />
      </Link>
      <div className="feat-accent-line" style={{ background: accentColor }} />
    </div>
  );
}

export default function Features() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,500;1,600&family=Outfit:wght@300;400;500;600;700&display=swap');

        .feat-section {
          background: #FAF8F5;
          padding: 80px 0 88px;
          position: relative;
          overflow: hidden;
          font-family: 'Outfit', sans-serif;
        }

        .feat-section::before {
          content: '';
          position: absolute;
          top: -160px; right: -160px;
          width: 520px; height: 520px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(200,146,42,0.08) 0%, transparent 70%);
          pointer-events: none;
        }

        .feat-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #C8922A;
          margin-bottom: 12px;
        }
        .feat-eyebrow::before {
          content: '';
          display: block;
          width: 24px;
          height: 1.5px;
          background: #C8922A;
          flex-shrink: 0;
        }

        .feat-heading {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(28px, 3.8vw, 46px);
          font-weight: 700;
          color: #1A1208;
          line-height: 1.12;
          letter-spacing: -0.02em;
          margin-bottom: 12px;
        }
        .feat-heading em {
          font-style: italic;
          color: #C8922A;
        }

        .feat-subhead {
          font-size: 14px;
          font-weight: 300;
          color: #7C6A52;
          max-width: 440px;
          line-height: 1.65;
          margin-bottom: 0;
        }

        .feat-card {
          position: relative;
          background: #FFFFFF;
          border: 1.5px solid #EBE4D8;
          border-radius: 18px;
          padding: 30px 24px 28px;
          height: 100%;
          overflow: hidden;
          transition: transform 0.35s cubic-bezier(.22,.68,0,1.2),
                      border-color 0.3s,
                      box-shadow 0.3s;
          box-shadow: 0 4px 16px rgba(26,18,8,0.04);
        }
        .feat-card:hover {
          transform: translateY(-6px);
          border-color: #D5C8B4;
          box-shadow: 0 16px 40px rgba(120,80,30,0.10);
        }
        .feat-card:hover .feat-accent-line {
          width: 100%;
        }
        .feat-card:hover .feat-icon-wrap {
          transform: scale(1.08) rotate(-4deg);
        }

        .feat-number {
          position: absolute;
          top: 22px;
          right: 22px;
          font-family: 'Outfit', sans-serif;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.12em;
          color: #D5CEC4;
        }

        .feat-icon-wrap {
          width: 52px;
          height: 52px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          margin-bottom: 18px;
          transition: transform 0.3s ease;
        }

        .feat-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 17px;
          font-weight: 700;
          color: #1A1208;
          margin-bottom: 8px;
          letter-spacing: -0.01em;
        }

        .feat-desc {
          font-size: 13px;
          font-weight: 300;
          color: #6E5E4E;
          line-height: 1.65;
          margin-bottom: 18px;
        }

        .feat-link {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: gap 0.2s, opacity 0.2s;
        }
        .feat-link:hover {
          gap: 10px;
          opacity: 0.85;
          text-decoration: none;
        }
        .feat-link i {
          font-size: 10px;
        }

        .feat-accent-line {
          position: absolute;
          bottom: 0;
          left: 0;
          height: 3px;
          width: 32px;
          border-radius: 0 3px 0 0;
          transition: width 0.35s ease;
        }

        /* Swiper pagination dots */
        .feat-swiper .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background: #D5CEC4;
          opacity: 1;
          transition: all 0.3s ease;
        }
        .feat-swiper .swiper-pagination-bullet-active {
          background: #C8922A;
          width: 24px;
          border-radius: 4px;
        }
      `}</style>

      <section className="feat-section">
        <div className="container">
          <div className="row align-items-end mb-5">
            <div className="col-lg-7">
              <span className="feat-eyebrow">The BookPlaza Standard</span>
              <h2 className="feat-heading">
                Crafted for <em>Book Lovers</em> &amp; Lifelong Learners
              </h2>
            </div>
            <div className="col-lg-5">
              <p className="feat-subhead">
                Every title is hand-selected and handled with care — guaranteeing authentic editions, swift delivery, and an inspiring reading experience.
              </p>
            </div>
          </div>

          <Swiper
            className="feat-swiper"
            modules={[Autoplay]}
            autoplay={{ delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true }}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              576: { slidesPerView: 2, spaceBetween: 20 },
              992: { slidesPerView: 3, spaceBetween: 24 },
            }}
          >
            {features.map((feat, idx) => (
              <SwiperSlide key={idx} style={{ height: "auto" }}>
                <FeatureCard {...feat} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </>
  );
}