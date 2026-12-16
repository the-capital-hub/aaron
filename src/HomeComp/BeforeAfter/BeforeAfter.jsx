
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
      description: "Thoughtful upgrades for a safer elevator experience.",
    },
    {
      icon: Gauge,
      title: "Improved Performance",
      description: "Updated systems for smooth and reliable operation.",
    },
    {
      icon: Gem,
      title: "Premium Appearance",
      description: "Contemporary interiors with refined detailing.",
    },
    {
      icon: RefreshCw,
      title: "Modern Design",
      description: "Give existing elevator spaces a fresh identity.",
    },
  ];

  return (
    <section
      className="ba-section"
      id="before-after"
      ref={sectionRef}
    >
      <div className="ba-container">

        {/* Heading */}

        <div className="ba-heading">

          <Eyebrow>
            ELEVATOR TRANSFORMATION
          </Eyebrow>

          <h2 className="ba-title">
            Experience the Difference{" "}
            <span>with MNC ELEVATOR</span>
          </h2>

          <p className="ba-subtitle">
            Discover how elevator modernization can refresh
            existing spaces with contemporary interiors,
            improved functionality and updated features.
          </p>

        </div>

        {/* Interactive Comparison */}

        <div className="ba-comparison">

          {/* Before Image */}

          <img
            src="/assets/images/before-after/elevator-before.webp"
            alt="Elevator interior before modernization"
            className="ba-image ba-before"
            draggable="false"
          />

          {/* After Image */}

          <div
            className="ba-after-layer"
            style={{
              clipPath: `inset(0 0 0 ${position}%)`,
            }}
          >
            <img
              src="/assets/images/before-after/elevator-after.webp"
              alt="Elevator interior after modernization"
              className="ba-image ba-after"
              draggable="false"
            />
          </div>

          {/* Labels */}

          <span className="ba-label ba-label-before">
            BEFORE
            <small>Existing Elevator Interior</small>
          </span>

          <span className="ba-label ba-label-after">
            AFTER
            <small>Modernized Elevator Interior</small>
          </span>

          {/* Divider */}

          <div
            className="ba-divider"
            style={{
              left: `${position}%`,
            }}
          >
            <div className="ba-handle">
              <MoveHorizontal size={25} />
            </div>
          </div>

          {/* Range Input */}

          <input
            type="range"
            min="0"
            max="100"
            value={position}
            onChange={(event) =>
              setPosition(Number(event.target.value))
            }
            className="ba-range"
            aria-label="Compare before and after elevator images"
            style={{
              "--ba-position": `${position}%`,
            }}
          />

          <div className="ba-instruction">
            <MoveHorizontal size={15} />
            Drag to compare
          </div>

        </div>

        {/* Benefits */}

        <div className="ba-benefits">

          {benefits.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                className="ba-benefit"
                key={item.title}
                style={{
                  "--ba-index": index,
                }}
              >

                <div className="ba-benefit-icon">
                  <Icon
                    size={25}
                    strokeWidth={1.7}
                  />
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
