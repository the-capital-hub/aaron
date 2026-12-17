
import React, { useEffect, useRef, useState } from "react";

import {
  ShieldCheck,
  Gauge,
  Gem,
  RefreshCw,
  MoveHorizontal,
} from "lucide-react";

import "./BeforeAfter.css";
import Eyebrow from "../../components/Eyebrow/Eyebrow";

const BeforeAfter = () => {
  const [position, setPosition] = useState(50);
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      prefersReducedMotion ||
      !("IntersectionObserver" in window)
    ) {
      section.classList.add("ba-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            section.classList.add("ba-visible");
            observer.unobserve(section);
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const benefits = [
    {
      icon: ShieldCheck,
      title: "Enhanced Safety",
      description:
        "Thoughtful upgrades for a safer elevator experience.",
    },
    {
      icon: Gauge,
      title: "Improved Performance",
      description:
        "Updated systems for smooth and reliable operation.",
    },
    {
      icon: Gem,
      title: "Premium Appearance",
      description:
        "Contemporary interiors with refined detailing.",
    },
    {
      icon: RefreshCw,
      title: "Modern Design",
      description:
        "Give existing elevator spaces a fresh identity.",
    },
  ];

  return (
    <section
      className="ba-section"
      id="before-after"
      ref={sectionRef}
      aria-labelledby="ba-title"
    >
      <div className="ba-container">

        <div className="ba-heading">
          <Eyebrow>ELEVATOR TRANSFORMATION</Eyebrow>

          <h2 className="ba-title" id="ba-title">
            Experience the Difference{" "}
            <span>with MNC ELEVATOR</span>
          </h2>

          <p className="ba-subtitle">
            Discover how elevator modernization can refresh
            existing spaces with contemporary interiors,
            improved functionality and updated features.
          </p>
        </div>

        <div
          className="ba-comparison"
          style={{ "--ba-position": `${position}%` }}
          role="group"
          aria-label="Before and after elevator comparison"
        >
          <img
            src="/assets/images/before-after/elevator-before.webp"
            alt="Elevator interior before modernization"
            className="ba-image ba-before"
            draggable="false"
            loading="lazy"
            decoding="async"
          />

          <div className="ba-after-layer">
            <img
              src="/assets/images/before-after/elevator-after.webp"
              alt="Elevator interior after modernization"
              className="ba-image ba-after"
              draggable="false"
              loading="lazy"
              decoding="async"
            />
          </div>

          <span className="ba-label ba-label-before">
            BEFORE
            <small>Existing Elevator Interior</small>
          </span>

          <span className="ba-label ba-label-after">
            AFTER
            <small>Modernized Elevator Interior</small>
          </span>

          <div className="ba-divider" aria-hidden="true">
            <div className="ba-handle">
              <MoveHorizontal size={24} />
            </div>
          </div>

          <input
            type="range"
            min="0"
            max="100"
            step="1"
            value={position}
            onChange={(event) =>
              setPosition(Number(event.target.value))
            }
            className="ba-range"
            aria-label="Compare before and after elevator images"
            aria-valuetext={`${position}% comparison`}
          />

          <div className="ba-instruction" aria-hidden="true">
            <MoveHorizontal size={15} />
            <span>Drag to compare</span>
          </div>
        </div>

        <div className="ba-benefits">
          {benefits.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                className="ba-benefit"
                key={item.title}
                style={{ "--ba-index": index }}
              >
                <div className="ba-benefit-icon">
                  <Icon size={25} strokeWidth={1.7} />
                </div>

                <div className="ba-benefit-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default BeforeAfter;
