
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Settings,
  ShieldCheck,
  Layers3,
  Wrench,
  DoorOpen,
  PanelTop,
  Monitor,
  Fingerprint,
  Lightbulb,
  Cog,
  Cpu,
  Building2,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import "./TechnologyComponents.css";

const componentData = [
  {
    id: "doors",
    number: "01",
    title: "Door Collection",
    subtitle: "Elevator Door Systems",
    description:
      "Explore different elevator door designs and configurations featured in our collection.",
    image: "/images/technology/door-collection.webp",
    icon: DoorOpen,
    items: [
      "Glass Edge Door",
      "Glass Frame Door",
      "Telescopic Door",
      "SS Automatic Center Opening Door",
      "Glass Frame Half Vision Door",
    ],
  },
  {
    id: "lop-cop",
    number: "02",
    title: "LOP & COP",
    subtitle: "Lift Operating Panels",
    description:
      "Operating panels designed for elevator landing and cabin control interfaces.",
    image: "/images/technology/lop-cop.webp",
    icon: PanelTop,
    items: [
      "Landing Operating Panel",
      "Car Operating Panel",
    ],
  },
  {
    id: "displays",
    number: "03",
    title: "Displays",
    subtitle: "Display Systems",
    description:
      "Display options for elevator floor indication and user interaction.",
    image: "/images/technology/displays.webp",
    icon: Monitor,
    items: [
      "Dot Matrix Display",
      "Touch Display",
    ],
  },
  {
    id: "access-control",
    number: "04",
    title: "Access Control",
    subtitle: "Access Technologies",
    description:
      "Access control options included in the elevator component collection.",
    image: "/images/technology/access-control.webp",
    icon: Fingerprint,
    items: [
      "Fingerprint Access",
      "RFID Access",
    ],
  },
  {
    id: "accessories",
    number: "05",
    title: "Accessories",
    subtitle: "Elevator Accessories",
    description:
      "A selection of elevator accessories and supporting components.",
    image: "/images/technology/accessories.webp",
    icon: Lightbulb,
    items: [
      "Handles",
      "Lights",
      "Blowers",
      "Steel Rope",
    ],
  },
  {
    id: "motors",
    number: "06",
    title: "Motors",
    subtitle: "Elevator Motor Systems",
    description:
      "Explore the motor systems presented in the MNC ELEVATOR brochure.",
    image: "/images/technology/motors.webp",
    icon: Cog,
    items: [
      "Elevator Motor Systems",
    ],
  },
  {
    id: "controllers",
    number: "07",
    title: "Controllers",
    subtitle: "Elevator Control Systems",
    description:
      "Control system components for elevator operation and system management.",
    image: "/images/technology/controllers.webp",
    icon: Cpu,
    items: [
      "Elevator Controllers",
    ],
  },
  {
    id: "mrl-technology",
    number: "08",
    title: "MRL Technology",
    subtitle: "ARCUBE MRL",
    description:
      "Explore the ARCUBE Machine Room Less elevator technology featured in the brochure.",
    image: "/images/technology/arcube-mrl.webp",
    icon: Layers3,
    items: [
      "ARCUBE MRL System",
    ],
  },
];

const benefits = [
  {
    icon: Settings,
    title: "Reliable Technology",
    description: "Component focused solutions",
  },
  {
    icon: ShieldCheck,
    title: "Safety Focused",
    description: "Safety conscious approach",
  },
  {
    icon: Layers3,
    title: "Quality Components",
    description: "Carefully selected components",
  },
  {
    icon: Wrench,
    title: "Integrated Solutions",
    description: "Components and systems",
  },
];

const TechnologyComponents = () => {
  const pageRef = useRef(null);
  const [selectedComponent, setSelectedComponent] = useState("");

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
        `${(index % 4) * 90}ms`
      );
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleComponentSelect = (component) => {
    setSelectedComponent(component.title);

    document
      .getElementById("technology-enquiry")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = formData.get("name");
    const phone = formData.get("phone");
    const email = formData.get("email");
    const component = formData.get("component");
    const message = formData.get("message");

    const subject = encodeURIComponent(
      `Technology Enquiry: ${component}`
    );

    const body = encodeURIComponent(
      `Hello MNC ELEVATOR,

I would like to enquire about your technology and components.

Name: ${name}
Phone: ${phone}
Email: ${email}
Component: ${component}

Message:
${message}`
    );

    window.location.href =
      `mailto:info@mncelevator.com?subject=${subject}&body=${body}`;
  };

  return (
    <main className="mnc-technology-page" ref={pageRef}>

      {/* HERO SECTION */}
      <section className="mnc-tech-hero">
        <div className="mnc-tech-hero-image" />
        <div className="mnc-tech-hero-overlay" />
        <div className="mnc-tech-hero-accent" />

        <div className="mnc-tech-container mnc-tech-hero-inner">

          <div className="mnc-tech-breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <span>Technology & Components</span>
          </div>

          <div className="mnc-tech-hero-content">
            <Eyebrow>ENGINEERING THE FUTURE</Eyebrow>

            <h1>
              TECHNOLOGY &amp;
              <span>COMPONENTS</span>
            </h1>

            <p>
              Explore elevator components and technologies
              that form an important part of modern vertical
              transportation systems.
            </p>

            <div className="mnc-tech-hero-actions">
              <a href="#technology-list" className="mnc-tech-primary-btn">
                Explore Components
                <ArrowRight size={18} />
              </a>

              <a href="#technology-enquiry" className="mnc-tech-text-btn">
                Discuss Your Requirement
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>

          <div className="mnc-tech-hero-side-label">
            <span />
            <p>TECHNOLOGY THAT MOVES YOU</p>
          </div>
        </div>
      </section>

      {/* BENEFITS STRIP */}
      <section className="mnc-tech-benefits">
        <div className="mnc-tech-container mnc-tech-benefits-grid">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div className="mnc-tech-benefit" key={benefit.title}>
                <div className="mnc-tech-benefit-icon">
                  <Icon size={31} strokeWidth={1.7} />
                </div>

                <div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* COMPONENT COLLECTION */}
      <section
        className="mnc-tech-collection mnc-tech-section"
        id="technology-list"
      >
        <div className="mnc-tech-container">

          <div className="mnc-tech-section-heading" data-reveal>
            <div className="mnc-tech-heading-line" />
            <div>
              <Eyebrow>OUR TECHNOLOGY</Eyebrow>
              <h2>
                COMPONENTS &amp; <span>SYSTEMS</span>
              </h2>
              <p>
                Discover the components and technologies
                presented in the MNC ELEVATOR collection.
              </p>
            </div>
          </div>

          <div className="mnc-tech-card-grid">
            {componentData.map((component) => {
              const Icon = component.icon;

              return (
                <article
                  className="mnc-tech-card"
                  key={component.id}
                  data-reveal
                >
                  <button
                    type="button"
                    className="mnc-tech-card-image"
                    onClick={() => handleComponentSelect(component)}
                    aria-label={`Enquire about ${component.title}`}
                  >
                    <img
                      src={component.image}
                      alt={component.title}
                      loading="lazy"
                    />

                    <span className="mnc-tech-card-number">
                      {component.number}
                    </span>

                    <span className="mnc-tech-card-image-arrow">
                      <ArrowUpRight size={21} />
                    </span>
                  </button>

                  <div className="mnc-tech-card-content">

                    <div className="mnc-tech-card-title-row">
                      <div className="mnc-tech-card-icon">
                        <Icon size={21} />
                      </div>

                      <div className="mnc-tech-card-title">
                        <h3>{component.title}</h3>
                        <span>{component.subtitle}</span>
                      </div>
                    </div>

                    <p>{component.description}</p>

                    <div className="mnc-tech-card-items">
                      {component.items.slice(0, 3).map((item) => (
                        <span key={item}>{item}</span>
                      ))}

                      {component.items.length > 3 && (
                        <span>
                          +{component.items.length - 3} more
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      className="mnc-tech-card-link"
                      onClick={() => handleComponentSelect(component)}
                    >
                      Enquire About This
                      <ArrowRight size={17} />
                    </button>

                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED TECHNOLOGY */}
      <section className="mnc-tech-feature">
        <div className="mnc-tech-container mnc-tech-feature-grid">

          <div className="mnc-tech-feature-image" data-reveal>
            <img
              src="/images/technology/arcube-mrl.webp"
              alt="ARCUBE MRL elevator technology"
              loading="lazy"
            />

            <div className="mnc-tech-feature-image-label">
              <span>FEATURED TECHNOLOGY</span>
              <strong>ARCUBE MRL</strong>
            </div>
          </div>

          <div className="mnc-tech-feature-content" data-reveal>
            <Eyebrow>ADVANCED ELEVATOR SYSTEMS</Eyebrow>

            <h2>
              Explore
              <span> MRL Technology.</span>
            </h2>

            <p>
              Discover the ARCUBE Machine Room Less system
              featured in the MNC ELEVATOR brochure.
            </p>

            <ul>
              <li>
                <CheckCircle2 size={18} />
                ARCUBE MRL System
              </li>
              <li>
                <CheckCircle2 size={18} />
                Elevator Technology
              </li>
              <li>
                <CheckCircle2 size={18} />
                Component Integration
              </li>
            </ul>

            <button
              type="button"
              className="mnc-tech-primary-btn"
              onClick={() => {
                const component = componentData.find(
                  (item) => item.id === "mrl-technology"
                );
                handleComponentSelect(component);
              }}
            >
              Enquire About MRL
              <ArrowRight size={18} />
            </button>
          </div>

        </div>
      </section>

      {/* ENQUIRY SECTION */}
      <section
        className="mnc-tech-enquiry"
        id="technology-enquiry"
      >
        <div className="mnc-tech-container">

          <div className="mnc-tech-enquiry-box" data-reveal>

            <div className="mnc-tech-enquiry-info">
              <Eyebrow>LET'S CONNECT</Eyebrow>

              <h2>
                Looking For The
                <span> Right Components?</span>
              </h2>

              <p>
                Share your requirements with MNC ELEVATOR.
                Our team can discuss the component or
                technology you are interested in.
              </p>

              <div className="mnc-tech-enquiry-points">
                <div>
                  <CheckCircle2 size={18} />
                  Component Enquiries
                </div>
                <div>
                  <CheckCircle2 size={18} />
                  Product Information
                </div>
                <div>
                  <CheckCircle2 size={18} />
                  Project Discussions
                </div>
              </div>

              <div className="mnc-tech-enquiry-contact">
                <span>EMAIL OUR TEAM</span>
                <a href="mailto:info@mncelevator.com">
                  info@mncelevator.com
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </div>

            <form
              className="mnc-tech-enquiry-form"
              onSubmit={handleSubmit}
            >
              <div className="mnc-tech-form-heading">
                <span>01 / ENQUIRY FORM</span>
                <h3>Tell Us What You Need</h3>
                <p>Fill in your details and requirement.</p>
              </div>

              <div className="mnc-tech-form-group">
                <label htmlFor="tech-component">
                  Select Component <span>*</span>
                </label>

                <select
                  id="tech-component"
                  name="component"
                  value={selectedComponent}
                  onChange={(event) =>
                    setSelectedComponent(event.target.value)
                  }
                  required
                >
                  <option value="">Choose a component</option>

                  {componentData.map((component) => (
                    <option
                      value={component.title}
                      key={component.id}
                    >
                      {component.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mnc-tech-form-row">
                <div className="mnc-tech-form-group">
                  <label htmlFor="tech-name">
                    Your Name <span>*</span>
                  </label>
                  <input
                    type="text"
                    id="tech-name"
                    name="name"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="mnc-tech-form-group">
                  <label htmlFor="tech-phone">
                    Phone Number <span>*</span>
                  </label>
                  <input
                    type="tel"
                    id="tech-phone"
                    name="phone"
                    placeholder="Enter phone number"
                    pattern="[0-9+\s()-]{8,18}"
                    required
                  />
                </div>
              </div>

              <div className="mnc-tech-form-group">
                <label htmlFor="tech-email">
                  Email Address
                </label>
                <input
                  type="email"
                  id="tech-email"
                  name="email"
                  placeholder="Enter your email"
                />
              </div>

              <div className="mnc-tech-form-group">
                <label htmlFor="tech-message">
                  Your Requirement
                </label>
                <textarea
                  id="tech-message"
                  name="message"
                  rows="4"
                  placeholder="Tell us about your requirement..."
                />
              </div>

              <button
                type="submit"
                className="mnc-tech-submit-btn"
              >
                Send Enquiry
                <ArrowRight size={18} />
              </button>

              <small>
                Submitting opens your email application with
                the enquiry details prepared.
              </small>
            </form>

          </div>
        </div>
      </section>

    </main>
  );
};

export default TechnologyComponents;
