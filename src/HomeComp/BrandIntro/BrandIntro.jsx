
import React, { useEffect, useRef, useState } from "react";
import "./BrandIntro.css";

const values = [
  {
    number: "01",
    title: "Quality",
    subtitle: "Manufacturing",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M4 15L14 5H34L44 15L24 43L4 15Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M4 15H44M14 5L24 43L34 5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Project",
    subtitle: "Management",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M19 4H29L31 10L37 12L42 9L47 18L42 23V29L47 34L42 43L36 40L31 42L29 48H19L17 42L12 40L6 43L1 34L6 29V23L1 18L6 9L12 12L17 10L19 4Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle
          cx="24"
          cy="25"
          r="8"
          stroke="currentColor"
          strokeWidth="1.8"
        />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Safety",
    subtitle: " & Reliability",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M24 3L43 10V23C43 34 35 41 24 46C13 41 5 34 5 23V10L24 3Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M15 24L21 30L34 17"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const BrandIntro = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    // Fallback for browsers without IntersectionObserver
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`brand-intro ${visible ? "is-visible" : ""}`}
      aria-labelledby="brand-intro-heading"
    >
      <div className="brand-intro-container">

        {/* CONTENT */}

        <div className="brand-intro-content">

          <div className="brand-eyebrow reveal-item">
            <span className="brand-eyebrow-dot" />
            <span>THE MNC ELEVATOR EXPERIENCE</span>
          </div>

          <h2
            id="brand-intro-heading"
            className="brand-intro-title reveal-item"
          >
            More Than Elevators,
            <span>A Better Way to Rise.</span>
          </h2>

          <div className="brand-title-line reveal-item">
            <span />
          </div>

          <p className="brand-intro-description reveal-item">
            MNC ELEVATOR brings together manufacturing,
            project management, erection and commissioning
            to deliver elevator solutions for residential,
            commercial, hospital, educational and public
            sector applications. Our focus remains on
            safety, quality and dependable service.
          </p>

          {/* BRAND VALUES */}

          <div className="brand-values">
            {values.map((item, index) => (
              <div
                className="brand-value reveal-item"
                key={item.number}
                style={{ "--item-index": index }}
              >
                <span className="brand-value-number">
                  {item.number}
                </span>

                <div className="brand-value-icon">
                  {item.icon}
                </div>

                <h3>
                  {item.title}
                  <span>{item.subtitle}</span>
                </h3>
              </div>
            ))}
          </div>

          {/* CTA */}

          <a
            href="/about"
            className="brand-intro-button reveal-item"
          >
            <span>Discover Our Story</span>

            <span className="brand-button-arrow">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4 12H20M13 5L20 12L13 19"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </a>

        </div>

        {/* VISUAL */}

        <div className="brand-intro-visual reveal-visual">

          <div className="brand-visual-top-label">
            <span className="brand-label-dot" />
            <span>ENGINEERED TO ELEVATE</span>
          </div>

          <div className="brand-image-frame">

            <img
              src="/images/mega-elevator.png"
              alt="Modern elevator interior by MNC ELEVATOR"
              loading="lazy"
              decoding="async"
            />

            <div className="brand-image-shade" />

            <div className="brand-image-caption">
              <span className="brand-caption-line" />
            </div>

          </div>

          <div className="brand-image-outline" />

        </div>

      </div>
    </section>
  );
};

export default BrandIntro;
