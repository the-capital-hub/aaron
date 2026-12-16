
import React, { useEffect, useRef, useState } from "react";

import {
  ShieldCheck,
  Zap,
  Layers3,
  Headset,
  Building2,
  MapPin,
  Award,
  Wrench,
  Star,
} from "lucide-react";

import "./AboutUs.css";
import Eyebrow from "../../components/Eyebrow/Eyebrow";

/* Trust Highlights */

const trustFeatures = [
  {
    icon: ShieldCheck,
    title: "Reliable Elevator Solutions",
    subtitle: "Designed with Safety in Mind",
  },
  {
    icon: Zap,
    title: "Modern Engineering",
    subtitle: "Efficient Mobility Solutions",
  },
  {
    icon: Layers3,
    title: "Smart Space Utilisation",
    subtitle: "Solutions for Modern Spaces",
  },
  {
    icon: Headset,
    title: "Dedicated Customer Support",
    subtitle: "Service and Technical Assistance",
  },
];

/* Performance Statistics
   Verify these figures before publishing.
*/

const performanceStats = [
  {
    icon: Building2,
    value: 6300,
    suffix: "+",
    label: "Elevators Installed",
    decimals: 0,
  },
  {
    icon: MapPin,
    value: 85,
    suffix: "+",
    label: "Cities Covered in India",
    decimals: 0,
  },
  {
    icon: Award,
    value: 18,
    suffix: "+",
    label: "Years of Engineering Excellence",
    decimals: 0,
  },
  {
    icon: ShieldCheck,
    value: 99.98,
    suffix: "%",
    label: "Uptime Reliability Rate",
    decimals: 2,
  },
  {
    icon: Wrench,
    value: 2860,
    suffix: "+",
    label: "Active AMC Subscribers",
    decimals: 0,
  },
  {
    icon: Star,
    value: 4.9,
    suffix: " ★",
    label: "Google Customer Rating",
    decimals: 1,
  },
];

/* Animated Counter Component */

const AnimatedMetric = ({
  value,
  suffix,
  decimals = 0,
  active,
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;

    let animationFrame;
    let startTime = null;

    const duration = 2500;

    const animate = (timestamp) => {
      if (startTime === null) {
        startTime = timestamp;
      }

      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const easedProgress = 1 - Math.pow(1 - progress, 4);

      const currentValue = value * easedProgress;

      setCount(currentValue);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [active, value]);

  const formattedValue = count.toLocaleString("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span className="about-counter">
      {formattedValue}
      {suffix}
    </span>
  );
};

/* Main About Component */

const AboutUs = () => {
  const sectionRef = useRef(null);

  const [visible, setVisible] = useState(false);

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
      {
        threshold: 0.12,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`about-section ${
        visible ? "about-visible" : ""
      }`}
      id="about"
      ref={sectionRef}
    >
      <div className="about-container">

        {/* About Introduction */}

        <div className="about-intro">

          {/* Left Image */}

          <div className="about-image-column">

            <div className="about-image-frame">

              <img
                src="/images/elevators/standard-ss-elevator.png"
                alt="Elevator solution by MNC ELEVATOR"
                loading="lazy"
              />

              <div className="about-image-shade"></div>

              <div className="about-image-caption">
                <span>
                  Quality. Precision. Performance.
                </span>
              </div>

            </div>

            <div className="about-image-outline"></div>

          </div>

          {/* Right Content */}

          <div className="about-content">

            <Eyebrow>ABOUT US</Eyebrow>

            <h2 className="about-heading">
              About <span>MNC ELEVATOR</span>
            </h2>

            <p className="about-description">
              MNC ELEVATOR is focused on delivering
              dependable elevator solutions designed
              around safety, functionality and modern
              architectural requirements. We aim to make
              vertical mobility comfortable and convenient
              for residential and commercial spaces.
            </p>

            {/* Our Story */}

            <div className="about-story">

              <h3>Our Story</h3>

              <p>
                At MNC ELEVATOR, our approach is built
                around quality, precision and customer
                satisfaction. We believe that every
                elevator should offer a dependable
                experience through thoughtful design,
                engineering and responsive support.
              </p>

            </div>

          </div>

        </div>

        {/* Trust Highlights */}

        <div className="about-trust-panel">

          {trustFeatures.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                className="about-trust-item"
                key={feature.title}
                style={{
                  "--item-index": index,
                }}
              >

                <div className="about-trust-icon">
                  <Icon
                    size={25}
                    strokeWidth={1.8}
                  />
                </div>

                <div className="about-trust-text">

                  <h4>{feature.title}</h4>

                  <p>{feature.subtitle}</p>

                </div>

              </div>
            );
          })}

        </div>

        {/* Performance Section */}

        <div className="about-performance">

          <div className="about-performance-heading">

            <span></span>

            <h3>Our Performance</h3>

            <span></span>

          </div>

          <div className="about-performance-grid">

            {performanceStats.map((stat, index) => {
              const Icon = stat.icon;

              return (
                <div
                  className="about-performance-card"
                  key={stat.label}
                  style={{
                    "--item-index": index,
                  }}
                >

                  <div className="about-performance-icon">

                    <Icon
                      size={29}
                      strokeWidth={1.7}
                    />

                  </div>

                  <h4>
                    <AnimatedMetric
                      value={stat.value}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                      active={visible}
                    />
                  </h4>

                  <p>{stat.label}</p>

                </div>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutUs;
