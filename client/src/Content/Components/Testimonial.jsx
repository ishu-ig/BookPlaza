"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";
import { useDispatch, useSelector } from "react-redux";
import { getTestimonial } from "../Redux/ActionCreartors/TestimonialActionCreators";

const stats = [
  { value: "50,000+", label: "Books Delivered" },
  { value: "4.9 ★", label: "Reader Rating" },
  { value: "99.4%", label: "Satisfaction Rate" },
  { value: "24 / 7", label: "Literary Support" },
];

function avatarColor(name = "") {
  const colors = [
    { bg: "#FEF3E2", text: "#C4620C" },
    { bg: "#EAF6F1", text: "#0D7A50" },
    { bg: "#EEF0FF", text: "#4355C4" },
    { bg: "#FFF0F4", text: "#C0183B" },
    { bg: "#F3EEF9", text: "#7C3AED" },
    { bg: "#FFF8E1", text: "#B45309" },
  ];
  const idx = name.length ? name.charCodeAt(0) % colors.length : 0;
  return colors[idx];
}

function initials(name = "") {
  return (name || "Reader")
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export default function Testimonial() {
  const dispatch = useDispatch();
  const TestimonialStateData = useSelector(
    (state) => state.TestimonialStateData
  );

  useEffect(() => {
    dispatch(getTestimonial());
  }, [dispatch]);

  const active = TestimonialStateData?.filter((x) => x.active) ?? [];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,500;1,600&family=Outfit:wght@300;400;500;600;700&display=swap');

        .testi-section {
          padding: 72px 0 80px;
          background: #FAF8F5;
          font-family: 'Outfit', sans-serif;
          position: relative;
          overflow: hidden;
        }

        .testi-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #C8922A;
          margin-bottom: 10px;
        }
        .testi-eyebrow::before {
          content: '';
          display: block;
          width: 24px;
          height: 1.5px;
          background: #C8922A;
          flex-shrink: 0;
        }

        .testi-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(26px, 3.5vw, 40px);
          font-weight: 700;
          color: #1A1208;
          letter-spacing: -0.02em;
          margin-bottom: 8px;
        }
        .testi-title em {
          font-style: italic;
          color: #C8922A;
        }

        .testi-sub {
          font-size: 14px;
          font-weight: 300;
          color: #7C6A52;
          margin-bottom: 0;
        }

        /* Card */
        .testi-card {
          background: #FFFFFF;
          border: 1.5px solid #EBE4D8;
          border-radius: 18px;
          padding: 24px;
          display: flex;
          flex-direction: column;
          height: 100%;
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s;
          box-shadow: 0 4px 16px rgba(26,18,8,0.03);
          position: relative;
        }
        .testi-card:hover {
          transform: translateY(-5px);
          border-color: #D5C8B4;
          box-shadow: 0 16px 36px rgba(120,80,30,0.09);
        }

        .testi-quote-icon {
          font-size: 28px;
          color: rgba(200, 146, 42, 0.25);
          line-height: 1;
          margin-bottom: 12px;
          font-family: 'Playfair Display', Georgia, serif;
        }

        .testi-message {
          font-size: 13.5px;
          color: #5C4D3E;
          line-height: 1.7;
          font-style: italic;
          flex: 1;
          display: -webkit-box;
          -webkit-line-clamp: 4;
          -webkit-box-orient: vertical;
          overflow: hidden;
          margin-bottom: 16px;
        }

        .testi-avatar {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          object-fit: cover;
          flex-shrink: 0;
          border: 2px solid #EBE4D8;
        }

        .testi-avatar-fallback {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          font-weight: 700;
          flex-shrink: 0;
        }

        .testi-name {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 15px;
          font-weight: 700;
          color: #1A1208;
          margin-bottom: 2px;
        }

        .testi-stars {
          font-size: 11px;
          color: #C8922A;
          letter-spacing: 1px;
        }

        .testi-verified {
          font-size: 10px;
          color: #0D7A50;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 3px;
          margin-left: 6px;
        }

        /* Swiper dots */
        .testi-swiper .swiper-pagination-bullet {
          background: #D5CEC4;
          opacity: 1;
          width: 8px;
          height: 8px;
          transition: all 0.3s ease;
        }
        .testi-swiper .swiper-pagination-bullet-active {
          background: #C8922A;
          width: 24px;
          border-radius: 4px;
        }

        /* Stat cards */
        .stat-card {
          background: #FFFFFF;
          border: 1.5px solid #EBE4D8;
          border-radius: 16px;
          padding: 18px 12px;
          text-align: center;
          transition: all 0.25s ease;
          box-shadow: 0 2px 8px rgba(26,18,8,0.03);
        }
        .stat-card:hover {
          border-color: #C8922A;
          transform: translateY(-3px);
          box-shadow: 0 8px 24px rgba(200,146,42,0.12);
        }

        .stat-value {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 22px;
          font-weight: 700;
          color: #C8922A;
          letter-spacing: -0.01em;
          margin-bottom: 2px;
        }

        .stat-label {
          font-size: 11px;
          font-weight: 600;
          color: #7C6A52;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        /* CTA banner */
        .testi-cta {
          background: linear-gradient(145deg, #181009 0%, #24141A 100%);
          border-radius: 20px;
          padding: 36px 40px;
          color: #fff;
          margin-top: 48px;
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(200, 146, 42, 0.2);
          box-shadow: 0 16px 40px rgba(26,18,8,0.25);
        }
        .testi-cta::before {
          content: '';
          position: absolute;
          top: -80px;
          right: -80px;
          width: 280px;
          height: 280px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(200,146,42,0.18) 0%, transparent 70%);
          pointer-events: none;
        }

        .testi-cta h2 {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(20px, 2.5vw, 28px);
          font-weight: 700;
          color: #FDFAF5;
          margin-bottom: 6px;
          letter-spacing: -0.01em;
        }

        .testi-cta p {
          font-size: 14px;
          font-weight: 300;
          color: rgba(253,250,245,0.75);
          margin-bottom: 0;
          max-width: 500px;
        }

        .btn-cta-shop {
          font-size: 12.5px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 12px 28px;
          border-radius: 100px;
          background: linear-gradient(135deg, #C8922A 0%, #A87520 100%);
          border: none;
          color: #1A1208;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: transform 0.2s, box-shadow 0.2s, background 0.2s;
          white-space: nowrap;
          box-shadow: 0 4px 16px rgba(200,146,42,0.35);
        }
        .btn-cta-shop:hover {
          transform: translateY(-2px);
          background: linear-gradient(135deg, #E0A638 0%, #C8922A 100%);
          box-shadow: 0 8px 24px rgba(200,146,42,0.5);
          color: #1A1208;
          text-decoration: none;
        }

        @media (max-width: 575px) {
          .testi-section { padding: 48px 0 56px; }
          .testi-cta { padding: 24px 20px; }
        }
      `}</style>

      <section className="testi-section">
        <div className="container">

          {/* Heading */}
          <div className="text-center mb-5">
            <div className="testi-eyebrow" style={{ justifyContent: "center" }}>
              Social Proof &amp; Reviews
            </div>
            <h2 className="testi-title">
              What Our <em>Readers</em> Say
            </h2>
            <p className="testi-sub">Genuine reflections from passionate book enthusiasts</p>
          </div>

          {/* Swiper */}
          <Swiper
            loop
            grabCursor
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            modules={[Pagination, Autoplay]}
            breakpoints={{
              0:    { slidesPerView: 1, spaceBetween: 16 },
              640:  { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
            }}
            className="testi-swiper pb-4 mb-4"
          >
            {active.map((item) => {
              const av = avatarColor(item.name);
              return (
                <SwiperSlide key={item._id} style={{ height: "auto" }}>
                  <div className="testi-card">
                    <div className="testi-quote-icon">
                      <i className="fa-solid fa-quote-left" />
                    </div>
                    <p className="testi-message">{item.message}</p>
                    <div className="d-flex align-items-center gap-3 mt-auto pt-2 border-top" style={{ borderColor: "#F2EDE6" }}>
                      {item.pic ? (
                        <img
                          src={item.pic}
                          alt={item.name}
                          className="testi-avatar"
                        />
                      ) : (
                        <div
                          className="testi-avatar-fallback"
                          style={{ background: av.bg, color: av.text }}
                        >
                          {initials(item.name)}
                        </div>
                      )}
                      <div>
                        <div className="testi-name">
                          {item.name}
                          <span className="testi-verified">
                            <i className="fa-solid fa-circle-check" /> Verified
                          </span>
                        </div>
                        <div className="testi-stars">★★★★★</div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>

          {/* Stats */}
          <div className="row g-3 mt-2">
            {stats.map((s) => (
              <div className="col-6 col-md-3" key={s.label}>
                <div className="stat-card">
                  <div className="stat-value">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="testi-cta d-flex flex-column flex-md-row align-items-center justify-content-between gap-4">
            <div>
              <h2>Begin Your Next Chapter Today</h2>
              <p>Discover rare titles, bestselling fiction, academic textbooks, and instant e-books.</p>
            </div>
            <Link href="/shop" className="btn-cta-shop flex-shrink-0">
              <span>Start Exploring</span>
              <i className="fa-solid fa-arrow-right" />
            </Link>
          </div>

        </div>
      </section>
    </>
  );
}