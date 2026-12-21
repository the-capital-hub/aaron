
import React, { useEffect, useRef, useState } from "react";
import {
  ShieldCheck,
  Headset,
  Building2,
  Wrench,
  ArrowUpRight,
} from "lucide-react";

import "./AboutUs.css";
import Eyebrow from "../../components/Eyebrow/Eyebrow";

const trustFeatures = [
  {
    icon: ShieldCheck,
    title: "Safety & Quality",
    subtitle: "Safety and quality in every solution",
  },
  {
    icon: Building2,
    title: "Multiple Applications",
    subtitle: "Residential, commercial and public spaces",
  },
  {
    icon: Wrench,
    title: "Project Execution",
    subtitle: "Manufacturing, erection and commissioning",
  },
  {
    icon: Headset,
    title: "Customer Assistance",
    subtitle: "Customer guidance and project support",
  },
];

const AboutUs = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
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
      { threshold: 0.12 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`about-section ${visible ? "about-visible" : ""}`}
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
    >
      <div className="about-container">

        {/* MAIN ABOUT CONTENT */}

        <div className="about-intro">

          {/* IMAGE */}

          <div className="about-image-column reveal-left">
            <div className="about-image-frame">

              <img
                src="/images/elevators/standard-ss-elevator.png"
                alt="Modern elevator installation by MNC ELEVATOR"
                loading="lazy"
                decoding="async"
              />

              <div className="about-image-overlay" />

              <div className="about-image-index">
                <span>01</span>
                <strong>OUR EXPERTISE</strong>
              </div>

              <div className="about-image-caption">
                <div className="about-caption-icon">
                  <ShieldCheck size={30} />
                </div>

                <div>
                  <h3>Built Around Quality</h3>
                  <p>Focused on safety and precision</p>
                </div>
              </div>

            </div>
          </div>

          {/* CONTENT */}

          <div className="about-content">

            <div className="about-eyebrow reveal-item">
              <Eyebrow>ABOUT MNC ELEVATOR</Eyebrow>
            </div>

            <h2
              id="about-heading"
              className="about-heading reveal-item"
            >
              Elevating Spaces,
              <span>Connecting Lives.</span>
            </h2>

            <div className="about-heading-line reveal-item">
              <span />
            </div>

            <p className="about-description reveal-item">
              MNC ELEVATOR provides elevator solutions for
              residential, commercial, hospital, educational
              and public sector applications. Our work brings
              together manufacturing, project management,
              erection and commissioning, with a strong focus
              on safety, quality and dependable service.
            </p>

            {/* APPROACH */}

            <div className="about-story reveal-item">

              <div className="about-story-heading">

                <span className="about-story-number">01</span>

                <span className="about-story-divider" />

                <div className="about-story-title">
                  <span>WHAT DRIVES US</span>
                  <h3>Our Approach</h3>
                </div>

              </div>

              <p>
                We understand that every building has its own
                mobility requirements. Our approach focuses on
                identifying suitable elevator solutions and
                supporting projects through manufacturing,
                project management, erection and commissioning.
                We remain committed to quality, safety and
                customer requirements throughout the process.
              </p>

            </div>

            {/* PROMISE */}

            <div className="about-promise reveal-item">

              <ShieldCheck
                size={37}
                strokeWidth={1.8}
                className="about-promise-icon"
              />

              <span className="about-promise-divider" />

              <p>
                Safety in focus. Quality in execution.
                Service built around customer needs.
              </p>

              <ArrowUpRight
                size={27}
                className="about-promise-arrow"
              />

            </div>

          </div>
        </div>

        {/* FEATURES */}

        <div className="about-trust-panel">

          {trustFeatures.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                className="about-trust-item"
                key={feature.title}
              >

                <div className="about-trust-top">
                  <div className="about-trust-icon">
                    <Icon size={36} strokeWidth={1.7} />
                  </div>

                  <span className="about-trust-number">
                    0{index + 1}
                  </span>
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.subtitle}</p>

                <span className="about-trust-bottom-line" />

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default AboutUs;
