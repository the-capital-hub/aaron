
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  FaArrowRight,
  FaBuilding,
  FaUsers,
  FaAward,
  FaHardHat,
  FaLayerGroup,
  FaShieldAlt,
  FaHeadset,
  FaBullseye,
  FaGem,
  FaHandshake,
  FaCheckCircle,
  FaLightbulb,
  FaCogs,
  FaClipboardCheck,
  FaTools,
  FaCity,
  FaHospital,
  FaGraduationCap,
  FaHome,
  FaIndustry,
} from "react-icons/fa";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import "./AboutUs.css";

gsap.registerPlugin(ScrollTrigger);

const storyFeatures = [
  {
    icon: FaHardHat,
    title: "Expertise & Experience",
    description:
      "A professional approach to elevator planning, installation and service.",
  },
  {
    icon: FaLayerGroup,
    title: "Complete Solutions",
    description:
      "Support across consultation, design, installation and maintenance.",
  },
  {
    icon: FaShieldAlt,
    title: "Safety Conscious",
    description:
      "Attention to safety considerations at every stage of a project.",
  },
  {
    icon: FaHeadset,
    title: "Customer Support",
    description:
      "Responsive assistance and support built around customer requirements.",
  },
];

const foundationItems = [
  {
    icon: FaBullseye,
    title: "Our Vision",
    description:
      "To contribute to better vertical mobility through innovation, reliability and thoughtful engineering.",
  },
  {
    icon: FaLightbulb,
    title: "Our Mission",
    description:
      "To provide modern elevator solutions designed around the needs of people and buildings.",
  },
  {
    icon: FaGem,
    title: "Our Values",
    description:
      "Quality, safety, integrity, innovation and customer satisfaction guide our approach.",
  },
  {
    icon: FaHandshake,
    title: "Our Commitment",
    description:
      "To focus on dependable products, responsible execution and long term customer support.",
  },
];

const reasons = [
  "Solutions planned around individual project requirements",
  "Modern elevator technology and thoughtful design",
  "Attention to installation quality and safety",
  "Maintenance and service support",
  "Focus on dependable long term performance",
];

const industries = [
  {
    icon: FaHome,
    title: "Residential",
    subtitle: "Homes & Villas",
    image: "/images/elevators/standard-ss-elevator.png",
  },
  {
    icon: FaBuilding,
    title: "Commercial",
    subtitle: "Business Spaces",
    image: "/assets/images/clients/skyline-builders.webp",
  },
  {
    icon: FaHospital,
    title: "Healthcare",
    subtitle: "Hospitals & Clinics",
    image: "/images/elevators/standard-ss-elevator.png",
  },
  {
    icon: FaGraduationCap,
    title: "Education",
    subtitle: "Schools & Institutions",
    image: "/assets/images/clients/cmi-public-school.webp",
  },
  {
    icon: FaCity,
    title: "Infrastructure",
    subtitle: "Residential Developments",
    image: "/assets/images/clients/creo-homes.webp",
  },
  {
    icon: FaIndustry,
    title: "Industrial",
    subtitle: "Industrial Facilities",
    image: "/assets/images/clients/san-builders.webp",
  },
];

const journeyItems = [
  {
    number: "01",
    icon: FaLightbulb,
    title: "The Vision",
    description:
      "A commitment to developing practical and dependable elevator solutions.",
  },
  {
    number: "02",
    icon: FaUsers,
    title: "Building Expertise",
    description:
      "Strengthening technical capabilities and customer focused processes.",
  },
  {
    number: "03",
    icon: FaCogs,
    title: "Expanding Solutions",
    description:
      "Addressing different building requirements with suitable elevator options.",
  },
  {
    number: "04",
    icon: FaBuilding,
    title: "Project Development",
    description:
      "Working towards better mobility across diverse building environments.",
  },
  {
    number: "05",
    icon: FaAward,
    title: "Moving Forward",
    description:
      "Continuing to focus on quality, innovation and lasting relationships.",
  },
];

const qualityFeatures = [
  {
    icon: FaAward,
    title: "Quality Components",
    description:
      "A focus on suitable components and carefully selected materials.",
  },
  {
    icon: FaShieldAlt,
    title: "Safety First",
    description:
      "Safety conscious planning and attention to secure operation.",
  },
  {
    icon: FaClipboardCheck,
    title: "Quality Checks",
    description:
      "Attention to inspection and quality checks throughout the process.",
  },
  {
    icon: FaTools,
    title: "Ongoing Support",
    description:
      "Maintenance guidance and assistance for long term operation.",
  },
];

const AboutUs = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    const page = pageRef.current;

    if (!page) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      page.querySelectorAll(".about-animate").forEach((element) => {
        element.classList.add("about-animated");
      });
      return;
    }

    const ctx = gsap.context(() => {
      // Hero entrance
      const heroTimeline = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      heroTimeline
        .from(".about-hero-image img", {
          scale: 1.14,
          duration: 1.5,
        })
        .from(
          ".about-breadcrumb, .about-hero-content .about-eyebrow",
          {
            y: 18,
            opacity: 0,
            duration: 0.65,
            stagger: 0.12,
          },
          "-=1"
        )
        .from(
          ".about-hero-content h1, .about-hero-description",
          {
            y: 35,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
          },
          "-=0.55"
        )
        .from(
          ".about-hero-highlight",
          {
            y: 20,
            opacity: 0,
            duration: 0.55,
            stagger: 0.13,
          },
          "-=0.4"
        );

      // Reveal individual sections
      const revealGroups = [
        ".about-story-image",
        ".about-story-content",
        ".about-story-feature",
        ".about-foundation-card",
        ".about-choose-image",
        ".about-choose-content",
        ".about-industry-card",
        ".about-journey-heading",
        ".about-timeline-item",
        ".about-quality-image",
        ".about-quality-content",
        ".about-quality-feature",
        ".about-final-content",
      ];

      revealGroups.forEach((selector) => {
        gsap.from(selector, {
          y: 35,
          opacity: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: selector,
            start: "top 88%",
            once: true,
          },
        });
      });

      // Image reveal
      gsap.utils.toArray(".about-image-frame").forEach((frame) => {
        const image = frame.querySelector("img");

        if (!image) return;

        gsap.from(image, {
          scale: 1.15,
          duration: 1.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: frame,
            start: "top 85%",
            once: true,
          },
        });
      });

      // Timeline line animation
      gsap.from(".about-timeline-line", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".about-timeline",
          start: "top 80%",
          once: true,
        },
      });

      // Final CTA image movement
      gsap.from(".about-final-image img", {
        scale: 1.12,
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".about-final-cta",
          start: "top 90%",
          once: true,
        },
      });
    }, page);

    return () => ctx.revert();
  }, []);

  return (
    <main className="mnc-about" ref={pageRef}>

      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-image" aria-hidden="true">
          <img
            src="/images/home/elevator-poster.png"
            alt=""
            fetchPriority="high"
          />
        </div>

        <div className="about-hero-shade" aria-hidden="true" />

        <div className="about-container about-hero-container">
          <div className="about-hero-content">
            <div className="about-breadcrumb">
              <a href="/">Home</a>
              <span>/</span>
              <span>About Us</span>
            </div>

            <div className="about-eyebrow">
              <Eyebrow>GET TO KNOW US</Eyebrow>
            </div>

            <h1>
              About <span>MNC ELEVATOR</span>
            </h1>

            <p className="about-hero-description">
              Elevating everyday experiences through thoughtfully
              designed elevator solutions that bring together
              engineering, safety and modern vertical mobility.
            </p>

            <div className="about-hero-highlights">
              <div className="about-hero-highlight">
                <FaBuilding />
                <div>
                  <strong>Residential</strong>
                  <span>Elevator Solutions</span>
                </div>
              </div>

              <div className="about-hero-highlight">
                <FaUsers />
                <div>
                  <strong>Customer First</strong>
                  <span>Project Approach</span>
                </div>
              </div>

              <div className="about-hero-highlight">
                <div>
                  <strong>Quality Focus</strong>
                  <span>Engineering Approach</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        
      </section>

      {/* OUR STORY */}
      <section className="about-story about-section">
        <div className="about-container about-story-grid">

          <div className="about-story-image about-image-frame">
            <img
              src="/images/elevators/standard-ss-elevator.png"
              alt="Modern elevator interior"
              loading="lazy"
              decoding="async"
            />
            <span className="about-image-accent" />
          </div>

          <div className="about-story-content">
            <Eyebrow>OUR STORY</Eyebrow>

            <h2>
              Elevating Spaces
              <span> with Engineering Excellence</span>
            </h2>

            <p>
              MNC ELEVATOR is focused on providing practical,
              dependable and modern elevator solutions for
              different types of buildings.
            </p>

            <p>
              From residential spaces to commercial and
              institutional environments, every project deserves
              careful planning, suitable technology and attention
              to the needs of the people who use it.
            </p>

            <p>
              Our approach brings together thoughtful design,
              installation, quality focused execution and
              customer support to create better vertical
              mobility experiences.
            </p>

            <a href="/products" className="about-primary-btn">
              Explore Our Solutions
              <FaArrowRight />
            </a>
          </div>

          <div className="about-story-features">
            {storyFeatures.map((item) => {
              const Icon = item.icon;

              return (
                <article className="about-story-feature" key={item.title}>
                  <div className="about-feature-icon">
                    <Icon />
                  </div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* FOUNDATION */}
      <section className="about-foundation">
        <div className="about-container">
          <div className="about-foundation-heading">
            <Eyebrow>WHAT DEFINES US</Eyebrow>
            <h2>
              The Foundation of
              <span> Everything We Do</span>
            </h2>
          </div>

          <div className="about-foundation-grid">
            {foundationItems.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  className="about-foundation-card"
                  key={item.title}
                >
                  <div className="about-foundation-icon">
                    <Icon />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="about-choose about-section">
        <div className="about-container about-choose-grid">

          <div className="about-choose-image about-image-frame">
            <img
              src="/images/elevators/standard-ss-elevator.png"
              alt="Premium elevator installation"
              loading="lazy"
              decoding="async"
            />
            <span className="about-image-accent" />
          </div>

          <div className="about-choose-content">
            <Eyebrow>WHY CHOOSE MNC ELEVATOR</Eyebrow>

            <h2>
              A Partner You Can
              <span> Rely On</span>
            </h2>

            <p>
              We combine engineering knowledge, suitable
              products and responsive service to develop elevator
              solutions around the unique requirements of every
              project.
            </p>

            <ul className="about-reasons">
              {reasons.map((reason) => (
                <li key={reason}>
                  <FaCheckCircle />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>

            <a href="/services" className="about-text-link">
              Discover Our Services
              <FaArrowRight />
            </a>
          </div>

        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="about-industries about-section">
        <div className="about-container">
          <div className="about-section-heading">
            <div>
              <Eyebrow>INDUSTRIES WE SERVE</Eyebrow>
              <h2>
                Solutions for
                <span> Every Environment</span>
              </h2>
            </div>
            <p>
              Different spaces have different mobility needs.
              We focus on understanding those requirements
              before recommending a solution.
            </p>
          </div>

          <div className="about-industries-grid">
            {industries.map((industry) => {
              const Icon = industry.icon;

              return (
                <article
                  className="about-industry-card"
                  key={industry.title}
                >
                  <img
                    src={industry.image}
                    alt={`${industry.title} environment`}
                    loading="lazy"
                    decoding="async"
                  />

                  <div className="about-industry-overlay">
                    <Icon />
                    <h3>{industry.title}</h3>
                    <span>{industry.subtitle}</span>
                  </div>

                  <span className="about-industry-arrow">
                    <FaArrowRight />
                  </span>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="about-journey about-section">
        <div className="about-container">
          <div className="about-journey-heading">
            <div>
              <Eyebrow>OUR JOURNEY</Eyebrow>
              <h2>
                Moving Forward
                <span> with Purpose</span>
              </h2>
            </div>

            <p>
              Every project is an opportunity to learn, improve
              and deliver better vertical mobility solutions.
              Our journey is guided by continuous improvement
              and customer focused thinking.
            </p>
          </div>

          <div className="about-timeline">
            <span className="about-timeline-line" />

            {journeyItems.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  className="about-timeline-item"
                  key={item.number}
                >
                  <div className="about-timeline-icon">
                    <Icon />
                  </div>

                  <span className="about-timeline-number">
                    {item.number}
                  </span>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* QUALITY */}
      <section className="about-quality about-section">
        <div className="about-container about-quality-grid">

          <div className="about-quality-image about-image-frame">
            <img
              src="/images/elevators/standard-ss-elevator.png"
              alt="Elevator engineering and quality"
              loading="lazy"
              decoding="async"
            />
            <span className="about-image-accent" />
          </div>

          <div className="about-quality-content">
            <Eyebrow>QUALITY & SAFETY</Eyebrow>

            <h2>
              Built on Quality,
              <span> Driven by Safety</span>
            </h2>

            <p>
              Every elevator solution requires careful planning,
              suitable components and responsible execution.
              We place importance on quality checks, safety
              considerations and dependable performance.
            </p>
          </div>

          <div className="about-quality-features">
            {qualityFeatures.map((item) => {
              const Icon = item.icon;

              return (
                <article className="about-quality-feature" key={item.title}>
                  <div className="about-quality-icon">
                    <Icon />
                  </div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="about-final-cta">
        <div className="about-final-image" aria-hidden="true">
          <img
            src="/images/home/elevator-poster.png"
            alt=""
            loading="lazy"
          />
        </div>

        <div className="about-final-overlay" />

        <div className="about-final-content">
          <div className="about-final-brand">
            <img
              src="/images/logo1.png"
              alt="MNC ELEVATOR"
              loading="lazy"
            />
          </div>

          <div className="about-final-copy">
            <h2>
              Let's Build Better
              <span> Vertical Mobility Solutions.</span>
            </h2>
            <p>
              Discuss your next elevator project with our team.
            </p>
          </div>

          <a href="/contact" className="about-primary-btn">
            Talk to Our Team
            <FaArrowRight />
          </a>
        </div>
      </section>

    </main>
  );
};

export default AboutUs;
