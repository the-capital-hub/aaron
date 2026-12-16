
import React, { useEffect, useRef, useState } from "react";
import {
  Settings,
  ShieldCheck,
  Gem,
  Headset,
  ArrowUpRight,
  Award,
  Zap,
  Layers,
} from "lucide-react";

import "./WhyChooseUs.css";
import Eyebrow from "../../components/Eyebrow/Eyebrow";

const features = [
  {
    number: "01",
    icon: Settings,
    title: "Premium Engineering",
    description:
      "Thoughtfully engineered elevator solutions with a focus on precision, comfort and performance.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Safety Focused",
    description:
      "Safety remains at the heart of every elevator solution, from design to everyday use.",
  },
  {
    number: "03",
    icon: Gem,
    title: "Elegant Custom Designs",
    description:
      "Explore refined finishes and modern designs that complement your space and requirements.",
  },
  {
    number: "04",
    icon: Headset,
    title: "Dedicated Support",
    description:
      "Get assistance and service support for your elevator through a dedicated support team.",
  },
];

const trustHighlights = [
  {
    icon: Award,
    title: "Quality Focused Solutions",
    subtitle: "Attention to Every Detail",
  },
  {
    icon: Zap,
    title: "Modern Elevator Technology",
    subtitle: "Designed for Performance",
  },
  {
    icon: Layers,
    title: "Flexible Design Options",
    subtitle: "Solutions for Different Spaces",
  },
  {
    icon: Headset,
    title: "Customer Support",
    subtitle: "Assistance for Your Requirements",
  },
];

const WhyChooseUs = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  // Section reveal animation
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const heading = ["Why Choose", "MAC ELEVATOR?"];

  return (
    <section
      className={`why-section ${visible ? "why-visible" : ""}`}
      ref={sectionRef}
      id="why-choose-us"
    >
      {/* Background Decorations */}
      <div
        className="why-decoration why-decoration-one"
        aria-hidden="true"
      />
      <div
        className="why-decoration why-decoration-two"
        aria-hidden="true"
      />

      <div className="why-container">

        {/* Main Section */}
        <div className="why-main">

          {/* Left Content */}
          <div className="why-content">
            <Eyebrow>
              WHY CHOOSE MAC ELEVATOR
            </Eyebrow>

            <h2 className="why-heading">
              {heading.map((line, lineIndex) => (
                <span
                  className={`why-heading-line ${
                    lineIndex === 1 ? "why-heading-gold" : ""
                  }`}
                  key={line}
                >
                  {line.split(" ").map((word, index) => (
                    <span
                      className="why-word"
                      key={word}
                      style={{
                        "--word-delay": `${
                          150 + lineIndex * 450 + index * 130
                        }ms`,
                      }}
                    >
                      {word}&nbsp;
                    </span>
                  ))}
                </span>
              ))}
            </h2>

            <div className="why-heading-divider">
              <span />
              <i />
              <span />
            </div>

            <p className="why-description">
              A thoughtful blend of engineering, elegant design
              and customer focused support to make every journey
              more comfortable.
            </p>

            {/* Feature Cards */}
            <div className="why-features">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <article
                    className="why-feature-card"
                    key={feature.number}
                    style={{
                      "--feature-delay": `${550 + index * 150}ms`,
                    }}
                  >
                    <div className="why-feature-icon">
                      <Icon
                        size={31}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="why-feature-separator" />

                    <div className="why-feature-details">
                      <span className="why-feature-number">
                        {feature.number}
                      </span>

                      <h3>{feature.title}</h3>

                      <p>{feature.description}</p>
                    </div>

                    <span className="why-feature-arrow">
                      <ArrowUpRight
                        size={17}
                        aria-hidden="true"
                      />
                    </span>
                  </article>
                );
              })}
            </div>

            {/* CTA */}
            <a href="#services" className="why-button">
              <span>Explore Our Services</span>

              <span className="why-button-icon">
                <ArrowUpRight
                  size={21}
                  aria-hidden="true"
                />
              </span>
            </a>
          </div>

          {/* Right Image */}
          <div className="why-visual">
            <div className="why-image-outer">
              <div className="why-image-border" />

              <div className="why-image-inner">
                <img
                  src="/images/elevators/golden-home-elevator.png"
                  alt="Modern home elevator interior"
                  loading="lazy"
                />

                <div className="why-image-shade" />

                <div className="why-image-caption">
                  <span className="why-caption-line" />

                  <div>
                    <small>THE ART OF ELEVATION</small>
                    <h3>Elevate Your Lifestyle</h3>
                  </div>
                </div>
              </div>

              <div
                className="why-image-label"
                aria-label="MAC ELEVATOR"
              >
                <span>ME</span>
              </div>
            </div>

            <div
              className="why-image-decoration"
              aria-hidden="true"
            >
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>

        {/* Trust Highlights */}
        <div className="why-trust">
          {trustHighlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                className="why-trust-item"
                key={item.title}
                style={{
                  "--trust-delay": `${1050 + index * 140}ms`,
                }}
              >
                <div className="why-trust-icon">
                  <Icon
                    size={25}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </div>

                <div className="why-trust-content">
                  <h4>{item.title}</h4>
                  <p>{item.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
