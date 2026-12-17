
import React, { useState } from "react";
import {
  FileText,
  Zap,
  ShieldCheck,
  Layers3,
  Settings,
  IndianRupee,
  Headset,
  MapPin,
  Building2,
  CalendarDays,
  UserRound,
  Phone,
  Mail,
  PencilLine,
  Send,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Sparkles,
} from "lucide-react";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import "./GetQuote.css";

const WHATSAPP_NUMBER = "917592056788";

const initialForm = {
  projectType: "",
  buildingType: "",
  location: "",
  floors: "",
  elevators: "",
  elevatorType: "",
  capacity: "",
  design: "",
  budget: "",
  timeline: "",
  name: "",
  phone: "",
  email: "",
  requirements: "",
};

const benefits = [
  {
    icon: Settings,
    number: "01",
    title: "Project Based Proposal",
    description:
      "A quotation structured around your building, requirements and project needs.",
  },
  {
    icon: Layers3,
    number: "02",
    title: "Multiple Solutions",
    description:
      "Explore suitable elevator configurations, features and design options.",
  },
  {
    icon: IndianRupee,
    number: "03",
    title: "Clear Cost Details",
    description:
      "Understand the proposed solution and its associated cost components.",
  },
  {
    icon: Headset,
    number: "04",
    title: "Expert Assistance",
    description:
      "Get guidance while evaluating your elevator requirements.",
  },
];

const selectOptions = {
  projectType: [
    "Residential",
    "Commercial",
    "Industrial",
    "Institutional",
    "Other",
  ],
  buildingType: [
    "New Construction",
    "Existing Building",
    "Under Construction",
  ],
  elevatorType: [
    "Passenger Elevator",
    "Home Elevator",
    "Goods Elevator",
    "Hospital Elevator",
    "Capsule Elevator",
    "Other",
  ],
  capacity: [
    "4 Persons",
    "6 Persons",
    "8 Persons",
    "10 Persons",
    "13 Persons",
    "16 Persons",
    "Not Sure",
  ],
  design: [
    "Stainless Steel",
    "Glass Finish",
    "Premium Interior",
    "Custom Design",
    "Not Sure",
  ],
  budget: [
    "Below ₹5 Lakh",
    "₹5 Lakh to ₹10 Lakh",
    "₹10 Lakh to ₹20 Lakh",
    "₹20 Lakh to ₹30 Lakh",
    "Above ₹30 Lakh",
    "Need Consultation",
  ],
  timeline: [
    "Immediately",
    "Within 1 Month",
    "Within 3 Months",
    "Within 6 Months",
    "More than 6 Months",
    "Not Decided",
  ],
};

const GetQuote = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.projectType) newErrors.projectType = "Select project type";
    if (!form.buildingType) newErrors.buildingType = "Select building type";
    if (!form.location.trim()) newErrors.location = "Enter project location";
    if (!form.floors || Number(form.floors) < 1) {
      newErrors.floors = "Enter valid number of floors";
    }
    if (!form.elevators || Number(form.elevators) < 1) {
      newErrors.elevators = "Enter valid number of elevators";
    }
    if (!form.elevatorType) newErrors.elevatorType = "Select elevator type";
    if (!form.capacity) newErrors.capacity = "Select passenger capacity";
    if (!form.name.trim()) newErrors.name = "Enter your full name";

    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      newErrors.phone = "Enter a valid 10 digit mobile number";
    }

    if (
      form.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      newErrors.email = "Enter a valid email address";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      const firstError = document.querySelector(".mnc-quote-error");
      firstError?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      return;
    }

    const message = `
Hello MNC ELEVATOR,

I would like to request a quotation for my elevator project.

PROJECT INFORMATION
Project Type: ${form.projectType}
Building Type: ${form.buildingType}
Project Location: ${form.location}
Number of Floors: ${form.floors}
Number of Elevators: ${form.elevators}

ELEVATOR REQUIREMENTS
Elevator Type: ${form.elevatorType}
Passenger Capacity: ${form.capacity}
Preferred Design: ${form.design || "Not specified"}
Approximate Budget: ${form.budget || "Not specified"}
Expected Timeline: ${form.timeline || "Not specified"}

CONTACT DETAILS
Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email || "Not provided"}

ADDITIONAL REQUIREMENTS
${form.requirements || "Not provided"}

Please contact me regarding my quotation request.
`;

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  const renderSelect = (name, label, placeholder, required = false) => (
    <div className="mnc-quote-field">
      <label htmlFor={name}>
        {label} {required && <span>*</span>}
      </label>

      <div className="mnc-quote-select-wrap">
        <select
          id={name}
          name={name}
          value={form[name]}
          onChange={handleChange}
          required={required}
          aria-invalid={Boolean(errors[name])}
        >
          <option value="">{placeholder}</option>
          {selectOptions[name].map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      {errors[name] && (
        <small className="mnc-quote-error">{errors[name]}</small>
      )}
    </div>
  );

  const renderInput = ({
    name,
    label,
    placeholder,
    icon: Icon,
    type = "text",
    required = false,
    min,
    maxLength,
  }) => (
    <div className="mnc-quote-field">
      <label htmlFor={name}>
        {label} {required && <span>*</span>}
      </label>

      <div className="mnc-quote-input-wrap">
        {Icon && <Icon aria-hidden="true" />}

        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          value={form[name]}
          onChange={handleChange}
          required={required}
          min={min}
          maxLength={maxLength}
          inputMode={type === "tel" || type === "number" ? "numeric" : undefined}
          aria-invalid={Boolean(errors[name])}
        />
      </div>

      {errors[name] && (
        <small className="mnc-quote-error">{errors[name]}</small>
      )}
    </div>
  );

  return (
    <main className="mnc-quote-page">
      {/* HERO */}
      <section className="mnc-quote-hero">
        <div className="mnc-quote-hero-image" />

        <div className="mnc-quote-container mnc-quote-hero-content">
          <div className="mnc-quote-hero-copy">
            <Eyebrow>GET A QUOTE</Eyebrow>

            <h1>
              The Right Elevator
              <span>Starts With A Quote.</span>
            </h1>

            <p>
              Tell us about your project. Our team will help you explore
              suitable elevator solutions and quotation details.
            </p>

            <div className="mnc-quote-hero-points">
              <div>
                <span><Zap /></span>
                <p>Quick Response</p>
              </div>

              <div>
                <span><ShieldCheck /></span>
                <p>Tailored Solutions</p>
              </div>

              <div>
                <span><Layers3 /></span>
                <p>Clear Information</p>
              </div>
            </div>
          </div>

          <div className="mnc-quote-hero-note">
            <Sparkles />
            <span>Let's plan your next elevator project.</span>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="mnc-quote-main">
        <div className="mnc-quote-container mnc-quote-layout">

          {/* LEFT SIDEBAR */}
          <aside className="mnc-quote-sidebar">
            <div className="mnc-quote-sidebar-heading">
              <Eyebrow>YOUR PROJECT, OUR ATTENTION</Eyebrow>

              <h2>
                A Better Way To
                <span>Plan Your Elevator.</span>
              </h2>

              <p>
                Every building has different needs. Share your requirements
                so the proposed elevator solution can be evaluated accordingly.
              </p>
            </div>

            <div className="mnc-quote-benefits">
              {benefits.map((item) => {
                const Icon = item.icon;

                return (
                  <div className="mnc-quote-benefit" key={item.number}>
                    <div className="mnc-quote-benefit-icon">
                      <Icon />
                    </div>

                    <div className="mnc-quote-benefit-content">
                      <div className="mnc-quote-benefit-top">
                        <span>{item.number}</span>
                        <h3>{item.title}</h3>
                      </div>
                      <p>{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mnc-quote-sidebar-image">
              <img
                src="/assets/images/emi-installation/installation-overview.webp"
                alt="Modern elevator installation inside a building"
                loading="lazy"
              />

              <div className="mnc-quote-image-overlay">
                <div>
                  <span>EXPLORE OUR SOLUTIONS</span>
                  <h3>Designed Around Your Building.</h3>
                </div>
                <ArrowUpRight />
              </div>
            </div>

            <div className="mnc-quote-help">
              <div className="mnc-quote-help-icon">
                <Headset />
              </div>
              <div>
                <h3>Need Help With Your Requirements?</h3>
                <p>Our team can assist you with your enquiry.</p>
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">
                  Talk to our team <ArrowUpRight />
                </a>
              </div>
            </div>
          </aside>

          {/* FORM */}
          <div className="mnc-quote-form-card">
            <div className="mnc-quote-form-header">
              <div className="mnc-quote-form-header-icon">
                <FileText />
              </div>

              <div>
                <span className="mnc-quote-form-kicker">LET'S GET STARTED</span>
                <h2>Request Your Quote</h2>
                <p>
                  Complete the details below to help us understand your project.
                </p>
              </div>
            </div>

            <div className="mnc-quote-required-note">
              <span>*</span> Required fields
            </div>

            <form onSubmit={handleSubmit} noValidate>
              {/* SECTION 01 */}
              <div className="mnc-quote-form-section">
                <div className="mnc-quote-section-heading">
                  <div className="mnc-quote-section-number">01</div>
                  <div>
                    <h3>Project Information</h3>
                    <p>Tell us about your building and project location.</p>
                  </div>
                </div>

                <div className="mnc-quote-fields-grid">
                  {renderSelect(
                    "projectType",
                    "Project Type",
                    "Choose project type",
                    true
                  )}

                  {renderSelect(
                    "buildingType",
                    "Building Type",
                    "Choose building type",
                    true
                  )}

                  {renderInput({
                    name: "location",
                    label: "Project Location",
                    placeholder: "City, state or project address",
                    icon: MapPin,
                    required: true,
                  })}

                  {renderInput({
                    name: "floors",
                    label: "Number of Floors",
                    placeholder: "e.g. 5",
                    icon: Building2,
                    type: "number",
                    min: "1",
                    required: true,
                  })}

                  {renderInput({
                    name: "elevators",
                    label: "Number of Elevators",
                    placeholder: "e.g. 1",
                    icon: Layers3,
                    type: "number",
                    min: "1",
                    required: true,
                  })}
                </div>
              </div>

              {/* SECTION 02 */}
              <div className="mnc-quote-form-section">
                <div className="mnc-quote-section-heading">
                  <div className="mnc-quote-section-number">02</div>
                  <div>
                    <h3>Elevator Requirements</h3>
                    <p>Choose the elevator specifications you have in mind.</p>
                  </div>
                </div>

                <div className="mnc-quote-fields-grid">
                  {renderSelect(
                    "elevatorType",
                    "Elevator Type",
                    "Choose elevator type",
                    true
                  )}

                  {renderSelect(
                    "capacity",
                    "Passenger Capacity",
                    "Choose passenger capacity",
                    true
                  )}

                  {renderSelect(
                    "design",
                    "Preferred Design",
                    "Choose preferred finish"
                  )}

                  {renderSelect(
                    "budget",
                    "Approximate Budget",
                    "Choose budget range"
                  )}

                  {renderSelect(
                    "timeline",
                    "Expected Installation Timeline",
                    "Choose expected timeline"
                  )}
                </div>
              </div>

              {/* SECTION 03 */}
              <div className="mnc-quote-form-section">
                <div className="mnc-quote-section-heading">
                  <div className="mnc-quote-section-number">03</div>
                  <div>
                    <h3>Your Contact Details</h3>
                    <p>How can our team get in touch with you?</p>
                  </div>
                </div>

                <div className="mnc-quote-fields-grid">
                  {renderInput({
                    name: "name",
                    label: "Full Name",
                    placeholder: "Enter your full name",
                    icon: UserRound,
                    required: true,
                  })}

                  {renderInput({
                    name: "phone",
                    label: "Mobile Number",
                    placeholder: "10 digit mobile number",
                    icon: Phone,
                    type: "tel",
                    maxLength: "10",
                    required: true,
                  })}

                  {renderInput({
                    name: "email",
                    label: "Email Address",
                    placeholder: "Enter your email address",
                    icon: Mail,
                    type: "email",
                  })}

                  <div className="mnc-quote-field mnc-quote-field-full">
                    <label htmlFor="requirements">
                      Additional Requirements
                      <span className="mnc-quote-optional">OPTIONAL</span>
                    </label>

                    <div className="mnc-quote-input-wrap mnc-quote-textarea-wrap">
                      <PencilLine />
                      <textarea
                        id="requirements"
                        name="requirements"
                        rows="4"
                        placeholder="Share any special requirements, design preferences or other project details..."
                        value={form.requirements}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mnc-quote-form-bottom">
                <button type="submit" className="mnc-quote-submit">
                  <span>Submit Quote Request</span>
                  <Send />
                </button>

                <div className="mnc-quote-privacy">
                  <ShieldCheck />
                  <p>
                    Your information will be shared with our team to respond
                    to your enquiry.
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* BOTTOM STRIP */}
      <section className="mnc-quote-bottom">
        <div className="mnc-quote-container mnc-quote-bottom-inner">
          <div className="mnc-quote-bottom-icon">
            <CheckCircle2 />
          </div>

          <div>
            <h2>Have a project in mind?</h2>
            <p>Start by sharing your elevator requirements with us.</p>
          </div>

          <a href={`tel:+${WHATSAPP_NUMBER}`} className="mnc-quote-bottom-call">
            <Phone />
            <span>Call Our Team</span>
            <ArrowUpRight />
          </a>
        </div>
      </section>
    </main>
  );
};

export default GetQuote;
