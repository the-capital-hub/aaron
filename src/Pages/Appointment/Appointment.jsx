
import React, { useEffect, useRef, useState } from "react";
import {
  CalendarDays,
  Clock3,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  ShieldCheck,
  HardHat,
  Layers3,
  Settings,
  UserRound,
  Building2,
  PencilLine,
  CheckCircle2,
  Sparkles,
  ClipboardCheck,
} from "lucide-react";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import "./Appointment.css";

const PHONE_NUMBER = "917592056788";

const appointmentTypes = [
  {
    id: "site-visit",
    title: "Book a Site Visit",
    description: "Discuss your building and site requirements.",
    icon: MapPin,
  },
  {
    id: "product-consultation",
    title: "Product Consultation",
    description: "Explore suitable elevator options.",
    icon: Layers3,
  },
  {
    id: "technical-discussion",
    title: "Technical Discussion",
    description: "Discuss planning and technical requirements.",
    icon: Settings,
  },
];

const projectTypes = [
  "Residential Elevator",
  "Commercial Elevator",
  "Home Elevator",
  "Hospital Elevator",
  "Goods Elevator",
  "Elevator Modernization",
  "Maintenance & AMC",
  "Other",
];

const timeSlots = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
];

const getLocalDate = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const Appointment = () => {
  const pageRef = useRef(null);

  const [appointmentType, setAppointmentType] = useState("site-visit");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    projectType: "",
    address: "",
    date: "",
    time: "",
    details: "",
  });

  const [formError, setFormError] = useState("");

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
        "--appointment-delay",
        `${(index % 3) * 100}ms`
      );
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFormError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setFormError("");

    if (!appointmentType) {
      setFormError("Please select an appointment type.");
      return;
    }

    if (formData.date < getLocalDate()) {
      setFormError("Please select today or a future date.");
      return;
    }

    const selectedAppointment = appointmentTypes.find(
      (item) => item.id === appointmentType
    );

    const message = [
      "Hello MNC ELEVATOR, I would like to request an appointment.",
      "",
      `Appointment Type: ${selectedAppointment.title}`,
      `Name: ${formData.name}`,
      `Phone: ${formData.phone}`,
      `Email: ${formData.email || "Not provided"}`,
      `Project Type: ${formData.projectType}`,
      `Project Address: ${formData.address}`,
      `Preferred Date: ${formData.date}`,
      `Preferred Time: ${formData.time}`,
      `Additional Details: ${formData.details || "Not provided"}`,
      "",
      "Please confirm the appointment availability.",
    ].join("\n");

    const whatsappUrl = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const whatsappLink = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(
    "Hello MNC ELEVATOR, I would like to discuss an appointment."
  )}`;

  return (
    <main className="mnc-appointment-page" ref={pageRef}>
      {/* HERO */}
      <section className="mnc-appointment-hero">
        <div className="mnc-appointment-hero-image" />
        <div className="mnc-appointment-hero-overlay" />

        <div className="mnc-appointment-container mnc-appointment-hero-content">
          <div className="mnc-appointment-hero-copy">
            <Eyebrow>BOOK AN APPOINTMENT</Eyebrow>

            <h1>
              Let's Plan Your
              <span> Elevator Project.</span>
            </h1>

            <p>
              Connect with our team for a site visit, product consultation
              or technical discussion. Choose a convenient date and
              share your requirements.
            </p>

            <div className="mnc-appointment-hero-points">
              <div>
                <CalendarDays size={19} />
                <span>Choose Your Date</span>
              </div>
              <i />
              <div>
                <ShieldCheck size={19} />
                <span>Expert Guidance</span>
              </div>
              <i />
              <div>
                <MessageCircle size={19} />
                <span>Direct Communication</span>
              </div>
            </div>

            <a
              href="#appointment-form"
              className="mnc-appointment-primary-btn"
            >
              Schedule Appointment
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="mnc-appointment-hero-caption">
            <span />
            <p>YOUR PROJECT. OUR ATTENTION.</p>
          </div>
        </div>
      </section>

      {/* BOOKING INTRO */}
      <section className="mnc-appointment-booking-section">
        <div className="mnc-appointment-container mnc-appointment-booking-grid">
          <aside className="mnc-appointment-side-content" data-reveal>
            <Eyebrow>PERSONALIZED ASSISTANCE</Eyebrow>

            <h2>
              The Right Conversation
              <span> Starts Here.</span>
            </h2>

            <p className="mnc-appointment-side-description">
              Every building has different requirements. Tell us about
              your project and connect with our team to discuss the
              next steps.
            </p>

            <div className="mnc-appointment-benefits">
              <div className="mnc-appointment-benefit">
                <div className="mnc-appointment-benefit-icon">
                  <HardHat size={25} />
                </div>
                <div>
                  <h3>Site Assessment</h3>
                  <p>Discuss your building and site requirements.</p>
                </div>
              </div>

              <div className="mnc-appointment-benefit">
                <div className="mnc-appointment-benefit-icon">
                  <Layers3 size={25} />
                </div>
                <div>
                  <h3>Product Guidance</h3>
                  <p>Explore elevator options for your project.</p>
                </div>
              </div>

              <div className="mnc-appointment-benefit">
                <div className="mnc-appointment-benefit-icon">
                  <Settings size={25} />
                </div>
                <div>
                  <h3>Technical Discussion</h3>
                  <p>Share your planning and technical queries.</p>
                </div>
              </div>
            </div>

            <div className="mnc-appointment-image-card">
              <img
                src="/assets/images/emi-installation/installation-overview.webp"
                alt="Elevator installation and technical assessment"
                loading="lazy"
              />
              <div className="mnc-appointment-image-caption">
                <span className="mnc-appointment-image-caption-icon">
                  <ClipboardCheck size={19} />
                </span>
                <div>
                  <strong>Let's Discuss Your Project</strong>
                  <small>Start with a conversation</small>
                </div>
              </div>
            </div>

            <div className="mnc-appointment-trust-note">
              <Sparkles size={17} />
              <span>Thoughtful guidance for your elevator needs.</span>
            </div>
          </aside>

          {/* FORM */}
          <div
            className="mnc-appointment-form-card"
            id="appointment-form"
            data-reveal
          >
            <div className="mnc-appointment-form-top">
              <div>
                <Eyebrow>APPOINTMENT REQUEST</Eyebrow>
                <h2>
                  Book Your <span>Appointment.</span>
                </h2>
                <p>
                  Complete the details below. Our team will contact
                  you to discuss availability and confirmation.
                </p>
              </div>

              <div className="mnc-appointment-form-icon">
                <CalendarDays size={27} />
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              {/* APPOINTMENT TYPE */}
              <div className="mnc-appointment-form-section">
                <div className="mnc-appointment-section-heading">
                  <span>01</span>
                  <h3>Select Appointment Type</h3>
                </div>

                <div className="mnc-appointment-type-grid">
                  {appointmentTypes.map((item) => {
                    const Icon = item.icon;
                    const active = appointmentType === item.id;

                    return (
                      <button
                        type="button"
                        key={item.id}
                        className={`mnc-appointment-type-card ${
                          active ? "active" : ""
                        }`}
                        onClick={() => setAppointmentType(item.id)}
                        aria-pressed={active}
                      >
                        <span className="mnc-appointment-type-icon">
                          <Icon size={23} />
                        </span>

                        <strong>{item.title}</strong>
                        <small>{item.description}</small>

                        <span className="mnc-appointment-type-radio">
                          {active && <span />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* CUSTOMER INFORMATION */}
              <div className="mnc-appointment-form-section">
                <div className="mnc-appointment-section-heading">
                  <span>02</span>
                  <h3>Your Contact Details</h3>
                </div>

                <div className="mnc-appointment-form-grid">
                  <div className="mnc-appointment-field">
                    <label htmlFor="appointment-name">
                      Full Name <span>*</span>
                    </label>
                    <div className="mnc-appointment-input-wrap">
                      <UserRound size={17} />
                      <input
                        id="appointment-name"
                        name="name"
                        type="text"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={handleChange}
                        autoComplete="name"
                        required
                      />
                    </div>
                  </div>

                  <div className="mnc-appointment-field">
                    <label htmlFor="appointment-phone">
                      Phone Number <span>*</span>
                    </label>
                    <div className="mnc-appointment-input-wrap">
                      <Phone size={17} />
                      <input
                        id="appointment-phone"
                        name="phone"
                        type="tel"
                        placeholder="Your contact number"
                        value={formData.phone}
                        onChange={handleChange}
                        pattern="[0-9+\s()-]{8,18}"
                        title="Enter a valid phone number"
                        autoComplete="tel"
                        required
                      />
                    </div>
                  </div>

                  <div className="mnc-appointment-field">
                    <label htmlFor="appointment-email">
                      Email Address
                    </label>
                    <div className="mnc-appointment-input-wrap">
                      <Mail size={17} />
                      <input
                        id="appointment-email"
                        name="email"
                        type="email"
                        placeholder="Your email address"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                      />
                    </div>
                  </div>

                  <div className="mnc-appointment-field">
                    <label htmlFor="appointment-project">
                      Project Type <span>*</span>
                    </label>
                    <div className="mnc-appointment-input-wrap">
                      <Building2 size={17} />
                      <select
                        id="appointment-project"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Choose project type</option>
                        {projectTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* PROJECT LOCATION */}
              <div className="mnc-appointment-form-section">
                <div className="mnc-appointment-section-heading">
                  <span>03</span>
                  <h3>Project Location</h3>
                </div>

                <div className="mnc-appointment-field">
                  <label htmlFor="appointment-address">
                    Site / Project Address <span>*</span>
                  </label>
                  <div className="mnc-appointment-input-wrap">
                    <MapPin size={17} />
                    <input
                      id="appointment-address"
                      name="address"
                      type="text"
                      placeholder="Enter complete project address"
                      value={formData.address}
                      onChange={handleChange}
                      autoComplete="street-address"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* DATE AND TIME */}
              <div className="mnc-appointment-form-section">
                <div className="mnc-appointment-section-heading">
                  <span>04</span>
                  <h3>Preferred Schedule</h3>
                </div>

                <div className="mnc-appointment-form-grid">
                  <div className="mnc-appointment-field">
                    <label htmlFor="appointment-date">
                      Preferred Date <span>*</span>
                    </label>
                    <div className="mnc-appointment-input-wrap">
                      <CalendarDays size={17} />
                      <input
                        id="appointment-date"
                        name="date"
                        type="date"
                        min={getLocalDate()}
                        value={formData.date}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="mnc-appointment-field">
                    <label htmlFor="appointment-time">
                      Preferred Time <span>*</span>
                    </label>
                    <div className="mnc-appointment-input-wrap">
                      <Clock3 size={17} />
                      <select
                        id="appointment-time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Choose time</option>
                        {timeSlots.map((time) => (
                          <option key={time} value={time}>
                            {time}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
                <p className="mnc-appointment-schedule-note">
                  Your preferred schedule is a request and will be
                  confirmed by our team.
                </p>
              </div>

              {/* DETAILS */}
              <div className="mnc-appointment-form-section">
                <div className="mnc-appointment-section-heading">
                  <span>05</span>
                  <h3>Additional Requirements</h3>
                </div>

                <div className="mnc-appointment-field">
                  <label htmlFor="appointment-details">
                    Tell Us About Your Project
                  </label>
                  <div className="mnc-appointment-textarea-wrap">
                    <PencilLine size={17} />
                    <textarea
                      id="appointment-details"
                      name="details"
                      rows="4"
                      placeholder="Building type, number of floors, elevator capacity or anything else we should know..."
                      value={formData.details}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>

              {formError && (
                <p className="mnc-appointment-error" role="alert">
                  {formError}
                </p>
              )}

              <button type="submit" className="mnc-appointment-submit">
                <CalendarDays size={18} />
                Send Appointment Request
                <ArrowUpRight size={18} />
              </button>

              <div className="mnc-appointment-privacy-note">
                <ShieldCheck size={17} />
                <span>
                  Your details are shared with our team for appointment
                  coordination.
                </span>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* SUPPORT */}
      <section className="mnc-appointment-support-section">
        <div className="mnc-appointment-container mnc-appointment-support-grid">
          <div className="mnc-appointment-support-heading" data-reveal>
            <Eyebrow>NEED HELP?</Eyebrow>
            <h2>
              Prefer to <span>Talk Directly?</span>
            </h2>
            <p>Connect with our team through your preferred channel.</p>
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="mnc-appointment-support-card whatsapp"
            data-reveal
          >
            <span className="mnc-appointment-support-icon">
              <MessageCircle size={23} />
            </span>
            <span className="mnc-appointment-support-copy">
              <strong>WhatsApp Us</strong>
              <small>Discuss your requirements</small>
            </span>
            <ArrowUpRight size={19} />
          </a>

          <a
            href={`tel:+${PHONE_NUMBER}`}
            className="mnc-appointment-support-card call"
            data-reveal
          >
            <span className="mnc-appointment-support-icon">
              <Phone size={22} />
            </span>
            <span className="mnc-appointment-support-copy">
              <strong>Call Our Team</strong>
              <small>+91 75920 56788</small>
            </span>
            <ArrowUpRight size={19} />
          </a>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mnc-appointment-final-section">
        <div className="mnc-appointment-final-image" />
        <div className="mnc-appointment-final-overlay" />

        <div className="mnc-appointment-container mnc-appointment-final-content">
          <div data-reveal>
            <Eyebrow>LET'S GET STARTED</Eyebrow>
            <h2>
              Your Elevator Project
              <span> Deserves the Right Start.</span>
            </h2>
            <p>
              Share your requirements and let our team guide you
              through the next steps.
            </p>
          </div>

          <a
            href="#appointment-form"
            className="mnc-appointment-final-btn"
          >
            Book Appointment <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
};

export default Appointment;
