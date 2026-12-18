
import React, { useEffect } from "react";
import { Link } from "react-router-dom";

import {
  FaHome,
  FaChevronRight,
  FaLayerGroup,
  FaCog,
  FaCookieBite,
  FaShieldAlt,
  FaDatabase,
  FaUser,
  FaExternalLinkAlt,
  FaSyncAlt,
  FaCalendarAlt,
  FaEnvelope,
  FaArrowRight,
  FaHeadset,
  FaLock,
} from "react-icons/fa";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import "./PrivacyPolicy.css";

const privacySections = [
  {
    icon: FaLayerGroup,
    title: "Information We Collect",
    description:
      "We may collect personal details such as your name, email address, phone number, company name and enquiry information when you contact us or request information about our products and services.",
  },
  {
    icon: FaCog,
    title: "How We Use Your Information",
    description:
      "Information you provide may be used to respond to enquiries, share requested product or service details, coordinate communications and improve your experience with our website.",
  },
  {
    icon: FaCookieBite,
    title: "Cookies and Website Data",
    description:
      "Our website may use cookies and similar technologies to support website functionality and understand general usage patterns. You can manage cookies through your browser settings.",
  },
  {
    icon: FaShieldAlt,
    title: "Information Sharing and Security",
    description:
      "We do not sell your personal information. Information may be shared with service providers when necessary to operate our website or respond to your requests. Appropriate safeguards are used to protect information.",
  },
  {
    icon: FaDatabase,
    title: "Data Retention",
    description:
      "We retain personal information only for as long as reasonably necessary for the purposes described in this policy, or as required by applicable laws and regulations.",
  },
  {
    icon: FaUser,
    title: "Your Privacy Rights",
    description:
      "You may request access to, correction of or deletion of your personal information, subject to applicable legal requirements. You may also contact us about your communication preferences.",
  },
  {
    icon: FaExternalLinkAlt,
    title: "Third Party Links",
    description:
      "Our website may contain links to external websites. We do not control those websites and are not responsible for their privacy practices. Please review their individual privacy policies.",
  },
  {
    icon: FaSyncAlt,
    title: "Policy Updates",
    description:
      "We may revise this Privacy Policy from time to time to reflect changes in our website, practices or applicable requirements. The latest version will be published on this page.",
  },
  {
    icon: FaCalendarAlt,
    title: "Effective Date",
    description:
      "This Privacy Policy becomes effective from the date stated in the published version. Any changes will be reflected on this page along with the updated date.",
  },
];

const PrivacyPolicy = () => {
  useEffect(() => {
    const elements = document.querySelectorAll(
      ".mnc-privacy-page [data-reveal]"
    );

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => {
        element.classList.add("is-visible");
      });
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
        rootMargin: "0px 0px -35px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="mnc-privacy-page">

      {/* HERO */}

      <section className="mnc-privacy-hero">

        <div className="mnc-privacy-hero-image" />
        <div className="mnc-privacy-hero-overlay" />
        <div className="mnc-privacy-hero-decoration" />

        <div className="mnc-privacy-container mnc-privacy-hero-content">

          <nav
            className="mnc-privacy-breadcrumb"
            aria-label="Breadcrumb"
            data-reveal="left"
          >
            <Link to="/" className="mnc-privacy-breadcrumb-home">
              <FaHome />
              <span>Home</span>
            </Link>

            <FaChevronRight className="mnc-breadcrumb-chevron" />

            <span className="mnc-privacy-breadcrumb-current">
              Privacy Policy
            </span>
          </nav>

          <div className="mnc-privacy-hero-copy">

            <div data-reveal="up">
              <Eyebrow>LEGAL INFORMATION</Eyebrow>
            </div>

            <h1 data-reveal="up" data-delay="100">
              Privacy <span>Policy</span>
            </h1>

            <p data-reveal="up" data-delay="200">
              Your privacy matters to us. Learn how MNC ELEVATOR
              collects, uses and protects information when you
              visit our website or connect with our team.
            </p>

            <div
              className="mnc-privacy-hero-meta"
              data-reveal="up"
              data-delay="300"
            >
              <span>
                <FaShieldAlt />
                Privacy and Data Protection
              </span>

              <span>
                <FaLock />
                Responsible Information Handling
              </span>
            </div>

          </div>
        </div>

        <div className="mnc-privacy-hero-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 100" preserveAspectRatio="none">
            <path d="M0 65 C200 5 350 15 520 65 S900 95 1100 45 S1320 10 1440 35" />
            <path d="M0 80 C200 20 350 30 520 80 S900 110 1100 60 S1320 25 1440 50" />
          </svg>
        </div>

      </section>

      {/* INTRODUCTION */}

      <section className="mnc-privacy-introduction">
        <div className="mnc-privacy-container">

          <div className="mnc-privacy-intro-card" data-reveal="up">

            <div className="mnc-privacy-intro-image">
              <img
                src="/assets/images/privacy-policy/privacy-intro.webp"
                alt="Modern elevator interior"
                loading="lazy"
              />

              <div className="mnc-privacy-intro-image-accent" />
              <span className="mnc-privacy-image-caption">
                MNC ELEVATOR
              </span>
            </div>

            <div className="mnc-privacy-intro-content">
              <span className="mnc-privacy-section-label">
                YOUR PRIVACY MATTERS
              </span>

              <h2>Introduction</h2>

              <p>
                At MNC ELEVATOR, we respect your privacy and are
                committed to handling your personal information
                responsibly. This Privacy Policy explains what
                information we may collect, how it may be used and
                the choices available to you when you interact
                with our website.
              </p>

              <div className="mnc-privacy-intro-note">
                <FaShieldAlt />
                <span>
                  We aim to handle personal information with care,
                  transparency and appropriate safeguards.
                </span>
              </div>
            </div>

            <div className="mnc-privacy-building-art" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>

          </div>
        </div>
      </section>

      {/* PRIVACY PRACTICES */}

      <section className="mnc-privacy-practices">
        <div className="mnc-privacy-container">

          <div
            className="mnc-privacy-section-heading"
            data-reveal="up"
          >
            <span className="mnc-privacy-heading-line" />

            <div>
              <span className="mnc-privacy-section-label">
                TRANSPARENCY AND TRUST
              </span>

              <h2>
                Our <span>Privacy Practices</span>
              </h2>
            </div>

            <span className="mnc-privacy-heading-line" />

            <p>
              A clear overview of how we handle your information.
            </p>
          </div>

          <div className="mnc-privacy-grid">
            {privacySections.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  className="mnc-privacy-card"
                  key={item.title}
                  data-reveal="up"
                  data-delay={Math.min((index % 3) * 100, 200)}
                >
                  <div className="mnc-privacy-card-icon">
                    <Icon />
                  </div>

                  <div className="mnc-privacy-card-content">
                    <span className="mnc-privacy-card-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                  <span className="mnc-privacy-card-accent" />
                </article>
              );
            })}
          </div>

          <div
            className="mnc-privacy-last-updated"
            data-reveal="up"
          >
            <div className="mnc-privacy-updated-icon">
              <FaCalendarAlt />
            </div>

            <div>
              <strong>Policy Information</strong>
              <p>
                Please check this page periodically for the latest
                version of our Privacy Policy.
              </p>
            </div>

            <FaShieldAlt className="mnc-privacy-updated-watermark" />
          </div>

        </div>
      </section>

      {/* CONTACT CTA */}

      <section className="mnc-privacy-contact-section">
        <div className="mnc-privacy-container">

          <div
            className="mnc-privacy-contact-card"
            data-reveal="up"
          >
            <div className="mnc-privacy-contact-visual">
              <div className="mnc-privacy-contact-visual-icon">
                <FaHeadset />
              </div>
            </div>

            <div className="mnc-privacy-contact-title">
              <span>WE ARE HERE TO HELP</span>

              <h2>
                Have Questions About Our
                <span> Privacy Policy?</span>
              </h2>
            </div>

            <div className="mnc-privacy-contact-details">
              <p>
                If you have questions or requests regarding
                your personal information, please contact our team.
              </p>

              <div className="mnc-privacy-contact-links">
                <Link to="/contact">
                  <FaEnvelope />
                  Contact through our website
                </Link>
              </div>
            </div>

            <Link
              to="/contact"
              className="mnc-privacy-contact-button"
            >
              Contact Us
              <FaArrowRight />
            </Link>

          </div>
        </div>
      </section>

    </main>
  );
};

export default PrivacyPolicy;
