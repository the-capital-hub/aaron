
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaGlobe,
  FaCopyright,
  FaBuilding ,
  FaExternalLinkAlt,
  FaBalanceScale,
  FaSyncAlt,
  FaBan,
  FaHeadset,
  FaCalendarAlt,
  FaArrowRight,
  FaShieldAlt,
  FaCheckCircle,
} from "react-icons/fa";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import "./TermsAndConditions.css";

const termsSections = [
  {
    icon: <FaGlobe />,
    number: "01",
    title: "Use of the Website",
    description:
      "You may use this website to explore our elevator products, services and related information. You agree to use the website only for lawful purposes and in a manner that does not interfere with its operation or other visitors.",
  },
  {
    icon: <FaCopyright />,
    number: "02",
    title: "Intellectual Property",
    description:
      "Website content, including text, graphics, images, branding and design elements, is protected by applicable intellectual property laws. You may not reproduce, distribute or commercially use this content without prior written permission.",
  },
  {
    icon: <FaBuilding  />,
    number: "03",
    title: "Product Information",
    description:
      "Product descriptions, images, specifications and other information are provided for general reference. Actual product configurations, features and specifications may vary according to project requirements and approved documentation.",
  },
  {
    icon: <FaExternalLinkAlt />,
    number: "04",
    title: "Third Party Links",
    description:
      "Our website may contain links to external websites or third party resources. These links are provided for convenience. We do not control or take responsibility for the content, availability or privacy practices of external websites.",
  },
  {
    icon: <FaBalanceScale />,
    number: "05",
    title: "Limitation of Liability",
    description:
      "To the extent permitted by applicable law, MNC ELEVATOR shall not be responsible for losses arising from website interruptions, inaccuracies in general information or reliance on website content without obtaining appropriate project specific confirmation.",
  },
  {
    icon: <FaSyncAlt />,
    number: "06",
    title: "Changes to Terms",
    description:
      "We may revise these Terms and Conditions from time to time. Updated terms will be published on this page. Your continued use of the website after changes are published indicates your acceptance of the revised terms.",
  },
  {
    icon: <FaBan />,
    number: "07",
    title: "Prohibited Activities",
    description:
      "You must not misuse this website, attempt unauthorized access, introduce malicious code, interfere with website security or use our content in a misleading, unlawful or unauthorized manner.",
  },
  {
    icon: <FaHeadset />,
    number: "08",
    title: "Service Enquiries",
    description:
      "Submitting an enquiry through our website does not automatically create a contract or guarantee service availability. Project scope, pricing, timelines and other commitments are subject to separate confirmation.",
  },
  {
    icon: <FaCalendarAlt />,
    number: "09",
    title: "Effective Date",
    description:
      "These Terms and Conditions apply from the date they are published on this website. Please review this page periodically to stay informed about any updates.",
  },
];

const TermsAndConditions = () => {
  useEffect(() => {
    const page = document.querySelector(".mnc-terms-page");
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
        threshold: 0.12,
        rootMargin: "0px 0px -45px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="mnc-terms-page">

      {/* HERO */}
      <section className="mnc-terms-hero">
        <div className="mnc-terms-hero-image" />
        <div className="mnc-terms-hero-overlay" />
        <div className="mnc-terms-hero-grid" />
        <div className="mnc-terms-hero-glow" />

        <div className="mnc-terms-container mnc-terms-hero-content">

          <div
            className="mnc-terms-breadcrumb"
            data-reveal
          >
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Terms and Conditions</span>
          </div>

          <div className="mnc-terms-hero-copy">
            <div data-reveal data-delay="100">
              <Eyebrow>LEGAL INFORMATION</Eyebrow>
            </div>

            <h1 data-reveal data-delay="200">
              Terms and
              <span> Conditions.</span>
            </h1>

            <p data-reveal data-delay="300">
              Clear guidelines. Transparent communication.
              Please review the terms that govern your use
              of the MNC ELEVATOR website.
            </p>

            <div
              className="mnc-terms-hero-badge"
              data-reveal
              data-delay="400"
            >
              <span className="mnc-terms-badge-icon">
                <FaShieldAlt />
              </span>
              <span>Our website usage guidelines</span>
            </div>
          </div>

          <div className="mnc-terms-hero-bottom">
            <span>TRANSPARENCY</span>
            <span className="mnc-terms-hero-line" />
            <span>TRUST</span>
          </div>

          <div className="mnc-terms-hero-index">
            <span>01</span>
            <span>LEGAL INFORMATION</span>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mnc-terms-intro mnc-terms-section">
        <div className="mnc-terms-container">

          <div
            className="mnc-terms-intro-card"
            data-reveal
          >
            <div className="mnc-terms-intro-image">
              <img
                src="/assets/images/terms-and-conditions/terms-intro.webp"
                alt="Modern elevator interior"
                loading="lazy"
              />

              <div className="mnc-terms-image-overlay" />

              <div className="mnc-terms-image-label">
                <FaShieldAlt />
                <span>Our Commitment</span>
              </div>

              <span className="mnc-terms-image-corner" />
            </div>

            <div className="mnc-terms-intro-content">
              <Eyebrow>WELCOME TO MNC ELEVATOR</Eyebrow>

              <h2>
                Clear Terms.
                <span> Better Understanding.</span>
              </h2>

              <p>
                These Terms and Conditions explain the rules
                and guidelines for accessing and using the
                MNC ELEVATOR website.
              </p>

              <p>
                By accessing or using this website, you agree
                to follow the terms described on this page.
                If you do not agree with these terms, please
                discontinue using the website.
              </p>

              <div className="mnc-terms-intro-note">
                <span className="mnc-terms-note-icon">
                  <FaCheckCircle />
                </span>

                <span>
                  We believe in clear communication and
                  transparent information.
                </span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* TERMS CARDS */}
      <section className="mnc-terms-content mnc-terms-section">
        <div className="mnc-terms-container">

          <div
            className="mnc-terms-section-heading"
            data-reveal
          >
            <Eyebrow>TERMS OF USE</Eyebrow>

            <h2>
              Understanding Our <span>Terms.</span>
            </h2>

            <p>
              Explore the important guidelines that define
              website usage, responsibilities and general
              conditions.
            </p>
          </div>

          <div className="mnc-terms-grid">
            {termsSections.map((item, index) => (
              <article
                className="mnc-terms-card"
                key={item.number}
                data-reveal
                data-delay={Math.min((index % 3) * 100, 200)}
              >
                <div className="mnc-terms-card-top">
                  <div className="mnc-terms-card-icon">
                    {item.icon}
                  </div>

                  <span className="mnc-terms-number">
                    {item.number}
                  </span>
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <span className="mnc-terms-card-line" />
                <span className="mnc-terms-card-corner" />
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* IMPORTANT INFORMATION */}
      <section className="mnc-terms-info mnc-terms-section">
        <div className="mnc-terms-container">

          <div
            className="mnc-terms-info-card"
            data-reveal
          >
            <div className="mnc-terms-info-icon">
              <FaShieldAlt />
            </div>

            <div className="mnc-terms-info-content">
              <span>PLEASE NOTE</span>

              <h2>
                Need clarification about our terms?
              </h2>

              <p>
                For questions about website usage, product
                information or service enquiries, please
                contact our team through the official contact
                channels listed on our website.
              </p>
            </div>

            <Link
              to="/contact"
              className="mnc-terms-info-link"
            >
              Contact Us <FaArrowRight />
            </Link>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="mnc-terms-cta">
        <div className="mnc-terms-cta-glow" />
        <div className="mnc-terms-cta-lines" />

        <div className="mnc-terms-container">
          <div
            className="mnc-terms-cta-content"
            data-reveal
          >
            <Eyebrow>WE ARE HERE TO HELP</Eyebrow>

            <h2>
              Have Questions?
              <span> Let's Talk.</span>
            </h2>

            <p>
              Our team is here to help with your questions
              and enquiries. Get in touch with us.
            </p>

            <Link
              to="/contact"
              className="mnc-terms-cta-button"
            >
              Get In Touch
              <FaArrowRight />
            </Link>
          </div>

          <div className="mnc-terms-cta-decoration">
            MNC
          </div>

          <div className="mnc-terms-cta-corner">
            MNC ELEVATOR
          </div>
        </div>
      </section>

    </main>
  );
};

export default TermsAndConditions;
