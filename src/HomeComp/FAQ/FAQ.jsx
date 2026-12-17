
import React, { useEffect, useId, useRef, useState } from "react";

import {
  ArrowRight,
  Headset,
  BadgeCheck,
  Plus,
  Minus,
  ThumbsUp,
  ThumbsDown,
  Grid2X2,
  Tag,
  House,
  Building2,
  Layers,
  Wrench,
} from "lucide-react";

import "./FAQ.css";
import Eyebrow from "../../components/Eyebrow/Eyebrow";

const categories = [
  { name: "All Questions", icon: Grid2X2 },
  { name: "Overview & Pricing", icon: Tag },
  { name: "Home & Residential", icon: House },
  { name: "Commercial & Hospital", icon: Building2 },
  { name: "Technology & Types", icon: Layers },
  { name: "Installation & Service", icon: Wrench },
];

const faqData = [
  {
    question: "What types of elevators does MNC ELEVATOR offer?",
    answer:
      "We offer different elevator solutions, including home elevators, passenger elevators, glass elevators, capsule elevators, hospital elevators, goods elevators and specialized elevator systems. Availability depends on project requirements.",
    category: "Technology & Types",
  },
  {
    question: "Can you install a home elevator in an existing house?",
    answer:
      "Yes, home elevator installation can be considered for existing properties, depending on available space, building structure and technical feasibility. A site assessment helps determine the suitable solution.",
    category: "Home & Residential",
  },
  {
    question: "How much does a home elevator cost?",
    answer:
      "The cost depends on the number of floors, passenger capacity, elevator technology, cabin design, installation requirements and customization. Contact our team for a quotation based on your project.",
    category: "Overview & Pricing",
  },
  {
    question: "How long does elevator installation take?",
    answer:
      "Installation time depends on the elevator model, building readiness, site conditions and project specifications. Our team can provide an estimated timeline after evaluating the site.",
    category: "Installation & Service",
  },
  {
    question: "Does MNC ELEVATOR provide maintenance services?",
    answer:
      "Elevator maintenance and Annual Maintenance Contract services can be discussed based on the elevator model and applicable service agreement. Contact our team for service details.",
    category: "Installation & Service",
  },
  {
    question: "Can I customize my elevator cabin?",
    answer:
      "Yes, customization options may include cabin materials, finishes, lighting, flooring, mirrors and other interior elements, depending on the selected elevator model.",
    category: "Home & Residential",
  },
  {
    question: "Do you provide elevators for hospitals?",
    answer:
      "We offer elevator solutions that can be configured for hospitals and healthcare facilities. The suitable configuration depends on passenger capacity, stretcher requirements and building specifications.",
    category: "Commercial & Hospital",
  },
  {
    question: "How can I book a site visit?",
    answer:
      "You can contact our team through the website enquiry form or WhatsApp to discuss your requirements and arrange a site assessment.",
    category: "Installation & Service",
  },
];

const ClientFAQItem = ({
  faq,
  index,
  isOpen,
  onToggle,
  feedback,
  onFeedback,
  panelId,
}) => {
  return (
    <article
      className={`aaron-faq-item faq-card-reveal ${
        isOpen ? "open" : ""
      }`}
    >
      <button
        type="button"
        className="aaron-faq-question"
        id={`${panelId}-trigger`}
        aria-expanded={isOpen}
        aria-controls={`${panelId}-panel`}
        onClick={onToggle}
      >
        <span className="aaron-faq-number" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>

        <span className="aaron-faq-question-text">
          {faq.question}
        </span>

        <span className="aaron-faq-toggle" aria-hidden="true">
          {isOpen ? <Minus size={19} /> : <Plus size={19} />}
        </span>
      </button>

      <div
        id={`${panelId}-panel`}
        className={`aaron-faq-answer ${isOpen ? "show" : ""}`}
        role="region"
        aria-labelledby={`${panelId}-trigger`}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="aaron-faq-answer-inner">
          <p>{faq.answer}</p>

          {isOpen && (
            <div className="aaron-faq-feedback">
              <strong>Was this answer helpful?</strong>

              <div className="aaron-faq-feedback-actions">
                <button
                  type="button"
                  className={feedback === "yes" ? "selected" : ""}
                  aria-pressed={feedback === "yes"}
                  onClick={() => onFeedback("yes")}
                >
                  <ThumbsUp size={16} />
                  Yes
                </button>

                <button
                  type="button"
                  className={feedback === "no" ? "selected" : ""}
                  aria-pressed={feedback === "no"}
                  onClick={() => onFeedback("no")}
                >
                  <ThumbsDown size={16} />
                  No
                </button>
              </div>

              {feedback && (
                <span className="aaron-faq-thanks" role="status">
                  Thanks for sharing your selection.
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

const FAQ = () => {
  const sectionRef = useRef(null);
  const idPrefix = useId();

  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All Questions");
  const [activeQuestion, setActiveQuestion] = useState(0);
  const [feedback, setFeedback] = useState({});

  // Scroll reveal with browser fallback
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      prefersReducedMotion ||
      !("IntersectionObserver" in window)
    ) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(section);
        }
      },
      {
        threshold: 0.12,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  // Filter questions
  const filteredFAQs =
    activeCategory === "All Questions"
      ? faqData
      : faqData.filter(
          (faq) => faq.category === activeCategory
        );

  // Category selection
  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setActiveQuestion(0);
  };

  // Accordion
  const handleAccordion = (index) => {
    setActiveQuestion((previous) =>
      previous === index ? null : index
    );
  };

  // Local feedback selection
  const handleFeedback = (question, value) => {
    setFeedback((previous) => ({
      ...previous,
      [question]: value,
    }));
  };

  return (
    <section
      className={`aaron-faq-section ${
        isVisible ? "is-visible" : ""
      }`}
      id="faq"
      ref={sectionRef}
      aria-labelledby="faq-main-title"
    >
      {/* Decorative background */}
      <div
        className="aaron-faq-decoration aaron-faq-decoration-one"
        aria-hidden="true"
      />

      <div
        className="aaron-faq-decoration aaron-faq-decoration-two"
        aria-hidden="true"
      />

      <div className="aaron-faq-container">
        {/* Heading */}
        <div className="aaron-faq-heading faq-reveal">
          <Eyebrow>HAVE QUESTIONS?</Eyebrow>

          <h2 id="faq-main-title">
            Frequently Asked Questions <span>(FAQ)</span>
          </h2>

          <p>
            Find answers about MNC ELEVATOR solutions,
            installation, pricing, maintenance and customer support.
          </p>
        </div>

        {/* Categories */}
        <div
          className="aaron-faq-categories faq-reveal"
          aria-label="Filter frequently asked questions"
        >
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.name;

            return (
              <button
                key={category.name}
                type="button"
                className={`aaron-faq-category ${
                  isActive ? "active" : ""
                }`}
                onClick={() =>
                  handleCategoryChange(category.name)
                }
                aria-pressed={isActive}
              >
                <Icon size={18} strokeWidth={2} aria-hidden="true" />
                <span>{category.name}</span>
              </button>
            );
          })}
        </div>

        {/* Main content */}
        <div className="aaron-faq-layout faq-reveal">
          {/* FAQ list */}
          <div className="aaron-faq-list">
            {filteredFAQs.map((faq, index) => {
              const isOpen = activeQuestion === index;
              const panelId = `${idPrefix}-faq-${index}`;

              return (
                <ClientFAQItem
                  key={faq.question}
                  faq={faq}
                  index={index}
                  isOpen={isOpen}
                  onToggle={() => handleAccordion(index)}
                  feedback={feedback[faq.question]}
                  onFeedback={(value) =>
                    handleFeedback(faq.question, value)
                  }
                  panelId={panelId}
                />
              );
            })}
          </div>

          {/* Right sidebar */}
          <aside className="aaron-faq-sidebar">
            {/* Engineer support card */}
            <div className="aaron-faq-support-card">
              <div className="aaron-faq-support-content">
                <div className="aaron-faq-support-icon">
                  <Headset size={29} aria-hidden="true" />
                </div>

                <h3>Still have a technical query?</h3>

                <p>
                  Get guidance from our elevator support team
                  for your project requirements.
                </p>

                <a
                  href="https://wa.me/917592056788?text=Hello%20MNC%20ELEVATOR%2C%20I%20have%20a%20technical%20query."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aaron-faq-whatsapp"
                  aria-label="Chat with MNC ELEVATOR on WhatsApp"
                >
                  <span>Chat on WhatsApp</span>
                  <ArrowRight size={19} aria-hidden="true" />
                </a>
              </div>

              <div
                className="aaron-faq-support-visual"
                aria-hidden="true"
              >
                <img
                  src="/assets/images/faq/engineer-support.webp"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              </div>
            </div>

            {/* Custom solution card */}
            <div className="aaron-faq-custom-card">
              <div className="aaron-faq-custom-icon">
                <BadgeCheck size={36} aria-hidden="true" />
              </div>

              <div className="aaron-faq-custom-content">
                <h3>Need a Custom Solution?</h3>

                <p>
                  Our team can help you explore an elevator
                  solution for your space, usage and requirements.
                </p>

                <a
                  href="#contact"
                  className="aaron-faq-contact-link"
                >
                  Contact Our Team
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
