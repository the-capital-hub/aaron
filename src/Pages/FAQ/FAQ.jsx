
import React, { useEffect, useId, useMemo, useState } from "react";
import { Link } from "react-router-dom";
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
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import "./FAQ.css";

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
      "Home elevator installation can be considered for existing properties, depending on available space, building structure and technical feasibility. A site assessment helps determine a suitable solution.",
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
      "Maintenance and Annual Maintenance Contract services can be discussed based on the elevator model and applicable service agreement. Contact our team for service details.",
    category: "Installation & Service",
  },
  {
    question: "Can I customize my elevator cabin?",
    answer:
      "Customization options may include cabin materials, finishes, lighting, flooring, mirrors and other interior elements, depending on the selected elevator model.",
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

const FAQ = () => {
  const idPrefix = useId();

  const [activeCategory, setActiveCategory] = useState("All Questions");
  const [activeQuestion, setActiveQuestion] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [feedback, setFeedback] = useState({});

  const filteredFAQs = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return faqData.filter((faq) => {
      const matchesCategory =
        activeCategory === "All Questions" ||
        faq.category === activeCategory;

      const matchesSearch =
        !search ||
        faq.question.toLowerCase().includes(search) ||
        faq.answer.toLowerCase().includes(search) ||
        faq.category.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  useEffect(() => {
    setActiveQuestion(filteredFAQs.length ? 0 : null);
  }, [activeCategory, searchTerm]);

  const handleFeedback = (question, value) => {
    setFeedback((previous) => ({
      ...previous,
      [question]: value,
    }));
  };

  return (
    <main className="mnc-faq-page">

      {/* HERO */}
      <section className="mnc-faq-hero">
        <div className="mnc-faq-hero-image">
          <img
            src="/assets/images/faq/faq-hero.webp"
            alt="Modern elevator lobby"
            fetchPriority="high"
          />
        </div>

        <div className="mnc-faq-hero-overlay" />

        <div className="mnc-faq-container mnc-faq-hero-inner">
          <div className="mnc-faq-hero-copy">
            <Eyebrow>FREQUENTLY ASKED QUESTIONS</Eyebrow>

            <h1>
              Frequently Asked
              <br />
              <span>Questions.</span>
            </h1>

            <p>
              Everything you need to know about our elevator
              solutions, installation, maintenance and support.
            </p>

            <div className="mnc-faq-breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>FAQ</span>
            </div>
          </div>

          <div className="mnc-faq-hero-caption">
            <span />
            ENGINEERED FOR EVERY LEVEL
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="mnc-faq-content" id="faq">
        <div className="mnc-faq-container">

          <div className="mnc-faq-heading">
            <Eyebrow>HELP CENTRE</Eyebrow>
            <h2>
              How Can We <span>Help You?</span>
            </h2>
            <p>
              Browse topics or search for an answer to your question.
            </p>
          </div>

          {/* CATEGORY FILTERS */}
          <div
            className="mnc-faq-categories"
            aria-label="FAQ categories"
          >
            {categories.map((category) => {
              const Icon = category.icon;
              const active = activeCategory === category.name;

              return (
                <button
                  type="button"
                  key={category.name}
                  className={`mnc-faq-category ${active ? "active" : ""}`}
                  aria-pressed={active}
                  onClick={() => setActiveCategory(category.name)}
                >
                  <Icon size={20} strokeWidth={1.8} />
                  <span>{category.name}</span>
                </button>
              );
            })}
          </div>

          {/* FAQ GRID */}
          <div className="mnc-faq-grid">

            <div className="mnc-faq-questions">
              <div className="mnc-faq-list-heading">
                <div>
                  <Eyebrow>COMMON QUESTIONS</Eyebrow>
                  <h3>
                    {activeCategory === "All Questions"
                      ? "Frequently Asked Questions"
                      : activeCategory}
                  </h3>
                </div>
                <span className="mnc-faq-count">
                  {filteredFAQs.length} QUESTIONS
                </span>
              </div>

              {/* SEARCH */}
              <div className="mnc-faq-search">
                <MessageCircle size={18} />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search for a question..."
                  aria-label="Search FAQs"
                />

                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm("")}
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* ACCORDION */}
              <div className="mnc-faq-list">
                {filteredFAQs.length ? (
                  filteredFAQs.map((faq, index) => {
                    const isOpen = activeQuestion === index;
                    const panelId = `${idPrefix}-answer-${index}`;
                    const triggerId = `${idPrefix}-question-${index}`;

                    return (
                      <article
                        className={`mnc-faq-item ${isOpen ? "open" : ""}`}
                        key={faq.question}
                      >
                        <button
                          type="button"
                          className="mnc-faq-question"
                          id={triggerId}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() =>
                            setActiveQuestion(isOpen ? null : index)
                          }
                        >
                          <span className="mnc-faq-number">
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          <span className="mnc-faq-question-text">
                            {faq.question}
                          </span>

                          <span className="mnc-faq-toggle">
                            {isOpen ? <Minus size={17} /> : <Plus size={17} />}
                          </span>
                        </button>

                        <div
                          className="mnc-faq-answer"
                          id={panelId}
                          role="region"
                          aria-labelledby={triggerId}
                          hidden={!isOpen}
                        >
                          <div className="mnc-faq-answer-inner">
                            <p>{faq.answer}</p>

                            <div className="mnc-faq-feedback">
                              <strong>Was this answer helpful?</strong>

                              <div className="mnc-faq-feedback-actions">
                                <button
                                  type="button"
                                  className={
                                    feedback[faq.question] === "yes"
                                      ? "selected"
                                      : ""
                                  }
                                  aria-pressed={
                                    feedback[faq.question] === "yes"
                                  }
                                  onClick={() =>
                                    handleFeedback(faq.question, "yes")
                                  }
                                >
                                  <ThumbsUp size={14} />
                                  Yes
                                </button>

                                <button
                                  type="button"
                                  className={
                                    feedback[faq.question] === "no"
                                      ? "selected"
                                      : ""
                                  }
                                  aria-pressed={
                                    feedback[faq.question] === "no"
                                  }
                                  onClick={() =>
                                    handleFeedback(faq.question, "no")
                                  }
                                >
                                  <ThumbsDown size={14} />
                                  No
                                </button>
                              </div>

                              {feedback[faq.question] && (
                                <span className="mnc-faq-feedback-thanks">
                                  Thank you for your feedback.
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })
                ) : (
                  <div className="mnc-faq-empty">
                    <MessageCircle size={28} />
                    <h3>No matching questions</h3>
                    <p>
                      Try another search term or select a different category.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchTerm("");
                        setActiveCategory("All Questions");
                      }}
                    >
                      View all questions
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* SIDEBAR */}
            <aside className="mnc-faq-sidebar">

              <div className="mnc-faq-support-card">
                <div className="mnc-faq-support-image">
                  <img
                    src="/assets/images/faq/engineer-support.webp"
                    alt="Elevator technical support"
                    loading="lazy"
                  />
                </div>

                <div className="mnc-faq-support-content">
                  <span className="mnc-faq-side-icon">
                    <Headset size={23} />
                  </span>

                  <Eyebrow>PERSONAL SUPPORT</Eyebrow>
                  <h3>Need Technical Assistance?</h3>
                  <p>
                    Have a question about your elevator? Connect
                    with our team to discuss your requirements.
                  </p>

                  <a
                    href="https://wa.me/YOUR_WHATSAPP_NUMBER"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mnc-faq-whatsapp"
                  >
                    Chat on WhatsApp
                    <ArrowUpRight size={17} />
                  </a>
                </div>
              </div>

              <div className="mnc-faq-custom-card">
                <span className="mnc-faq-custom-icon">
                  <BadgeCheck size={27} />
                </span>

                <Eyebrow>TAILORED SOLUTIONS</Eyebrow>
                <h3>Looking for a Custom Elevator Solution?</h3>
                <p>
                  Tell us about your building and requirements.
                  Our team can help you explore suitable options.
                </p>

                <Link to="/#contact" className="mnc-faq-custom-link">
                  Discuss Your Project
                  <ArrowRight size={17} />
                </Link>
              </div>

            </aside>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mnc-faq-cta">
        <div className="mnc-faq-cta-image">
          <img
            src="/assets/images/faq/faq-cta-elevator.webp"
            alt="Premium elevator cabin"
            loading="lazy"
          />
        </div>

        <div className="mnc-faq-cta-overlay" />

        <div className="mnc-faq-container mnc-faq-cta-inner">
          <div className="mnc-faq-cta-copy">
            <Eyebrow>LET'S TALK</Eyebrow>

            <h2>
              Talk to Our <span>Experts.</span>
            </h2>

            <p>
              Still have questions? Our team is ready to help you
              understand your elevator requirements and next steps.
            </p>
          </div>

          <div className="mnc-faq-cta-actions">
            <Link to="/#contact" className="mnc-faq-cta-primary">
              Talk to Our Team
              <ArrowRight size={17} />
            </Link>

            <Link to="/#contact" className="mnc-faq-cta-secondary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default FAQ;
