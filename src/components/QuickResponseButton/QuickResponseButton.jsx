
import React, { useEffect, useRef, useState } from "react";

import {
  FaExclamationTriangle,
  FaTimes,
  FaPhoneAlt,
  FaWhatsapp,
  FaShieldAlt,
  FaBell,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";

import "./QuickResponseButton.css";

const QuickResponseButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const closeButtonRef = useRef(null);

  const supportNumber = "919686878652";

  const emergencyMessage =
    "Hello MNC ELEVATOR, I am stuck inside an elevator and need immediate assistance. Please help me.";

  const whatsappURL = `https://wa.me/${supportNumber}?text=${encodeURIComponent(
    emergencyMessage
  )}`;

  const safetySteps = [
    "Stay calm and do not panic.",
    "Press the elevator alarm or emergency button.",
    "Use the elevator intercom or emergency phone if available.",
    "Contact building management or the authorized rescue team.",
    "Never force the doors open or attempt to climb out.",
    "Wait inside for trained rescue personnel.",
  ];

  /* ==============================
     ESCAPE KEY
  ============================== */

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  /* ==============================
     FOCUS MANAGEMENT
  ============================== */

  useEffect(() => {
    if (isOpen) {
      closeButtonRef.current?.focus();
    }
  }, [isOpen]);

  return (
    <div className="mac-emergency-widget">

      {/* EMERGENCY POPUP */}

      {isOpen && (
        <div
          className="mac-emergency-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="mnc-emergency-title"
          aria-describedby="mnc-emergency-description"
        >

          {/* HEADER */}

          <div className="mac-emergency-header">

            <div className="mac-emergency-header-content">

              <div className="mac-emergency-icon">
                <FaShieldAlt />
              </div>

              <div>
                <span className="mac-emergency-label">
                  MNC ELEVATOR SUPPORT
                </span>

                <h3 id="mnc-emergency-title">
                  Emergency Assistance
                </h3>

                <p id="mnc-emergency-description">
                  Your safety comes first.
                </p>
              </div>

            </div>

            <button
              ref={closeButtonRef}
              type="button"
              className="mac-emergency-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close emergency assistance"
            >
              <FaTimes />
            </button>

          </div>

          {/* EMERGENCY ALERT */}

          <div className="mac-emergency-alert">
            <FaExclamationTriangle />

            <div>
              <h4>Stuck Inside an Elevator?</h4>

              <p>
                Stay calm and follow these important safety instructions.
              </p>
            </div>
          </div>

          {/* SAFETY INSTRUCTIONS */}

          <div className="mac-emergency-body">

            <h4 className="mac-emergency-section-title">
              <FaShieldAlt />
              What Should You Do?
            </h4>

            <div className="mac-emergency-steps">

              {safetySteps.map((step, index) => (
                <div
                  className="mac-emergency-step"
                  key={index}
                >
                  <span className="mac-step-number">
                    {index + 1}
                  </span>

                  <p>{step}</p>
                </div>
              ))}

            </div>

            {/* CONTACT ACTIONS */}

            <div className="mac-emergency-contact">

              <h4>Need Immediate Assistance?</h4>

              <p>
                Contact building management or the authorized
                elevator rescue team.
              </p>

              <a
                href={`tel:+${supportNumber}`}
                className="mac-emergency-call"
              >
                <FaPhoneAlt />
                Call MNC Support
                <FaArrowRight className="mac-action-arrow" />
              </a>

              <a
                href={whatsappURL}
                target="_blank"
                rel="noopener noreferrer"
                className="mac-emergency-whatsapp"
              >
                <FaWhatsapp />
                Request Help on WhatsApp
              </a>

            </div>

            {/* SAFETY NOTE */}

            <div className="mac-emergency-note">
              <FaBell />

              <p>
                <strong>Important:</strong> Never attempt to rescue
                yourself by opening elevator doors or climbing out.
                Wait for trained rescue personnel.
              </p>
            </div>

            {/* INDIA EMERGENCY HELPLINE */}

            <a
              href="tel:112"
              className="mac-emergency-helpline"
            >
              <FaPhoneAlt />
              India Emergency Helpline: 112
            </a>

          </div>

          {/* FOOTER */}

          <div className="mac-emergency-footer">
            <FaCheckCircle />
            Your safety comes first.
          </div>

        </div>
      )}

      {/* FLOATING BUTTON */}

      <button
        type="button"
        className={`mac-emergency-toggle ${
          isOpen ? "active" : ""
        }`}
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={
          isOpen
            ? "Close emergency assistance"
            : "Open emergency assistance"
        }
        aria-expanded={isOpen}
        aria-controls="mnc-emergency-panel"
      >
        {isOpen ? <FaTimes /> : <FaExclamationTriangle />}

        {!isOpen && (
          <span className="mac-emergency-pulse"></span>
        )}
      </button>

    </div>
  );
};

export default QuickResponseButton;
