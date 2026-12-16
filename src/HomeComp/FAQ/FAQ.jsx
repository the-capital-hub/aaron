
import React, { useEffect, useRef, useState } from "react";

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
  ShieldCheck,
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
  { name: "Compliance & Safety", icon: ShieldCheck },
];

const faqData = [
  {
    question: "What types of elevators does MAC ELEVATOR offer?",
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
    question: "Does MAC ELEVATOR provide maintenance services?",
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

const FAQ = () => {
  const sectionRef = useRef(null);

  const [activeCategory, setActiveCategory] = useState("All Questions");
  const [activeQuestion, setActiveQuestion] = useState(0);
  const [feedback, setFeedback] = useState({});

  // Scroll reveal animation
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("is-visible");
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

  // Category filtering
  const filteredFAQs =
    activeCategory === "All Questions"
      ? faqData
      : faqData.filter(
          (faq) => faq.category === activeCategory
        );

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

  // Helpful feedback
  const handleFeedback = (question, value) => {
    setFeedback((previous) => ({
      ...previous,
      [question]: value,
    }));
  };

  return (
    <section
      className="aaron-faq-section"
      id="faq"
      ref={sectionRef}
    >
      {/* Decorative background */}
      <div className="aaron-faq-decoration aaron-faq-decoration-one" />
      <div className="aaron-faq-decoration aaron-faq-decoration-two" />

      <div className="aaron-faq-container">

        {/* Heading */}
        <div className="aaron-faq-heading faq-reveal">
          <Eyebrow>HAVE QUESTIONS?</Eyebrow>

          <h2>
            Frequently Asked Questions <span>(FAQ)</span>
          </h2>

          <p>
            Find answers about MAC ELEVATOR solutions,
            installation, pricing, maintenance and customer support.
          </p>
        </div>

        {/* Categories */}
        <div className="aaron-faq-categories faq-reveal">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <button
                key={category.name}
                type="button"
                className={`aaron-faq-category ${
                  activeCategory === category.name ? "active" : ""
                }`}
                onClick={() =>
                  handleCategoryChange(category.name)
                }
                aria-pressed={activeCategory === category.name}
              >
                <Icon size={18} strokeWidth={2} />
                <span>{category.name}</span>
              </button>
            );
          })}
        </div>

        {/* Main content */}
        <div className="aaron-faq-layout faq-reveal">

          {/* FAQ list */}
          <div className="aaron-faq-list">
            {filteredFAQs.length > 0 ? (
              filteredFAQs.map((faq, index) => {
                const isOpen = activeQuestion === index;

                return (
                  <article
                    className={`aaron-faq-item faq-card-reveal ${
                      isOpen ? "open" : ""
                    }`}
                    key={faq.question}
                  >
                    <button
                      type="button"
                      className="aaron-faq-question"
                      aria-expanded={isOpen}
                      onClick={() => handleAccordion(index)}
                    >
                      <span className="aaron-faq-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="aaron-faq-question-text">
                        {faq.question}
                      </span>

                      <span className="aaron-faq-toggle">
                        {isOpen ? (
                          <Minus size={19} />
                        ) : (
                          <Plus size={19} />
                        )}
                      </span>
                    </button>

                    <div
                      className={`aaron-faq-answer ${
                        isOpen ? "show" : ""
                      }`}
                      aria-hidden={!isOpen}
                    >
                      <div className="aaron-faq-answer-inner">
                        <p>{faq.answer}</p>

                        {isOpen && (
                          <div className="aaron-faq-feedback">
                            <strong>
                              Was this answer helpful?
                            </strong>

                            <div className="aaron-faq-feedback-actions">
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
                                <ThumbsUp size={16} />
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
                                <ThumbsDown size={16} />
                                No
                              </button>
                            </div>

                            {feedback[faq.question] && (
                              <span className="aaron-faq-thanks">
                                Thank you for your feedback.
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })
            ) : (
              <div className="aaron-faq-empty">
                <ShieldCheck size={32} />
                <h3>More answers coming soon</h3>

                <p>
                  Please contact our team for assistance with
                  compliance and safety related questions.
                </p>

                <a href="#contact">
                  Contact Our Team <ArrowRight size={16} />
                </a>
              </div>
            )}
          </div>

          {/* Right sidebar */}
          <aside className="aaron-faq-sidebar">

            {/* Engineer support card */}
            <div className="aaron-faq-support-card">
              <div className="aaron-faq-support-content">
                <div className="aaron-faq-support-icon">
                  <Headset size={29} />
                </div>

                <h3>Still have a technical query?</h3>

                <p>
                  Get guidance from our elevator support team
                  for your project requirements.
                </p>

                <a
                  href="https://wa.me/917592056788?text=Hello%20MAC%20ELEVATOR%2C%20I%20have%20a%20technical%20query."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aaron-faq-whatsapp"
                >
                  <span>Chat on WhatsApp</span>
                  <ArrowRight size={19} />
                </a>
              </div>

              <div className="aaron-faq-support-visual">
                <img
                  src="/assets/images/faq/engineer-support.webp"
                  alt="Elevator technical support"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              </div>
            </div>

            {/* Custom solution card */}
            <div className="aaron-faq-custom-card">
              <div className="aaron-faq-custom-icon">
                <BadgeCheck size={36} />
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
                  <ArrowRight size={18} />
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
