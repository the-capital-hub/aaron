
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaTools,
  FaWrench,
  FaSyncAlt,
  FaBuilding,
  FaHeadset,
  FaArrowRight,
  FaShieldAlt,
  FaAward,
  FaLayerGroup,
  FaClock,
  FaClipboardCheck,
  FaPhoneAlt,
  FaPlus,
  FaMinus
} from "react-icons/fa";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import "./Services.css";

const elevatorImage = "/images/elevators/standard-ss-elevator.png";

const services = [
  {
    name: "Elevator Installation",
    path: "/services/installation",
    icon: FaTools,
    image: elevatorImage,
    description:
      "Professional and well planned elevator installation for new buildings and projects."
  },
  {
    name: "Elevator Maintenance",
    path: "/services/maintenance",
    icon: FaWrench,
    image: elevatorImage,
    description:
      "Regular maintenance services to help keep your elevator operating smoothly."
  },
  {
    name: "Annual Maintenance Contract (AMC)",
    path: "/maintenance-amc",
    icon: FaSyncAlt,
    image: elevatorImage,
    description:
      "Structured maintenance plans designed to support long term elevator reliability."
  },
  {
    name: "Elevator Modernization",
    path: "/elevator-modernization",
    icon: FaBuilding,
    image: elevatorImage,
    description:
      "Upgrade existing elevator systems with improved features and updated components."
  },
  {
    name: "Elevator Repair",
    path: "/services/repair",
    icon: FaTools,
    image: elevatorImage,
    description:
      "Troubleshooting and repair support to address elevator performance issues."
  },
  {
    name: "Technical Support",
    path: "/services/technical-support",
    icon: FaHeadset,
    image: elevatorImage,
    description:
      "Technical assistance for elevator related questions and service requirements."
  }
];

const processSteps = [
  {
    number: "01",
    title: "Consultation",
    description: "We understand your requirements and elevator needs.",
    icon: FaHeadset
  },
  {
    number: "02",
    title: "Inspection",
    description: "We assess the elevator and relevant site conditions.",
    icon: FaClipboardCheck
  },
  {
    number: "03",
    title: "Execution",
    description: "Our team carries out the required service work.",
    icon: FaTools
  },
  {
    number: "04",
    title: "Ongoing Support",
    description: "Continued assistance for your elevator service needs.",
    icon: FaShieldAlt
  }
];

const advantages = [
  {
    title: "Experienced Team",
    description: "Skilled professionals focused on elevator service requirements.",
    icon: FaAward
  },
  {
    title: "Planned Service Support",
    description: "Structured maintenance and service assistance.",
    icon: FaClock
  },
  {
    title: "End to End Solutions",
    description: "Installation, maintenance, AMC, repair and upgrades.",
    icon: FaLayerGroup
  },
  {
    title: "Responsive Assistance",
    description: "Support for your elevator related service queries.",
    icon: FaHeadset
  },
  {
    title: "Long Term Focus",
    description: "Attention to safety, performance and system care.",
    icon: FaShieldAlt
  }
];

const faqs = [
  {
    question: "What elevator services does MNC ELEVATOR offer?",
    answer:
      "Our service categories include elevator installation, maintenance, Annual Maintenance Contracts, modernization, repair and technical support."
  },
  {
    question: "How often should an elevator be maintained?",
    answer:
      "Maintenance frequency depends on the elevator type, usage, manufacturer recommendations and applicable safety requirements. Contact our team to discuss your requirements."
  },
  {
    question: "What is an Annual Maintenance Contract (AMC)?",
    answer:
      "An AMC is a planned service arrangement for periodic elevator maintenance. The scope and schedule depend on the agreed service plan."
  },
  {
    question: "When should I consider elevator modernization?",
    answer:
      "Modernization may be worth considering when an elevator has ageing components, recurring performance issues or a need for updated features."
  },
  {
    question: "Can I request elevator repair support?",
    answer:
      "Yes. You can contact our team with your elevator details and the issue you are experiencing so the appropriate next steps can be discussed."
  },
  {
    question: "How can I request a service visit?",
    answer:
      "Use the contact section on this page to reach the MNC ELEVATOR team and share your service requirements."
  }
];

const Services = () => {
  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <main className="mnc-services-page">

      {/* HERO SECTION */}
      <section className="mnc-services-hero">
        <div className="mnc-services-hero-image" />

        <div className="mnc-services-hero-overlay" />

        <div className="mnc-services-hero-shape" />

        <div className="mnc-services-container mnc-services-hero-content">
          <div className="mnc-services-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Services</span>
          </div>

          <div className="mnc-services-hero-copy">
            <Eyebrow>OUR SERVICES</Eyebrow>

            <h1>
              Complete Elevator
              <span> Services &amp; Support</span>
            </h1>

            <p className="mnc-services-hero-lead">
              Installation, maintenance, AMC, modernization,
              repair and technical support, all under one roof.
            </p>

            <p className="mnc-services-hero-description">
              MNC ELEVATOR provides elevator services focused on
              safety, reliability and the long term performance
              of your elevator systems.
            </p>

            <div className="mnc-services-hero-actions">
              <Link to="/contact" className="mnc-btn mnc-btn-primary">
                Enquire Now <FaArrowRight />
              </Link>

              <a href="/video/video2.mp4" className="mnc-btn mnc-btn-outline" target="_blanck">
                <span className="mnc-play-icon">▶</span>
                Our Service Process
              </a>
            </div>

            <div className="mnc-services-hero-highlights">
              <div>
                <FaShieldAlt />
                <span>Safety Focused</span>
              </div>
              <div>
                <FaAward />
                <span>Expert Service</span>
              </div>
              <div>
                <FaClock />
                <span>Long Term Care</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="mnc-services-list-section">
        <div className="mnc-services-container">
          <div className="mnc-services-section-heading">
            <Eyebrow>OUR SERVICES</Eyebrow>
            <h2>Our Complete Range of Elevator Services</h2>
            <p>
              End to end support for every stage of your elevator's lifecycle.
            </p>
          </div>

          <div className="mnc-services-grid">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article className="mnc-service-card" key={service.name}>
                  <div className="mnc-service-card-content">
                    <div className="mnc-service-card-heading">
                      <Icon className="mnc-service-card-icon" />
                      <h3>{service.name}</h3>
                    </div>

                    <p>{service.description}</p>

                    <Link to={service.path} className="mnc-service-card-link">
                      Explore Service <FaArrowRight />
                    </Link>
                  </div>

                  <div className="mnc-service-card-image">
                    <img src={service.image} alt={service.name} />
                    <span className="mnc-service-image-corner" />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="mnc-service-process" id="service-process">
        <div className="mnc-service-process-bg" />

        <div className="mnc-services-container">
          <div className="mnc-services-section-heading mnc-heading-light">
            <Eyebrow>OUR SERVICE PROCESS</Eyebrow>
            <h2>A Simple, Transparent and Reliable Process</h2>
            <p>
              A structured approach to understand and address your requirements.
            </p>
          </div>

          <div className="mnc-process-grid">
            {processSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div className="mnc-process-step" key={step.number}>
                  <div className="mnc-process-icon">
                    <Icon />
                  </div>

                  <span className="mnc-process-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>

                  {index !== processSteps.length - 1 && (
                    <FaArrowRight className="mnc-process-arrow" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US + FAQ */}
      <section className="mnc-service-trust-section">
        <div className="mnc-services-container mnc-service-trust-grid">

          <div className="mnc-why-choose">
            <Eyebrow>WHY CHOOSE MNC ELEVATOR</Eyebrow>
            <h2>The Right Service Partner for Your Elevators</h2>

            <div className="mnc-advantages-list">
              {advantages.map((item) => {
                const Icon = item.icon;

                return (
                  <div className="mnc-advantage-item" key={item.title}>
                    <div className="mnc-advantage-icon">
                      <Icon />
                    </div>

                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* <div className="mnc-service-faq">
            <Eyebrow>COMMON QUESTIONS</Eyebrow>
            <h2>Frequently Asked Questions</h2>

            <div className="mnc-faq-list">
              {faqs.map((faq, index) => {
                const isOpen = activeFaq === index;

                return (
                  <div
                    className={`mnc-faq-item ${isOpen ? "active" : ""}`}
                    key={faq.question}
                  >
                    <button
                      type="button"
                      className="mnc-faq-question"
                      onClick={() => setActiveFaq(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                    >
                      <span>{faq.question}</span>
                      {isOpen ? <FaMinus /> : <FaPlus />}
                    </button>

                    {isOpen && (
                      <div className="mnc-faq-answer">
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div> */}

        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="mnc-service-contact-section" id="service-contact">
        <div className="mnc-services-container">
          <div className="mnc-service-contact-card">
            <div className="mnc-service-contact-image" />

            <div className="mnc-service-contact-content">
              <Eyebrow>GET IN TOUCH</Eyebrow>
              <h2>Need Service for Your Elevator?</h2>
              <p>
                Talk to our team about installation, maintenance,
                AMC, repair or modernization support.
              </p>

              <div className="mnc-service-contact-actions">
                <Link to="/contact" className="mnc-btn mnc-btn-primary">
                  <FaPhoneAlt /> Contact Us
                </Link>

                <Link to="/contact" className="mnc-btn mnc-btn-outline">
                  Contact Our Team <FaArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
};

export default Services;
