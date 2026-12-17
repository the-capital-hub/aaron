
import React, { useLayoutEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  FaArrowRight,
  FaCheckCircle,
  FaPhoneAlt,
  FaPlus,
  FaMinus
} from "react-icons/fa";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import { servicesData } from "./servicesData";

import "./ServiceDetails.css";

gsap.registerPlugin(ScrollTrigger);

const ServiceDetails = ({ serviceKey }) => {
  const { serviceSlug } = useParams();

  const pageRef = useRef(null);

  const currentServiceKey = serviceKey || serviceSlug;
  const service = servicesData[currentServiceKey];

  const [activeFaq, setActiveFaq] = useState(0);

  /* =====================================
     GSAP ANIMATIONS
  ===================================== */

  useLayoutEffect(() => {
    if (!service || !pageRef.current) return;

    const page = pageRef.current;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    const ctx = gsap.context(() => {

      // HERO ANIMATION
      const heroTimeline = gsap.timeline({
        defaults: {
          ease: "power3.out"
        }
      });

      heroTimeline
        .from(".mnc-detail-hero-image", {
          scale: 1.08,
          duration: 1.2
        })
        .from(
          ".mnc-detail-breadcrumb",
          {
            y: 15,
            opacity: 0,
            duration: 0.5
          },
          "-=0.8"
        )
        .from(
          ".mnc-detail-hero-copy > *",
          {
            y: 28,
            opacity: 0,
            duration: 0.65,
            stagger: 0.12
          },
          "-=0.4"
        );

      // OVERVIEW IMAGE
      gsap.from(".mnc-detail-overview-image", {
        x: -45,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".mnc-detail-overview",
          start: "top 85%",
          once: true
        }
      });

      // OVERVIEW CONTENT
      gsap.from(".mnc-detail-overview-content > *", {
        y: 25,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".mnc-detail-overview-content",
          start: "top 85%",
          once: true
        }
      });

      // FEATURE CARDS
      gsap.from(".mnc-detail-feature-card", {
        y: 35,
        opacity: 0,
        duration: 0.7,
        stagger: 0.13,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".mnc-detail-feature-grid",
          start: "top 85%",
          once: true
        }
      });

      // PROCESS HEADING
      gsap.from(".mnc-detail-process-heading > *", {
        y: 25,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        scrollTrigger: {
          trigger: ".mnc-detail-process",
          start: "top 85%",
          once: true
        }
      });

      // PROCESS STEPS
      gsap.from(".mnc-detail-process-step", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.13,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".mnc-detail-process-grid",
          start: "top 85%",
          once: true
        }
      });

      // BENEFITS
      gsap.from(".mnc-detail-benefit-item", {
        x: -25,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        scrollTrigger: {
          trigger: ".mnc-detail-benefits",
          start: "top 85%",
          once: true
        }
      });

      // ENQUIRY CARD
      gsap.from(".mnc-detail-enquiry", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".mnc-detail-enquiry",
          start: "top 85%",
          once: true
        }
      });

      // FAQ
      gsap.from(".mnc-detail-faq-item", {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        scrollTrigger: {
          trigger: ".mnc-detail-faq-list",
          start: "top 85%",
          once: true
        }
      });

      // FAQ IMAGE
      gsap.from(".mnc-detail-faq-image", {
        x: 30,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".mnc-detail-faq-image",
          start: "top 85%",
          once: true
        }
      });

      // FINAL CTA
      gsap.from(".mnc-detail-cta-card", {
        y: 30,
        opacity: 0,
        scale: 0.98,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".mnc-detail-final-cta",
          start: "top 90%",
          once: true
        }
      });

    }, page);

    return () => {
      ctx.revert();
    };

  }, [service]);

  /* =====================================
     SERVICE NOT FOUND
  ===================================== */

  if (!service) {
    return (
      <main className="mnc-service-not-found">
        <h1>Service Not Found</h1>

        <p>
          Sorry, this service page is currently unavailable.
        </p>

        <Link to="/services">
          Back to All Services <FaArrowRight />
        </Link>
      </main>
    );
  }

  /* =====================================
     MAIN PAGE
  ===================================== */

  return (
    <main
      className="mnc-service-detail-page"
      ref={pageRef}
    >

      {/* HERO SECTION */}

      <section className="mnc-detail-hero">

        <div
          className="mnc-detail-hero-image"
          style={{
            backgroundImage: `url("${service.heroImage}")`
          }}
        />

        <div className="mnc-detail-hero-overlay" />
        <div className="mnc-detail-hero-shape" />

        <div className="mnc-detail-container mnc-detail-hero-inner">

          <div className="mnc-detail-breadcrumb">

            <Link to="/">Home</Link>

            <span>/</span>

            <Link to="/services">Services</Link>

            <span>/</span>

            <span>{service.name}</span>

          </div>

          <div className="mnc-detail-hero-copy">

            <Eyebrow>OUR SERVICE</Eyebrow>

            <h1>
              {service.heroTitle}
              <span>{service.heroHighlight}</span>
            </h1>

            <p className="mnc-detail-hero-lead">
              {service.heroDescription}
            </p>

            <p className="mnc-detail-hero-description">
              {service.heroText}
            </p>

            <div className="mnc-detail-hero-actions">

              <Link
                to="/contact"
                className="mnc-detail-btn mnc-detail-btn-primary"
              >
                Enquire Now <FaArrowRight />
              </Link>

              <Link
                to="/contact"
                className="mnc-detail-btn mnc-detail-btn-outline"
              >
                Discuss Your Requirement <FaArrowRight />
              </Link>

            </div>

            <div className="mnc-detail-highlights">

              <div>
                <FaCheckCircle />
                <span>Safety Focused</span>
              </div>

              <div>
                <FaCheckCircle />
                <span>Professional Support</span>
              </div>

              <div>
                <FaCheckCircle />
                <span>Planned Approach</span>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* SERVICE OVERVIEW */}

      <section className="mnc-detail-overview">

        <div className="mnc-detail-container mnc-detail-overview-grid">

          <div className="mnc-detail-overview-image">

            <img
              src={service.overviewImage}
              alt={service.overviewTitle}
            />

            <span />

          </div>

          <div className="mnc-detail-overview-content">

            <Eyebrow>SERVICE OVERVIEW</Eyebrow>

            <h2>{service.overviewTitle}</h2>

            <p>{service.overview}</p>

            <div className="mnc-detail-overview-points">

              {service.overviewPoints?.map((point) => (

                <div key={point}>
                  <FaCheckCircle />
                  <span>{point}</span>
                </div>

              ))}

            </div>

          </div>

        </div>

      </section>


      {/* SERVICE FEATURES */}

      <section className="mnc-detail-features">

        <div className="mnc-detail-container">

          <div className="mnc-detail-section-title">

            <div>
              <Eyebrow>SERVICE FEATURES</Eyebrow>

              <h2>
                Key {service.shortName} Features
              </h2>
            </div>

          </div>

          <div className="mnc-detail-feature-grid">

            {service.features?.map((feature) => {

              const Icon = feature.icon;

              return (

                <article
                  className="mnc-detail-feature-card"
                  key={feature.title}
                >

                  <div className="mnc-detail-feature-icon">
                    <Icon />
                  </div>

                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>

                </article>

              );

            })}

          </div>

        </div>

      </section>


      {/* SERVICE PROCESS */}

      <section className="mnc-detail-process">

        <div className="mnc-detail-process-bg" />

        <div className="mnc-detail-container">

          <div className="mnc-detail-process-heading">

            <Eyebrow>HOW WE WORK</Eyebrow>

            <h2>{service.processTitle}</h2>

            <p>{service.processSubtitle}</p>

          </div>

          <div className="mnc-detail-process-grid">

            {service.process?.map((step, index) => {

              const Icon = step.icon;

              return (

                <div
                  className="mnc-detail-process-step"
                  key={step.title}
                >

                  <div className="mnc-detail-process-icon">
                    <Icon />
                  </div>

                  <span className="mnc-detail-step-number">
                    {String(index + 1).padStart(2, "0")}.
                  </span>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>

                  {index !== service.process.length - 1 && (

                    <FaArrowRight className="mnc-detail-process-arrow" />

                  )}

                </div>

              );

            })}

          </div>

        </div>

      </section>


      {/* BENEFITS AND ENQUIRY */}

      <section className="mnc-detail-benefits-section">

        <div className="mnc-detail-container mnc-detail-benefits-grid">

          <div className="mnc-detail-benefits">

            <Eyebrow>WHY MNC ELEVATOR</Eyebrow>

            <h2>
              Benefits of Choosing MNC ELEVATOR
            </h2>

            <div className="mnc-detail-benefit-list">

              {service.benefits?.map((benefit) => {

                const Icon = benefit.icon;

                return (

                  <div
                    className="mnc-detail-benefit-item"
                    key={benefit.title}
                  >

                    <div className="mnc-detail-benefit-icon">
                      <Icon />
                    </div>

                    <div>

                      <h3>{benefit.title}</h3>

                      <p>{benefit.description}</p>

                    </div>

                  </div>

                );

              })}

            </div>

          </div>


          <div className="mnc-detail-enquiry">

            <Eyebrow>GET IN TOUCH</Eyebrow>

            <h2>Request a Service Enquiry</h2>

            <p>
              Share your project details with our team to discuss
              the right service support.
            </p>

            <Link
              to="/contact"
              className="mnc-detail-enquiry-link"
            >
              Continue to Contact Page <FaArrowRight />
            </Link>

            <div className="mnc-detail-enquiry-note">

              <FaPhoneAlt />

              <span>
                Have a question? Contact our team about your requirements.
              </span>

            </div>

          </div>

        </div>

      </section>


      {/* FAQ SECTION */}

      <section className="mnc-detail-faq-section">

        <div className="mnc-detail-container">

          <div className="mnc-detail-section-title">

            <div>
              <Eyebrow>COMMON QUESTIONS</Eyebrow>

              <h2>Frequently Asked Questions</h2>
            </div>

          </div>

          <div className="mnc-detail-faq-layout">

            <div className="mnc-detail-faq-list">

              {service.faqs?.map((faq, index) => {

                const isOpen = activeFaq === index;

                return (

                  <div
                    className={`mnc-detail-faq-item ${isOpen ? "active" : ""}`}
                    key={faq.question}
                  >

                    <button
                      type="button"
                      className="mnc-detail-faq-question"
                      onClick={() =>
                        setActiveFaq(isOpen ? -1 : index)
                      }
                      aria-expanded={isOpen}
                    >

                      <span>{faq.question}</span>

                      {isOpen ? <FaMinus /> : <FaPlus />}

                    </button>

                    {isOpen && (

                      <div className="mnc-detail-faq-answer">

                        <p>{faq.answer}</p>

                      </div>

                    )}

                  </div>

                );

              })}

            </div>


            <div className="mnc-detail-faq-image">

              <img
                src={service.overviewImage}
                alt={service.name}
              />

            </div>

          </div>

        </div>

      </section>


      {/* FINAL CTA */}

      <section className="mnc-detail-final-cta">

        <div className="mnc-detail-container">

          <div className="mnc-detail-cta-card">

            <div className="mnc-detail-cta-content">

              <Eyebrow>GET IN TOUCH</Eyebrow>

              <h2>{service.ctaTitle}</h2>

              <p>{service.ctaText}</p>

            </div>

            <div className="mnc-detail-cta-actions">

              <Link
                to="/contact"
                className="mnc-detail-btn mnc-detail-btn-outline"
              >
                <FaPhoneAlt /> Contact Us
              </Link>

              <Link
                to="/contact"
                className="mnc-detail-btn mnc-detail-btn-primary"
              >
                Enquire Now <FaArrowRight />
              </Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
};

export default ServiceDetails;
