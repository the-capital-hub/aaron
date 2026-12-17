
import React, { useEffect, useRef, useState } from "react";

import {
  ShieldCheck,
  Headset,
  Building2,
  Wrench,
} from "lucide-react";

import "./AboutUs.css";
import Eyebrow from "../../components/Eyebrow/Eyebrow";

const trustFeatures = [
  {
    icon: ShieldCheck,
    title: "Safety Conscious",
    subtitle: "Safety remains a key consideration",
  },
  {
    icon: Building2,
    title: "Residential & Commercial",
    subtitle: "Solutions for different building needs",
  },
  {
    icon: Wrench,
    title: "Installation & Maintenance",
    subtitle: "Support across the elevator lifecycle",
  },
  {
    icon: Headset,
    title: "Customer Assistance",
    subtitle: "Responsive service and guidance",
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
      {
        threshold: 0.12,
      }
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

        {/* COMPANY INTRODUCTION */}

        <div className="about-intro">

          {/* IMAGE */}

          <div className="about-image-column reveal-left">

            <div className="about-image-frame">
              <img
                src="/images/elevators/standard-ss-elevator.png"
                alt="Modern elevator interior by MNC ELEVATOR"
                loading="lazy"
                decoding="async"
              />

              

              
            </div>


            

          </div>

          {/* CONTENT */}

          <div className="about-content">

            <div className="about-eyebrow reveal-item">
              <Eyebrow>ABOUT US</Eyebrow>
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
              MNC ELEVATOR focuses on providing elevator
              solutions for residential and commercial
              environments. Our approach considers the
              needs of each space, with attention to
              functionality, safety and everyday comfort.
            </p>

            {/* COMPANY STORY */}

            <div className="about-story reveal-item">

              <div className="about-story-heading">
                <span className="about-story-number">01</span>
                <h3>Our Approach</h3>
              </div>

              <p>
                Every building has different mobility
                requirements. We aim to understand those
                requirements and guide customers towards
                suitable elevator solutions, from product
                selection and installation planning to
                ongoing maintenance support.
              </p>

            </div>

            {/* COMPANY PROMISE */}

            <div className="about-promise reveal-item">
              <span className="about-promise-icon">
                <ShieldCheck size={21} strokeWidth={1.8} />
              </span>

              <p>
                Thoughtful solutions. Clear communication.
                Support that puts customer needs first.
              </p>
            </div>

          </div>
        </div>

        {/* TRUST AND SERVICE HIGHLIGHTS */}

        <div className="about-trust-panel">

          {trustFeatures.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                className="about-trust-item"
                key={feature.title}
                style={{ "--item-index": index }}
              >
                <div className="about-trust-icon">
                  <Icon size={25} strokeWidth={1.8} />
                </div>

                <div className="about-trust-text">
                  <h3>{feature.title}</h3>
                  <p>{feature.subtitle}</p>
                </div>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default AboutUs;
