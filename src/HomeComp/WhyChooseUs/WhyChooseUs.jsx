
import React, { useEffect, useRef, useState } from "react";
import {
  Settings,
  ShieldCheck,
  Gem,
  Headset,
  ArrowUpRight,
  Award,
  Building2,
  PanelsTopLeft,
  Wrench,
} from "lucide-react";

import "./WhyChooseUs.css";
import Eyebrow from "../../components/Eyebrow/Eyebrow";

const features = [
  {
    number: "01",
    icon: Settings,
    title: "Thoughtful Engineering",
    description:
      "Elevator solutions planned around precision, comfortable movement and practical performance.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Safety Conscious Design",
    description:
      "Safety considerations remain an important part of elevator planning and everyday operation.",
  },
  {
    number: "03",
    icon: Gem,
    title: "Design That Fits",
    description:
      "Explore cabin finishes and design options suited to your space and project requirements.",
  },
  {
    number: "04",
    icon: Headset,
    title: "Customer Assistance",
    description:
      "Get guidance and assistance for product enquiries, project planning and service requirements.",
  },
];

const trustHighlights = [
  {
    icon: Building2,
    title: "Residential & Commercial",
    subtitle: "Solutions for Different Spaces",
  },
  {
    icon: PanelsTopLeft,
    title: "Flexible Cabin Designs",
    subtitle: "Finishes and Design Options",
  },
  {
    icon: Wrench,
    title: "Installation Support",
    subtitle: "Project Coordination",
  },
  {
    icon: Award,
    title: "Service Assistance",
    subtitle: "Support for Your Requirements",
  },
];

const WhyChooseUs = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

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

  const heading = ["Why Choose", "MNC ELEVATOR?"];

  return (
    <section
      className={`why-section ${visible ? "why-visible" : ""}`}
      ref={sectionRef}
      id="why-choose-us"
      aria-labelledby="why-title"
    >
      <div
        className="why-decoration why-decoration-one"
        aria-hidden="true"
      />

      <div
        className="why-decoration why-decoration-two"
        aria-hidden="true"
      />

      <div className="why-container">
        <div className="why-main">
          <div className="why-content">
            <Eyebrow>
              WHY CHOOSE MNC ELEVATOR
            </Eyebrow>

            <h2 className="why-heading" id="why-title">
              {heading.map((line, lineIndex) => (
                <span
                  className={`why-heading-line ${
                    lineIndex === 1 ? "why-heading-orange" : ""
                  }`}
                  key={line}
                >
                  {line.split(" ").map((word, index) => (
                    <span
                      className="why-word"
                      key={`${lineIndex}-${index}`}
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

            <div className="why-heading-divider" aria-hidden="true">
              <span />
              <i />
              <span />
            </div>

            <p className="why-description">
              A considered approach to elevator engineering, cabin
              design and customer assistance, bringing together
              practical solutions for modern spaces.
            </p>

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
                        size={29}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </div>

                    <div
                      className="why-feature-separator"
                      aria-hidden="true"
                    />

                    <div className="why-feature-details">
                      <span className="why-feature-number">
                        {feature.number}
                      </span>

                      <h3>{feature.title}</h3>

                      <p>{feature.description}</p>
                    </div>

                    <span
                      className="why-feature-arrow"
                      aria-hidden="true"
                    >
                      <ArrowUpRight size={17} />
                    </span>
                  </article>
                );
              })}
            </div>

            <a href="#services" className="why-button">
              <span>Explore Our Services</span>

              <span className="why-button-icon" aria-hidden="true">
                <ArrowUpRight size={21} />
              </span>
            </a>
          </div>

          <div className="why-visual">
            <div className="why-image-outer">
              <div className="why-image-border" />

              <div className="why-image-inner">
                <img
                  src="/images/elevators/golden-home-elevator.png"
                  alt="Golden finish home elevator cabin interior"
                  loading="lazy"
                  decoding="async"
                />

                <div className="why-image-shade" />

                <div className="why-image-caption">
                  <span className="why-caption-line" />

                  <div>
                    <small>THE ART OF ELEVATION</small>
                    <h3 style={{color:"white"}}>Elevate Your Lifestyle</h3>
                  </div>
                </div>
              </div>

              <div
                className="why-image-label"
                aria-label="MNC ELEVATOR"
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
                    size={24}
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
