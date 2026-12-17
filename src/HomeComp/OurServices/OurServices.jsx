
import React, { useEffect, useRef } from "react";
import {
  Wrench,
  Settings,
  Layers3,
  DraftingCompass,
  ArrowUpRight,
} from "lucide-react";

import "./OurServices.css";
import Eyebrow from "../../components/Eyebrow/Eyebrow";

const services = [
  {
    id: 1,
    title: "Elevator Installation",
    description:
      "Professional elevator installation solutions planned around your building layout, space and functional requirements.",
    image: "/assets/images/services/elevator-installation.webp",
    icon: Wrench,
    number: "01",
  },
  {
    id: 2,
    title: "Maintenance & AMC",
    description:
      "Planned elevator maintenance and annual maintenance support to help keep elevator systems operating reliably.",
    image: "/assets/images/services/elevator-maintenance.webp",
    icon: Settings,
    number: "02",
  },
  {
    id: 3,
    title: "Elevator Modernization",
    description:
      "Upgrade existing elevator systems with refreshed interiors, updated components and modern technology.",
    image: "/assets/images/services/elevator-modernization.webp",
    icon: Layers3,
    number: "03",
  },
  {
    id: 4,
    title: "Consultation & Design",
    description:
      "Explore elevator design options and technical solutions based on your building and project requirements.",
    image: "/assets/images/services/elevator-consultation.webp",
    icon: DraftingCompass,
    number: "04",
  },
];

const OurServices = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const showSection = () => {
      section.classList.add("os-visible");
    };

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      showSection();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          showSection();
          observer.unobserve(section);
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="os-section"
      id="services"
      ref={sectionRef}
      aria-labelledby="os-main-title"
    >
      <div className="os-container">

        {/* Section Heading */}
        <div className="os-heading">
          <Eyebrow>MNC ELEVATOR SERVICES</Eyebrow>

          <h2 className="os-title" id="os-main-title">
            Complete Elevator <span>Solutions</span>
          </h2>

          <p className="os-subtitle">
            From installation and maintenance to modernization
            and consultation, explore elevator services designed
            around your building requirements.
          </p>
        </div>

        {/* Services Grid */}
        <div className="os-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <article
                className="os-card"
                key={service.id}
                style={{ "--os-index": index }}
                aria-labelledby={`os-service-${service.id}`}
              >
                <div className="os-card-inner">

                  {/* Image */}
                  <div className="os-image-wrap">
                    <img
                      src={service.image}
                      alt={`${service.title} by MNC ELEVATOR`}
                      className="os-image"
                      loading="lazy"
                      decoding="async"
                    />

                    <div className="os-image-overlay" />

                    <span className="os-number" aria-hidden="true">
                      {service.number}
                    </span>

                    <div className="os-icon" aria-hidden="true">
                      <Icon size={25} strokeWidth={1.7} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="os-content">
                    <h3 id={`os-service-${service.id}`}>
                      {service.title}
                    </h3>

                    <span className="os-title-underline" />

                    <p>{service.description}</p>

                    <a
                      href="#contact"
                      className="os-button"
                      aria-label={`Explore ${service.title}`}
                    >
                      <span>Explore Service</span>
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </a>
                  </div>

                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Text */}
        <div className="os-bottom">
          <span aria-hidden="true" />

          <p>
            ENGINEERED FOR ELEVATION. DESIGNED FOR EXCELLENCE.
          </p>

          <span aria-hidden="true" />
        </div>

      </div>
    </section>
  );
};

export default OurServices;
