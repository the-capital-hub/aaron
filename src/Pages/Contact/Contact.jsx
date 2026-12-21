
import React, { useEffect, useRef, useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  ArrowRight,
  MessageCircle,
  Send,
  ShieldCheck,
  UserRound,
  Layers,
  ChevronDown,
  Clock,
  CheckCircle2,
} from "lucide-react";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import "./Contact.css";

const phoneNumber = "+919686878652";
const alternatePhoneNumber = "+919880600442";
const officePhoneNumber = "+918068446667";

const officeAddress =
  "No. 774, R K Nilaya, 2nd Floor, 1st Main, 4th Cross, ITI Layout, Bengaluru 560 068";

const whatsappMessage = encodeURIComponent(
  "Hello MNC ELEVATOR, I would like to discuss an elevator enquiry."
);

const projectTypes = [
  "Residential Elevator",
  "Commercial Elevator",
  "Home Elevator",
  "Hospital Elevator",
  "Goods Elevator",
  "Elevator Modernization",
  "Maintenance & AMC",
  "Other Enquiry",
];

const contactDetails = [
  {
    icon: Phone,
    title: "Call Us",
    value: "+91 96868 78652",
    description: "Primary business contact",
    href: `tel:${phoneNumber}`,
  },
  {
    icon: Phone,
    title: "Alternate Number",
    value: "+91 98806 00442",
    description: "Reach our team on this number",
    href: `tel:${alternatePhoneNumber}`,
  },
  {
    icon: Mail,
    title: "Email Us",
    value: "info@mncelevator.com",
    description: "Service: service@mncelevator.com",
    href: "mailto:info@mncelevator.com",
  },
  {
    icon: MapPin,
    title: "Visit Our Office",
    value: officeAddress,
    description: "Bengaluru, Karnataka 560 068",
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      officeAddress
    )}`,
  },
];

const faqs = [
  {
    question: "What can I enquire about through this contact form?",
    answer:
      "You can enquire about passenger lifts, home lifts, goods lifts, hospital bed lifts, hydraulic lifts, installation, modernization and service.",
  },
  {
    question: "How soon will I get a response?",
    answer:
      "Our team will review your enquiry and respond as soon as possible during business hours.",
  },
  {
    question: "Can I request a site visit?",
    answer:
      "Yes. Share your project location and requirements through the enquiry form so the team can discuss the next steps.",
  },
  {
    question: "Do you provide consultation for building plans?",
    answer:
      "You can share your building details and elevator requirements with our team to discuss a suitable solution.",
  },
  {
    question: "Which areas do you serve?",
    answer:
      "Please contact our team with your project location to confirm service availability.",
  },
];

const Contact = () => {
  const pageRef = useRef(null);
  const [activeFaq, setActiveFaq] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    projectType: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState("");

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const elements = page.querySelectorAll("[data-reveal]");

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
        `${(index % 4) * 100}ms`
      );
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFormStatus("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const enquiry = [
      "Hello MNC ELEVATOR, I would like to submit an enquiry.",
      "",
      `Name: ${formData.name.trim()}`,
      `Phone: ${formData.phone.trim()}`,
      `Email: ${formData.email.trim() || "Not provided"}`,
      `Project Type: ${formData.projectType}`,
      `Message: ${formData.message.trim()}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${phoneNumber.replace(
      "+",
      ""
    )}?text=${encodeURIComponent(enquiry)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setFormStatus(
      "Your enquiry is ready in WhatsApp. Please review it and press Send to share it with MNC ELEVATOR."
    );
  };

  return (
    <main className="mnc-contact-page" ref={pageRef}>
      {/* HERO */}
      <section className="mnc-contact-hero">
        <div className="mnc-contact-hero-image"></div>
        <div className="mnc-contact-hero-overlay"></div>

        <div className="mnc-contact-container mnc-contact-hero-content">
          <div className="mnc-contact-hero-copy">
            <Eyebrow>GET IN TOUCH</Eyebrow>

            <h1>
              Contact <span>Us.</span>
            </h1>

            <h2>Let's Discuss Your Elevator Requirements</h2>

            <p>
              Have a question, project enquiry or service request?
              Our team at MNC ELEVATOR is here to help you.
            </p>

            <div className="mnc-contact-hero-points">
              <div>
                <ShieldCheck size={19} />
                <span>Quick Response</span>
              </div>

              <i></i>

              <div>
                <UserRound size={19} />
                <span>Expert Guidance</span>
              </div>
            </div>

            <div className="mnc-contact-hero-actions">
              <a href="#contact-form" className="mnc-contact-btn">
                Send An Enquiry <ArrowUpRight size={18} />
              </a>

              <a
                href="#contact-details"
                className="mnc-contact-outline-btn"
              >
                Contact Details <ArrowRight size={18} />
              </a>
            </div>
          </div>

          <div className="mnc-contact-hero-side-note">
            <span className="mnc-contact-hero-side-line"></span>
            <span>LET'S BUILD SOMETHING BETTER</span>
          </div>
        </div>
      </section>

      {/* CONTACT DETAILS AND FORM */}
      <section className="mnc-contact-main-section">
        <div className="mnc-contact-container mnc-contact-main-grid">
          <div
            className="mnc-contact-details"
            id="contact-details"
            data-reveal
          >
            <Eyebrow>CONTACT INFORMATION</Eyebrow>

            <h2>
              Reach Us <span>Directly.</span>
            </h2>

            <p className="mnc-contact-section-description">
              Connect with us through your preferred channel. We are
              happy to assist you with product, installation or service
              related queries.
            </p>

            <div className="mnc-contact-info-list">
              {contactDetails.map((item, index) => {
                const Icon = item.icon;

                const content = (
                  <>
                    <div className="mnc-contact-info-icon">
                      <Icon size={23} />
                    </div>

                    <div className="mnc-contact-info-text">
                      <h3>{item.title}</h3>
                      <p>{item.value}</p>
                      <small>{item.description}</small>
                    </div>

                    <ArrowUpRight
                      className="mnc-contact-info-arrow"
                      size={19}
                    />
                  </>
                );

                return (
                  <a
                    href={item.href}
                    className="mnc-contact-info-card"
                    key={item.title}
                    style={{ "--card-index": index }}
                    target={
                      item.href.startsWith("https://") ? "_blank" : undefined
                    }
                    rel={
                      item.href.startsWith("https://")
                        ? "noreferrer"
                        : undefined
                    }
                  >
                    {content}
                  </a>
                );
              })}
            </div>

            <div className="mnc-contact-working-hours">
              <Clock size={20} />

              <div>
                <h4>Business Enquiries</h4>
                <p>Connect with our team for assistance.</p>
              </div>

              <ArrowRight size={17} />
            </div>
          </div>

          {/* FORM */}
          <div
            className="mnc-contact-form-card"
            id="contact-form"
            data-reveal
          >
            <div className="mnc-contact-form-heading">
              <Eyebrow>SEND US A MESSAGE</Eyebrow>

              <h2>
                Enquire About <span>Your Project.</span>
              </h2>

              <p className="mnc-contact-section-description">
                Share your requirements and our team will get back to you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mnc-contact-form">
              <div className="mnc-contact-form-grid">
                <div className="mnc-contact-field">
                  <label htmlFor="contact-name">
                    Full Name <span>*</span>
                  </label>

                  <div className="mnc-contact-input-wrap">
                    <UserRound size={17} />

                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      autoComplete="name"
                      required
                    />
                  </div>
                </div>

                <div className="mnc-contact-field">
                  <label htmlFor="contact-phone">
                    Phone Number <span>*</span>
                  </label>

                  <div className="mnc-contact-input-wrap">
                    <Phone size={17} />

                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      autoComplete="tel"
                      pattern="[0-9+\\s()-]{8,18}"
                      title="Enter a valid phone number"
                      required
                    />
                  </div>
                </div>

                <div className="mnc-contact-field">
                  <label htmlFor="contact-email">
                    Email Address
                  </label>

                  <div className="mnc-contact-input-wrap">
                    <Mail size={17} />

                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div className="mnc-contact-field">
                  <label htmlFor="contact-project">
                    Project Type <span>*</span>
                  </label>

                  <div className="mnc-contact-input-wrap">
                    <Layers size={17} />

                    <select
                      id="contact-project"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select project type</option>

                      {projectTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>

                    <ChevronDown size={16} />
                  </div>
                </div>
              </div>

              <div className="mnc-contact-field mnc-contact-message-field">
                <label htmlFor="contact-message">
                  Message / Requirement <span>*</span>
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell us about your requirement, building type, floors, capacity, etc."
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  required
                />
              </div>

              <button type="submit" className="mnc-contact-submit">
                <Send size={17} />
                Submit Enquiry
                <ArrowUpRight size={17} />
              </button>

              {formStatus && (
                <div className="mnc-contact-form-status" role="status">
                  <CheckCircle2 size={18} />
                  <p>{formStatus}</p>
                </div>
              )}

              <p className="mnc-contact-form-note">
                Your information will be used to respond to your enquiry.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="mnc-contact-location-section">
        <div className="mnc-contact-container mnc-contact-location-grid">
          <div className="mnc-contact-location-copy" data-reveal>
            <Eyebrow>OUR LOCATION</Eyebrow>

            <h2>
              Find Us <span>On Map.</span>
            </h2>

            <p>
              Want to visit our office? Contact our team to confirm the
              location and plan your visit.
            </p>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                officeAddress
              )}`}
              target="_blank"
              rel="noreferrer"
              className="mnc-contact-map-btn"
            >
              <MapPin size={18} />
              Find Directions
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="mnc-contact-map-frame" data-reveal>
            <iframe
              title="MNC ELEVATOR map"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                officeAddress
              )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            ></iframe>

            <div className="mnc-contact-map-label">
              <MapPin size={19} />
              <span>MNC ELEVATOR</span>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK CONTACT */}
      <section className="mnc-contact-quick-section">
        <div className="mnc-contact-container mnc-contact-quick-grid">
          <div
            className="mnc-contact-quick-card mnc-contact-whatsapp-card"
            data-reveal
          >
            <div className="mnc-contact-quick-icon">
              <MessageCircle size={25} />
            </div>

            <div className="mnc-contact-quick-copy">
              <h3>Chat on WhatsApp</h3>
              <p>Get quick answers to your queries.</p>
            </div>

            <a
              href={`https://wa.me/${phoneNumber.replace(
                "+",
                ""
              )}?text=${whatsappMessage}`}
              target="_blank"
              rel="noreferrer"
            >
              Message Now <ArrowRight size={16} />
            </a>
          </div>

          <div
            className="mnc-contact-quick-card mnc-contact-call-card"
            data-reveal
          >
            <div className="mnc-contact-quick-icon">
              <Phone size={25} />
            </div>

            <div className="mnc-contact-quick-copy">
              <h3>Call Us Now</h3>
              <p>Speak directly with our team.</p>
            </div>

            <a href={`tel:${phoneNumber}`}>
              +91 96868 78652 <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mnc-contact-faq-section">
        <div className="mnc-contact-container mnc-contact-faq-grid">
          <div className="mnc-contact-faq-heading" data-reveal>
            <Eyebrow>COMMON QUERIES</Eyebrow>

            <h2>
              Common Contact <span>Questions.</span>
            </h2>

            <p>
              Quick answers to help you get in touch and work with us.
            </p>

            <div className="mnc-contact-faq-image"></div>
          </div>

          <div className="mnc-contact-faq-list" data-reveal>
            {faqs.map((faq, index) => (
              <div
                className={`mnc-contact-faq-item ${
                  activeFaq === index ? "active" : ""
                }`}
                key={faq.question}
              >
                <button
                  type="button"
                  onClick={() =>
                    setActiveFaq(activeFaq === index ? -1 : index)
                  }
                  aria-expanded={activeFaq === index}
                >
                  <span>
                    <MessageCircle size={16} />
                    {faq.question}
                  </span>

                  <ChevronDown
                    className="mnc-contact-faq-chevron"
                    size={19}
                  />
                </button>

                <div
                  className="mnc-contact-faq-answer"
                  aria-hidden={activeFaq !== index}
                >
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mnc-contact-final-section">
        <div className="mnc-contact-final-image"></div>
        <div className="mnc-contact-final-overlay"></div>

        <div className="mnc-contact-container mnc-contact-final-content">
          <div data-reveal>
            <Eyebrow>STILL HAVE QUESTIONS?</Eyebrow>

            <h2>
              Let's Talk About Your <span>Elevator Project.</span>
            </h2>

            <p>
              Our team is just a call or message away. Let's discuss the
              right elevator solution for your project.
            </p>
          </div>

          <div className="mnc-contact-final-actions" data-reveal>
            <a
              href={`https://wa.me/${phoneNumber.replace(
                "+",
                ""
              )}?text=${whatsappMessage}`}
              target="_blank"
              rel="noreferrer"
              className="mnc-contact-btn"
            >
              <Send size={17} />
              Get A Consultation
              <ArrowUpRight size={17} />
            </a>

            <a
              href={`tel:${phoneNumber}`}
              className="mnc-contact-final-call"
            >
              <Phone size={17} />
              Call Now
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
