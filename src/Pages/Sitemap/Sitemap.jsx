
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaHome,
  FaLayerGroup,
  FaCog,
  FaBookOpen,
  FaShieldAlt,
  FaPhoneAlt,
  FaChevronRight,
  FaArrowRight,
  FaHeadset,
  FaCompass,
  FaExternalLinkAlt,
} from "react-icons/fa";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import "./Sitemap.css";

const sitemapGroups = [
  {
    number: "01",
    title: "Main Pages",
    subtitle: "Discover MNC",
    description:
      "Explore our company, our work and the information you need to get started.",
    icon: <FaHome />,
    links: [
      { label: "Home", path: "/" },
      { label: "About Us", path: "/about" },
      { label: "Projects", path: "/projects" },
      { label: "Contact Us", path: "/contact" },
      { label: "Appointment", path: "/appointment" },
      { label: "Get a Quote", path: "/get-quote" },
    ],
  },
  {
    number: "02",
    title: "Our Products",
    subtitle: "Explore Elevators",
    description:
      "Find the right elevator category for your building and project requirements.",
    icon: <FaLayerGroup />,
    links: [
      { label: "Home Elevators", path: "/products/home-elevators" },
      { label: "Passenger Elevators", path: "/products/passenger-elevators" },
      { label: "Glass Elevators", path: "/products/glass-elevators" },
      { label: "Capsule Elevators", path: "/products/capsule-elevators" },
      { label: "Hospital Elevators", path: "/products/hospital-elevators" },
      { label: "Goods Elevators", path: "/products/goods-elevators" },
      { label: "Car Elevators", path: "/products/car-elevators" },
      { label: "MRL Elevators", path: "/products/mrl-elevators" },
    ],
  },
  {
    number: "03",
    title: "Our Services",
    subtitle: "How We Help",
    description:
      "Explore installation, maintenance and other elevator service information.",
    icon: <FaCog />,
    links: [
      { label: "Elevator Installation", path: "/services/installation" },
      { label: "Elevator Maintenance", path: "/services/maintenance" },
      { label: "Annual Maintenance Contract", path: "/maintenance-amc" },
      { label: "Elevator Modernization", path: "/elevator-modernization" },
      { label: "Elevator Repair", path: "/services/repair" },
      { label: "Technical Support", path: "/services/technical-support" },
    ],
  },
  {
    number: "04",
    title: "Resources",
    subtitle: "Helpful Information",
    description:
      "Useful guides and answers to help you understand your elevator journey.",
    icon: <FaBookOpen />,
    links: [
      { label: "EMI & Installation", path: "/emi-installation" },
      { label: "Our Working Process", path: "/working-process" },
      { label: "FAQs", path: "/faqs" },
    ],
  },
  {
    number: "05",
    title: "Legal Information",
    subtitle: "Policies & Guidelines",
    description:
      "Read our website policies, terms and important legal information.",
    icon: <FaShieldAlt />,
    links: [
      { label: "Privacy Policy", path: "/privacy-policy" },
      { label: "Terms and Conditions", path: "/terms-and-conditions" },
      { label: "Sitemap", path: "/sitemap" },
    ],
  },
  {
    number: "06",
    title: "Get In Touch",
    subtitle: "Let's Connect",
    description:
      "Reach our team for enquiries, appointments and project discussions.",
    icon: <FaPhoneAlt />,
    links: [
      { label: "Contact Us", path: "/contact" },
      { label: "Book an Appointment", path: "/appointment" },
      { label: "Request a Quote", path: "/get-quote" },
    ],
  },
];

const Sitemap = () => {
  useEffect(() => {
    const page = document.querySelector(".mnc-sitemap-page");
    if (!page) return;

    const elements = page.querySelectorAll("[data-reveal]");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) =>
        element.classList.add("is-visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="mnc-sitemap-page">

      {/* HERO */}
      <section className="mnc-sitemap-hero">
        <div className="mnc-sitemap-hero-image" />
        <div className="mnc-sitemap-hero-overlay" />
        <div className="mnc-sitemap-hero-pattern" />
        <div className="mnc-sitemap-hero-glow" />

        <div className="mnc-sitemap-container mnc-sitemap-hero-inner">

          <div className="mnc-sitemap-breadcrumb" data-reveal>
            <Link to="/">
              <FaHome />
              <span>Home</span>
            </Link>
            <FaChevronRight />
            <span>Sitemap</span>
          </div>

          <div className="mnc-sitemap-hero-copy">

            <div data-reveal data-delay="100">
              <Eyebrow>SITE NAVIGATION</Eyebrow>
            </div>

            <h1 data-reveal data-delay="200">
              Find Your
              <span> Way Around.</span>
            </h1>

            <p data-reveal data-delay="300">
              Explore the complete MNC ELEVATOR website.
              Discover products, services, resources and
              everything you need in one convenient place.
            </p>

            <div
              className="mnc-sitemap-hero-actions"
              data-reveal
              data-delay="400"
            >
              <a href="#sitemap-navigation">
                Explore Pages <FaArrowRight />
              </a>

              <span>
                <FaCompass />
                Easy Website Navigation
              </span>
            </div>

          </div>

          <div className="mnc-sitemap-hero-index">
            <span>01</span>
            <span>EXPLORE MNC ELEVATOR</span>
          </div>

        </div>
      </section>

      {/* NAVIGATION CONTENT */}
      <section
        className="mnc-sitemap-content"
        id="sitemap-navigation"
      >
        <div className="mnc-sitemap-container">

          <div className="mnc-sitemap-heading" data-reveal>

            <Eyebrow>EXPLORE OUR WEBSITE</Eyebrow>

            <h2>
              Everything You Need.
              <span> One Place.</span>
            </h2>

            <p>
              Browse our website sections and navigate
              directly to the information you are looking for.
            </p>

            <div className="mnc-sitemap-heading-line">
              <span />
            </div>

          </div>

          <div className="mnc-sitemap-grid">

            {sitemapGroups.map((group, index) => (
              <article
                className="mnc-sitemap-card"
                key={group.number}
                data-reveal
                data-delay={Math.min((index % 3) * 100, 200)}
              >

                <div className="mnc-sitemap-card-header">

                  <div className="mnc-sitemap-card-icon">
                    {group.icon}
                  </div>

                  <span className="mnc-sitemap-card-number">
                    {group.number}
                  </span>

                </div>

                <div className="mnc-sitemap-card-heading">

                  <span className="mnc-sitemap-card-subtitle">
                    {group.subtitle}
                  </span>

                  <h3>{group.title}</h3>

                  <p>{group.description}</p>

                </div>

                <div className="mnc-sitemap-links">

                  {group.links.map((link) => (
                    <Link
                      to={link.path}
                      key={`${group.number}-${link.path}`}
                      className="mnc-sitemap-link"
                    >
                      <span className="mnc-sitemap-link-marker">
                        <FaChevronRight />
                      </span>

                      <span className="mnc-sitemap-link-label">
                        {link.label}
                      </span>

                      <FaArrowRight className="mnc-sitemap-link-arrow" />
                    </Link>
                  ))}

                </div>

                <div className="mnc-sitemap-card-decoration">
                  {group.icon}
                </div>

                <span className="mnc-sitemap-card-bottom-line" />

              </article>
            ))}

          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="mnc-sitemap-help">
        <div className="mnc-sitemap-container">

          <div className="mnc-sitemap-help-card" data-reveal>

            <div className="mnc-sitemap-help-image">
              <img
                src="/assets/images/sitemap/sitemap-cta.webp"
                alt="Modern elevator interior"
                loading="lazy"
              />
            </div>

            <div className="mnc-sitemap-help-content">

              <Eyebrow>NEED ASSISTANCE?</Eyebrow>

              <h2>
                Can't Find What
                <span> You're Looking For?</span>
              </h2>

              <p>
                Let us help you find the right information.
                Reach out to our team for assistance with
                your questions and enquiries.
              </p>

            </div>

            <div className="mnc-sitemap-help-action">

              <div className="mnc-sitemap-help-icon">
                <FaHeadset />
              </div>

              <Link
                to="/contact"
                className="mnc-sitemap-help-button"
              >
                Contact Our Team
                <FaArrowRight />
              </Link>

            </div>

          </div>
        </div>
      </section>

    </main>
  );
};

export default Sitemap;
