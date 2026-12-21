
import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaHome,
  FaBuilding,
  FaHospital,
  FaGraduationCap,
  FaLandmark,
  FaShieldAlt,
  FaLayerGroup,
  FaCogs,
  FaCheckCircle,
} from "react-icons/fa";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import "./Applications.css";

const applications = [
  {
    id: "residential",
    number: "01",
    title: "Residential Apartments & Houses",
    category: "RESIDENTIAL",
    description:
      "Elevator solutions for residential apartments and houses, planned around the building layout and everyday mobility requirements.",
    image: "/images/applications/residential.webp",
    imageAlt: "Modern residential apartment building",
    icon: FaHome,
  },
  {
    id: "commercial",
    number: "02",
    title: "Commercial Spaces",
    category: "COMMERCIAL",
    description:
      "Elevator solutions for commercial buildings and business environments, with planning based on the needs of each project.",
    image: "/images/applications/commercial.webp",
    imageAlt: "Contemporary commercial office building",
    icon: FaBuilding,
  },
  {
    id: "hospitals",
    number: "03",
    title: "Hospitals",
    category: "HEALTHCARE",
    description:
      "Elevator solutions for healthcare environments, including buildings where the movement of patients, visitors and equipment is important.",
    image: "/images/applications/hospitals.webp",
    imageAlt: "Modern hospital building",
    icon: FaHospital,
  },
  {
    id: "educational",
    number: "04",
    title: "Educational Institutions",
    category: "EDUCATION",
    description:
      "Elevator solutions for educational buildings and campuses, considered according to the layout and requirements of each institution.",
    image: "/images/applications/educational.webp",
    imageAlt: "Educational institution building",
    icon: FaGraduationCap,
  },
  {
    id: "public-sector",
    number: "05",
    title: "Public Sector Undertakings",
    category: "PUBLIC SECTOR",
    description:
      "Elevator solutions for public sector buildings and facilities, planned around individual building and project requirements.",
    image: "/images/applications/public-sector.webp",
    imageAlt: "Public sector institutional building",
    icon: FaLandmark,
  },
];

const highlights = [
  {
    icon: FaShieldAlt,
    title: "Safety Focused",
    description: "Attention to safety",
  },
  {
    icon: FaLayerGroup,
    title: "Multiple Applications",
    description: "Solutions across sectors",
  },
  {
    icon: FaCogs,
    title: "Project Based Planning",
    description: "Considered project requirements",
  },
  {
    icon: FaCheckCircle,
    title: "Quality Focus",
    description: "Quality and workmanship",
  },
];

const Applications = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const elements = page.querySelectorAll("[data-reveal]");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => {
        element.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    elements.forEach((element, index) => {
      element.style.setProperty(
        "--reveal-delay",
        `${(index % 3) * 100}ms`
      );
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="mnc-applications-page" ref={pageRef}>
      {/* HERO */}
      <section className="mnc-app-hero">
        <div className="mnc-app-hero-image" />
        <div className="mnc-app-hero-overlay" />
        <div className="mnc-app-hero-accent" />

        <div className="mnc-app-container mnc-app-hero-inner">
          <nav
            className="mnc-app-breadcrumb"
            aria-label="Breadcrumb"
            data-reveal
          >
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Applications</span>
          </nav>

          <div className="mnc-app-hero-content" data-reveal>
            <div className="mnc-app-eyebrow">
              <Eyebrow>APPLICATIONS</Eyebrow>
            </div>

            <h1>
              Elevators for
              <span>Every Space</span>
            </h1>

            <p>
              Thoughtfully planned elevator solutions for residential,
              commercial, healthcare, educational and public sector
              buildings.
            </p>

            <div className="mnc-app-hero-actions">
              <a
                href="#our-applications"
                className="mnc-app-primary-btn"
              >
                Explore Applications
                <FaArrowRight aria-hidden="true" />
              </a>

              <Link
                to="/contact"
                className="mnc-app-outline-btn"
              >
                Discuss Your Requirement
              </Link>
            </div>

            <div className="mnc-app-hero-signature">
              <span />
              ENGINEERING THE FUTURE OF VERTICAL MOBILITY
            </div>
          </div>

          <div className="mnc-app-hero-index" aria-hidden="true">
            <span>01</span>
            <span className="mnc-app-hero-index-line" />
            <span>APPLICATIONS</span>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="mnc-app-highlights">
        <div className="mnc-app-container mnc-app-highlights-grid">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                className="mnc-app-highlight"
                key={item.title}
                data-reveal
                style={{ "--card-index": index }}
              >
                <div className="mnc-app-highlight-icon">
                  <Icon aria-hidden="true" />
                </div>

                <div className="mnc-app-highlight-text">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* APPLICATIONS */}
      <section
        className="mnc-app-portfolio"
        id="our-applications"
      >
        <div className="mnc-app-container">
          <div className="mnc-app-section-heading" data-reveal>
            <div className="mnc-app-eyebrow mnc-app-eyebrow-center">
              <Eyebrow>OUR APPLICATIONS</Eyebrow>
            </div>

            <h2>
              Where Our Elevators
              <span>Make a Difference</span>
            </h2>

            <p>
              Exploring the different building environments and sectors
              where MNC ELEVATOR solutions can be considered.
            </p>
          </div>

          <div className="mnc-app-grid">
            {applications.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  className="mnc-app-card"
                  key={item.id}
                  data-reveal
                  style={{ "--card-index": index }}
                >
                  <div className="mnc-app-card-image">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                    />

                    <span className="mnc-app-card-number">
                      {item.number}
                    </span>

                    <div className="mnc-app-card-image-overlay" />
                  </div>

                  <div className="mnc-app-card-content">
                    <div className="mnc-app-card-topline">
                      <div className="mnc-app-card-icon">
                        <Icon aria-hidden="true" />
                      </div>

                      <span className="mnc-app-card-category">
                        {item.category}
                      </span>
                    </div>

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                    <Link
                      to="/contact"
                      className="mnc-app-card-link"
                      aria-label={`Discuss elevator requirements for ${item.title}`}
                    >
                      Discuss Your Requirement
                      <FaArrowRight aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="mnc-app-approach">
        <div className="mnc-app-container mnc-app-approach-inner">
          <div className="mnc-app-approach-visual" data-reveal>
            <div className="mnc-app-approach-image">
              <img
                src="/images/applications/elevator-interior.webp"
                alt="Modern elevator cabin interior"
                loading="lazy"
              />
            </div>

            <div className="mnc-app-approach-caption">
              <span>01</span>
              <div>
                <strong>Built Around Your Requirements</strong>
                <small>Every building has a different purpose</small>
              </div>
            </div>

            <div className="mnc-app-approach-outline" />
          </div>

          <div className="mnc-app-approach-content" data-reveal>
            <div className="mnc-app-eyebrow">
              <Eyebrow>OUR APPROACH</Eyebrow>
            </div>

            <h2>
              The Right Solution
              <span>For Every Building</span>
            </h2>

            <p className="mnc-app-approach-intro">
              Every building has its own layout, purpose and mobility
              requirements. MNC ELEVATOR considers the needs of each
              project while discussing suitable elevator solutions.
            </p>

            <div className="mnc-app-approach-points">
              <div className="mnc-app-approach-point">
                <span><FaCheckCircle aria-hidden="true" /></span>
                <p>Understand the building and its requirements</p>
              </div>

              <div className="mnc-app-approach-point">
                <span><FaCheckCircle aria-hidden="true" /></span>
                <p>Discuss suitable elevator configurations</p>
              </div>

              <div className="mnc-app-approach-point">
                <span><FaCheckCircle aria-hidden="true" /></span>
                <p>Consider quality, safety and workmanship</p>
              </div>
            </div>

            <Link
              to="/contact"
              className="mnc-app-primary-btn"
            >
              Talk to Our Team
              <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mnc-app-cta-section">
        <div className="mnc-app-container">
          <div className="mnc-app-cta" data-reveal>
            <div className="mnc-app-cta-image" />

            <div className="mnc-app-cta-content">
              <div className="mnc-app-eyebrow">
                <Eyebrow>LET'S DISCUSS YOUR PROJECT</Eyebrow>
              </div>

              <h2>
                Find the Right Solution
                <span>For Your Building</span>
              </h2>

              <p>
                Share your building requirements with MNC ELEVATOR
                and discuss a suitable elevator solution for your space.
              </p>
            </div>

            <Link
              to="/contact"
              className="mnc-app-primary-btn"
            >
              Enquire Now
              <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Applications;
