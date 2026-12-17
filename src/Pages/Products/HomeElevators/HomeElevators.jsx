
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  FaArrowRight,
  FaCheck,
  FaHome,
  FaShieldAlt,
  FaCogs,
  FaBuilding,
  FaPalette,
  FaTools,
  FaPhoneAlt,
  FaPlus,
  FaMinus,
  FaRegLightbulb,
  FaExpandArrowsAlt,
  FaLayerGroup,
  FaHeadset,
} from "react-icons/fa";

import Eyebrow from "../../../components/Eyebrow/Eyebrow";
import "./HomeElevators.css";

gsap.registerPlugin(ScrollTrigger);

const heroImage = "/images/elevators/standard-ss-elevator.png";

const features = [
  {
    icon: FaHome,
    title: "Designed for Homes",
    description:
      "Elevator solutions planned around residential spaces and everyday movement.",
  },
  {
    icon: FaShieldAlt,
    title: "Safety Conscious",
    description:
      "Safety features and configurations considered according to project requirements.",
  },
  {
    icon: FaPalette,
    title: "Interior Choices",
    description:
      "Explore different finishes and interior styles to complement your home.",
  },
  {
    icon: FaCogs,
    title: "Project Based Design",
    description:
      "Configurations planned around the building layout and available space.",
  },
];

const applications = [
  {
    number: "01",
    title: "Private Residences",
    description:
      "Convenient vertical movement across multiple floors in private homes.",
    icon: FaHome,
  },
  {
    number: "02",
    title: "Luxury Homes",
    description:
      "Elevator interiors that complement premium residential architecture.",
    icon: FaPalette,
  },
  {
    number: "03",
    title: "Multi Storey Homes",
    description:
      "Residential elevator solutions for buildings with multiple levels.",
    icon: FaBuilding,
  },
];

const designOptions = [
  {
    title: "Stainless Steel",
    description:
      "A clean and contemporary finish for residential elevator interiors.",
    image: "/images/elevators/standard-ss-elevator.png",
  },
  {
    title: "Glass Inspired Design",
    description:
      "Explore visually open design concepts for suitable residential spaces.",
    image: "/images/elevators/standard-ss-elevator.png",
  },
  {
    title: "Custom Interiors",
    description:
      "Discuss interior finishes and design preferences for your project.",
    image: "/images/elevators/standard-ss-elevator.png",
  },
];

const faqs = [
  {
    question: "What is a home elevator?",
    answer:
      "A home elevator is a vertical transportation solution designed for residential buildings to help people move conveniently between floors.",
  },
  {
    question: "Can a home elevator be planned for an existing house?",
    answer:
      "Possibly. The feasibility depends on the building structure, available space, floor layout and technical requirements. A site assessment is recommended.",
  },
  {
    question: "Can I choose the interior design?",
    answer:
      "Interior finishes and design options can be discussed according to the selected elevator configuration and project requirements.",
  },
  {
    question: "How do I know which elevator is suitable?",
    answer:
      "The suitable solution depends on the building layout, number of floors, available space, intended usage and other project requirements.",
  },
  {
    question: "How can I request a quotation?",
    answer:
      "Contact the MNC ELEVATOR team with your building details and requirements to discuss the next steps for a project quotation.",
  },
];

const HomeElevators = () => {
  const pageRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const heroTimeline = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      heroTimeline
        .from(".home-elevator-breadcrumb", {
          y: 18,
          opacity: 0,
          duration: 0.6,
        })
        .from(
          ".home-elevator-hero-content",
          {
            y: 40,
            opacity: 0,
            duration: 0.9,
          },
          "-=0.25"
        )
        .from(
          ".home-elevator-hero-points > div",
          {
            y: 20,
            opacity: 0,
            stagger: 0.12,
            duration: 0.55,
          },
          "-=0.4"
        );

      const revealItems = [
        ".home-elevator-intro-image",
        ".home-elevator-intro-content",
        ".home-feature-card",
        ".home-application-card",
        ".home-design-heading",
        ".home-design-card",
        ".home-process-heading",
        ".home-process-step",
        ".home-faq-heading",
        ".home-faq-item",
        ".home-elevator-cta-content",
      ];

      revealItems.forEach((selector) => {
        gsap.from(selector, {
          y: 35,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: selector,
            start: "top 88%",
            once: true,
          },
        });
      });

      gsap.from(".home-elevator-intro-image img", {
        scale: 1.15,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".home-elevator-intro-image",
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".home-elevator-hero-image", {
        scale: 1.12,
        duration: 1.4,
        ease: "power2.out",
      });
    }, page);

    return () => ctx.revert();
  }, []);

  return (
    <main className="mnc-home-elevator" ref={pageRef}>
      {/* HERO */}
      <section className="home-elevator-hero">
        <div className="home-elevator-hero-image" />
        <div className="home-elevator-hero-overlay" />

        <div className="home-elevator-container home-elevator-hero-inner">
          <div className="home-elevator-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/products">Products</Link>
            <span>/</span>
            <span>Home Elevators</span>
          </div>

          <div className="home-elevator-hero-content">
            <Eyebrow>RESIDENTIAL ELEVATOR SOLUTIONS</Eyebrow>

            <h1>
              Home Elevators
              <span> Designed Around Your Lifestyle.</span>
            </h1>

            <p>
              Discover residential elevator solutions that bring
              convenience, thoughtful design and comfortable movement
              to your home.
            </p>

            <div className="home-elevator-hero-points">
              <div>
                <FaHome />
                <span>Residential Design</span>
              </div>
              <div>
                <FaShieldAlt />
                <span>Safety Conscious</span>
              </div>
              <div>
                <FaPalette />
                <span>Interior Choices</span>
              </div>
            </div>

            <div className="home-elevator-hero-actions">
              <Link to="/contact" className="home-elevator-primary-btn">
                Enquire Now <FaArrowRight />
              </Link>

              <a href="#home-elevator-overview" className="home-elevator-text-btn">
                Discover More <FaArrowRight />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section
        className="home-elevator-intro"
        id="home-elevator-overview"
      >
        <div className="home-elevator-container home-elevator-intro-grid">
          <div className="home-elevator-intro-image">
            <img
              src={heroImage}
              alt="Residential elevator interior"
              loading="lazy"
            />
            <div className="home-elevator-image-label">
              <FaHome />
              <span>Residential Elevator Solutions</span>
            </div>
          </div>

          <div className="home-elevator-intro-content">
            <Eyebrow>ABOUT HOME ELEVATORS</Eyebrow>

            <h2>
              Make Every Floor
              <span> Feel Within Reach.</span>
            </h2>

            <p>
              A home elevator can make everyday movement between
              floors more convenient while complementing the design
              of your residential space.
            </p>

            <p>
              MNC ELEVATOR offers residential elevator solutions
              planned around individual building layouts, usage
              requirements and interior preferences.
            </p>

            <div className="home-elevator-check-list">
              <div><FaCheck /> Residential applications</div>
              <div><FaCheck /> Project specific planning</div>
              <div><FaCheck /> Interior design choices</div>
              <div><FaCheck /> Consultation and support</div>
            </div>

            <Link to="/contact" className="home-elevator-primary-btn">
              Discuss Your Project <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="home-elevator-features">
        <div className="home-elevator-container">
          <div className="home-elevator-section-heading">
            <Eyebrow>WHY CONSIDER A HOME ELEVATOR</Eyebrow>
            <h2>
              Designed for the Way
              <span> You Live.</span>
            </h2>
            <p>
              Thoughtful residential elevator solutions for
              different lifestyles and building requirements.
            </p>
          </div>

          <div className="home-elevator-feature-grid">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <article className="home-feature-card" key={feature.title}>
                  <div className="home-feature-number">
                    0{index + 1}
                  </div>
                  <div className="home-feature-icon">
                    <Icon />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                  <span className="home-feature-line" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* APPLICATIONS */}
      <section className="home-elevator-applications">
        <div className="home-elevator-container">
          <div className="home-elevator-section-heading">
            <Eyebrow>WHERE THEY FIT</Eyebrow>
            <h2>
              Home Elevator
              <span> Applications.</span>
            </h2>
            <p>
              Explore residential settings where a home elevator
              may be considered.
            </p>
          </div>

          <div className="home-application-grid">
            {applications.map((item) => {
              const Icon = item.icon;

              return (
                <article className="home-application-card" key={item.number}>
                  <span className="home-application-number">
                    {item.number}
                  </span>
                  <div className="home-application-icon">
                    <Icon />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <Link to="/contact">
                    Discuss Application <FaArrowRight />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* DESIGN OPTIONS */}
      <section className="home-elevator-design">
        <div className="home-elevator-container">
          <div className="home-design-heading">
            <Eyebrow>DESIGN POSSIBILITIES</Eyebrow>
            <h2>
              A Look That Complements
              <span> Your Home.</span>
            </h2>
            <p>
              Explore finish and interior possibilities for your
              residential elevator project.
            </p>
          </div>

          <div className="home-design-grid">
            {designOptions.map((item, index) => (
              <article className="home-design-card" key={item.title}>
                <div className="home-design-image">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                  />
                  <span>0{index + 1}</span>
                </div>

                <div className="home-design-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <Link to="/contact">
                    Explore Options <FaArrowRight />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="home-elevator-process">
        <div className="home-elevator-container">
          <div className="home-process-heading">
            <Eyebrow>HOW WE WORK</Eyebrow>
            <h2>
              From First Discussion
              <span> to Your Project.</span>
            </h2>
          </div>

          <div className="home-process-grid">
            {[
              {
                icon: FaHeadset,
                title: "Consultation",
                text: "Discuss your building and elevator requirements.",
              },
              {
                icon: FaRegLightbulb,
                title: "Planning",
                text: "Explore a suitable solution based on project needs.",
              },
              {
                icon: FaCogs,
                title: "Installation",
                text: "Coordinate the installation according to the approved plan.",
              },
              {
                icon: FaTools,
                title: "Support",
                text: "Discuss ongoing service and maintenance requirements.",
              },
            ].map((step, index) => {
              const Icon = step.icon;

              return (
                <div className="home-process-step" key={step.title}>
                  <div className="home-process-icon">
                    <Icon />
                  </div>
                  <span>STEP 0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="home-elevator-faq">
        <div className="home-elevator-container home-faq-layout">
          <div className="home-faq-heading">
            <Eyebrow>COMMON QUESTIONS</Eyebrow>
            <h2>
              Everything About
              <span> Home Elevators.</span>
            </h2>
            <p>
              Have questions about planning a home elevator?
              Find answers to some common questions here.
            </p>

            <Link to="/contact" className="home-elevator-primary-btn">
              Ask Our Team <FaArrowRight />
            </Link>
          </div>

          <div className="home-faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <article className="home-faq-item" key={faq.question}>
                  <button
                    type="button"
                    className="home-faq-question"
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <FaMinus /> : <FaPlus />}
                  </button>

                  <div
                    className={`home-faq-answer ${
                      isOpen ? "open" : ""
                    }`}
                  >
                    <p>{faq.answer}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* RELATED PRODUCTS */}
      <section className="home-elevator-related">
        <div className="home-elevator-container">
          <div className="home-related-heading">
            <div>
              <Eyebrow>EXPLORE MORE</Eyebrow>
              <h2>
                Other Elevator
                <span> Solutions.</span>
              </h2>
            </div>

            <Link to="/products">
              All Products <FaArrowRight />
            </Link>
          </div>

          <div className="home-related-grid">
            {[
              {
                title: "Passenger Elevators",
                path: "/products/passenger-elevators",
              },
              {
                title: "Glass Elevators",
                path: "/products/glass-elevators",
              },
              {
                title: "Capsule Elevators",
                path: "/products/capsule-elevators",
              },
            ].map((item) => (
              <Link
                to={item.path}
                className="home-related-card"
                key={item.path}
              >
                <span>{item.title}</span>
                <FaArrowRight />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="home-elevator-cta">
        <div className="home-elevator-cta-overlay" />

        <div className="home-elevator-container home-elevator-cta-inner">
          <div className="home-elevator-cta-content">
            <Eyebrow>LET'S PLAN YOUR HOME ELEVATOR</Eyebrow>
            <h2>
              Your Home.
              <span> Your Comfort. Your Elevator.</span>
            </h2>
            <p>
              Connect with MNC ELEVATOR to discuss your residential
              elevator requirements and explore suitable solutions.
            </p>
          </div>

          <Link to="/contact" className="home-elevator-primary-btn">
            <FaPhoneAlt /> Get in Touch <FaArrowRight />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default HomeElevators;
