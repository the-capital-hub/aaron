
import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Wallet,
  Landmark,
  CheckCircle2,
  ClipboardList,
  Calculator,
  FileText,
  BadgeCheck,
  Building2,
  Ruler,
  Settings,
  HardHat,
  Cable,
  ShieldCheck,
  Headset,
  Wrench,
  Clock3,
  ArrowRight,
  ArrowUpRight,
  Phone,
  Info,
} from "lucide-react";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import "./EmiInstallation.css";

const emiOptions = [
  {
    number: "01",
    icon: Wallet,
    label: "DIRECT DISCUSSION",
    title: "Company EMI",
    description:
      "Explore available instalment arrangements directly with MNC ELEVATOR. Our team can explain the applicable payment structure for your project.",
    points: [
      "Discuss payment arrangements with our team",
      "Understand applicable instalment terms",
      "Receive a project specific quotation",
    ],
  },
  {
    number: "02",
    icon: Landmark,
    label: "FINANCING OPTIONS",
    title: "Bank & Finance Partner EMI",
    description:
      "Enquire about financing through a bank or finance partner, subject to availability, eligibility and approval.",
    points: [
      "Explore available finance options",
      "Understand eligibility requirements",
      "Review the lender's applicable terms",
    ],
  },
];

const paymentSteps = [
  {
    icon: ClipboardList,
    title: "Share Your Requirement",
    description:
      "Tell us about your building, elevator type and project requirements.",
  },
  {
    icon: Calculator,
    title: "Discuss Payment Options",
    description:
      "Understand the available company and finance partner options.",
  },
  {
    icon: FileText,
    title: "Review The Terms",
    description:
      "Review the quotation, payment schedule and applicable conditions.",
  },
  {
    icon: BadgeCheck,
    title: "Confirm Your Arrangement",
    description:
      "Proceed after the agreed arrangement and required approvals.",
  },
];

const installationSteps = [
  {
    number: "01",
    icon: Building2,
    title: "Requirement Discussion",
    description:
      "We understand the building type, intended usage, capacity requirements and customer expectations.",
  },
  {
    number: "02",
    icon: Ruler,
    title: "Site Inspection",
    description:
      "The site is assessed to understand available space, building conditions and installation requirements.",
  },
  {
    number: "03",
    icon: FileText,
    title: "Planning & Design",
    description:
      "Elevator layout, configuration and technical requirements are reviewed for the project.",
  },
  {
    number: "04",
    icon: Settings,
    title: "Material Preparation",
    description:
      "Required elevator components and materials are coordinated according to approved specifications.",
  },
  {
    number: "05",
    icon: HardHat,
    title: "Elevator Installation",
    description:
      "The installation team carries out the agreed mechanical and structural installation activities.",
  },
  {
    number: "06",
    icon: Cable,
    title: "Electrical Setup",
    description:
      "Electrical connections, control components and related systems are installed and configured.",
  },
  {
    number: "07",
    icon: ShieldCheck,
    title: "Testing & Inspection",
    description:
      "The installed elevator is checked and tested before the handover process.",
  },
  {
    number: "08",
    icon: CheckCircle2,
    title: "Handover & Guidance",
    description:
      "The customer receives handover guidance and applicable support information.",
  },
];

const supportItems = [
  {
    icon: Wrench,
    title: "Maintenance Enquiry",
    description:
      "Discuss maintenance requirements and available service arrangements.",
  },
  {
    icon: Headset,
    title: "Technical Assistance",
    description:
      "Contact the team for elevator related technical queries.",
  },
  {
    icon: ShieldCheck,
    title: "Service Guidance",
    description:
      "Understand applicable service recommendations and support options.",
  },
  {
    icon: Clock3,
    title: "Ongoing Support",
    description:
      "Discuss support arrangements applicable to your elevator project.",
  },
];

const EmiInstallation = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const elements = page.querySelectorAll("[data-reveal]");

    if (reduceMotion || !("IntersectionObserver" in window)) {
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
        `${(index % 4) * 90}ms`
      );
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="mnc-emi-page" ref={pageRef}>

      {/* HERO SECTION */}
      <section className="mnc-emi-hero">
        <div className="mnc-emi-hero-image">
          <img
            src="/assets/images/emi-installation/emi-hero.webp"
            alt="Modern elevator in a premium building"
          />
        </div>

        <div className="mnc-emi-hero-overlay" />

        <div className="mnc-emi-container mnc-emi-hero-inner">
          <div className="mnc-emi-hero-copy">
            <Eyebrow>PAYMENT OPTIONS & INSTALLATION</Eyebrow>

            <h1>
              Your Elevator,
              <span> Made Easier.</span>
            </h1>

            <h2>
              Flexible Payment Discussions. Professional Installation.
            </h2>

            <p>
              Explore company and finance partner EMI options, understand
              your payment arrangements and discover how we approach
              elevator installation from planning to handover.
            </p>

            <div className="mnc-emi-hero-actions">
              <Link to="/#contact" className="mnc-emi-primary-btn">
                Discuss Your Project
                <ArrowUpRight size={17} />
              </Link>

              <a href="#emi-options" className="mnc-emi-outline-btn">
                Explore EMI Options
              </a>
            </div>
          </div>

          <div className="mnc-emi-hero-tag">
            <span />
            PAYMENT & INSTALLATION GUIDANCE
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mnc-emi-intro">
        <div
          className="mnc-emi-container mnc-emi-intro-inner"
          data-reveal
        >
          <div>
            <span className="mnc-emi-intro-label">
              ONE PROJECT. CLEAR STEPS.
            </span>
            <h2>From payment discussion to final handover.</h2>
          </div>

          <p>
            Get clarity on payment possibilities, project requirements,
            installation stages and the support options available for
            your elevator.
          </p>
        </div>
      </section>

      {/* EMI OPTIONS */}
      <section className="mnc-emi-options" id="emi-options">
        <div className="mnc-emi-container">
          <div className="mnc-emi-section-heading" data-reveal>
            <Eyebrow>PAYMENT FLEXIBILITY</Eyebrow>
            <h2>
              Explore Your <span>EMI Options</span>
            </h2>
            <p>
              Discuss the payment arrangement that best fits your project.
              Available options and terms depend on the agreed arrangement
              and applicable eligibility conditions.
            </p>
          </div>

          <div className="mnc-emi-option-grid">
            {emiOptions.map((option) => {
              const Icon = option.icon;

              return (
                <article
                  className="mnc-emi-option-card"
                  key={option.number}
                  data-reveal
                >
                  <div className="mnc-emi-option-top">
                    <div className="mnc-emi-option-icon">
                      <Icon size={25} />
                    </div>
                    <span>{option.number}</span>
                  </div>

                  <span className="mnc-emi-option-label">
                    {option.label}
                  </span>

                  <h3>{option.title}</h3>
                  <p>{option.description}</p>

                  <ul>
                    {option.points.map((point) => (
                      <li key={point}>
                        <CheckCircle2 size={16} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <Link to="/#contact" className="mnc-emi-text-link">
                    Enquire About This Option
                    <ArrowRight size={16} />
                  </Link>
                </article>
              );
            })}
          </div>

          <div className="mnc-emi-disclaimer" data-reveal>
            <Info size={19} />
            <p>
              EMI availability, interest rates, down payment, tenure,
              documentation and approval conditions may vary. Finance
              through a bank or finance partner is subject to the lender's
              terms and approval. Confirm all details before making a
              financial commitment.
            </p>
          </div>
        </div>
      </section>

      {/* PAYMENT PROCESS */}
      <section className="mnc-emi-process">
        <div className="mnc-emi-container">
          <div className="mnc-emi-section-heading" data-reveal>
            <Eyebrow>HOW IT WORKS</Eyebrow>
            <h2>
              A Clear Path To Your <span>Payment Plan</span>
            </h2>
            <p>
              Our team helps you understand the available options before
              you confirm your project.
            </p>
          </div>

          <div className="mnc-emi-process-grid">
            {paymentSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <article
                  className="mnc-emi-process-card"
                  key={step.title}
                  data-reveal
                >
                  <span className="mnc-emi-process-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="mnc-emi-process-icon">
                    <Icon size={25} />
                  </div>

                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* INSTALLATION BANNER */}
      <section className="mnc-emi-installation-banner">
        <div className="mnc-emi-installation-image">
          <img
            src="/assets/images/emi-installation/installation-overview.webp"
            alt="Elevator technicians working at an installation site"
            loading="lazy"
          />
        </div>

        <div className="mnc-emi-installation-overlay" />

        <div className="mnc-emi-container mnc-emi-installation-banner-inner">
          <div data-reveal>
            <Eyebrow>OUR INSTALLATION APPROACH</Eyebrow>
            <h2>
              Planned Carefully.
              <span> Installed Professionally.</span>
            </h2>
            <p>
              Every elevator project involves multiple stages, from
              understanding site conditions to installation, testing
              and customer handover.
            </p>
          </div>
        </div>
      </section>

      {/* INSTALLATION JOURNEY */}
      <section className="mnc-emi-installation">
        <div className="mnc-emi-container">
          <div className="mnc-emi-section-heading" data-reveal>
            <Eyebrow>INSTALLATION JOURNEY</Eyebrow>
            <h2>
              How We <span>Install Your Elevator</span>
            </h2>
            <p>
              A step by step overview of elevator installation activities.
              The exact sequence and scope may vary according to site
              conditions and approved project specifications.
            </p>
          </div>

          <div className="mnc-emi-installation-grid">
            {installationSteps.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  className="mnc-emi-installation-card"
                  key={step.number}
                  data-reveal
                >
                  <div className="mnc-emi-installation-card-top">
                    <span>{step.number}</span>
                    <div>
                      <Icon size={24} />
                    </div>
                  </div>

                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* AFTER INSTALLATION */}
      <section className="mnc-emi-support">
        <div className="mnc-emi-container">
          <div className="mnc-emi-support-layout">
            <div className="mnc-emi-support-copy" data-reveal>
              <Eyebrow>AFTER INSTALLATION</Eyebrow>

              <h2>
                Support Beyond <span>Installation</span>
              </h2>

              <p>
                Our relationship with the customer does not end at
                installation. Discuss applicable maintenance, technical
                assistance and service support arrangements with our team.
              </p>

              <Link to="/#contact" className="mnc-emi-support-link">
                Talk To Our Team
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="mnc-emi-support-grid">
              {supportItems.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    className="mnc-emi-support-card"
                    key={item.title}
                    data-reveal
                  >
                    <Icon size={24} />
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mnc-emi-cta">
        <div className="mnc-emi-cta-image">
          <img
            src="/assets/images/emi-installation/emi-cta.webp"
            alt="Premium elevator interior"
            loading="lazy"
          />
        </div>

        <div className="mnc-emi-cta-overlay" />

        <div className="mnc-emi-container mnc-emi-cta-inner">
          <div className="mnc-emi-cta-copy" data-reveal>
            <Eyebrow>LET'S DISCUSS YOUR PROJECT</Eyebrow>
            <h2>
              Planning An Elevator?
              <span> Let's Talk.</span>
            </h2>
            <p>
              Connect with MNC ELEVATOR to discuss your requirements,
              payment options and installation needs.
            </p>
          </div>

          <div className="mnc-emi-cta-actions" data-reveal>
            <Link to="/#contact" className="mnc-emi-primary-btn">
              Get A Consultation
              <ArrowUpRight size={17} />
            </Link>

            <a
              href="tel:+910000000000"
              className="mnc-emi-call-btn"
            >
              <Phone size={16} />
              Call Our Team
            </a>
          </div>
        </div>
      </section>

    </main>
  );
};

export default EmiInstallation;
