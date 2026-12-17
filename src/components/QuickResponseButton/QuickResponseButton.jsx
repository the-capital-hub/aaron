
import React, { useState } from "react";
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

  const supportNumber = "917592056788";

  const emergencyMessage =
    "Hello MAC ELEVATOR, I am stuck inside an elevator and need immediate assistance. Please help me.";

  const whatsappURL = `https://wa.me/${supportNumber}?text=${encodeURIComponent(
    emergencyMessage
  )}`;

  const safetySteps = [
    "Stay calm and do not panic.",
    "Press the elevator alarm or emergency button.",
    "Use the elevator intercom or emergency phone if available.",
    "Call the building management or authorized rescue team.",
    "Never force the doors open or attempt to climb out.",
    "Wait inside for trained assistance.",
  ];

  return (
    <div className="mac-emergency-widget">

      {/* Emergency Popup */}

      {isOpen && (
        <div className="mac-emergency-panel">

          {/* Header */}

          <div className="mac-emergency-header">

            <div className="mac-emergency-header-content">
              <div className="mac-emergency-icon">
                <FaShieldAlt />
              </div>

              <div>
                <span className="mac-emergency-label">
                  MAC ELEVATOR SUPPORT
                </span>

                <h3>Emergency Assistance</h3>

                <p>We're here to help you stay safe.</p>
              </div>
            </div>

            <button
              className="mac-emergency-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close emergency assistance"
            >
              <FaTimes />
            </button>

          </div>

          {/* Emergency Alert */}

          <div className="mac-emergency-alert">
            <FaExclamationTriangle />

            <div>
              <h4>Stuck Inside an Elevator?</h4>
              <p>
                Don't panic. Follow these important safety instructions.
              </p>
            </div>
          </div>

          {/* Safety Instructions */}

          <div className="mac-emergency-body">

            <h4 className="mac-emergency-section-title">
              <FaShieldAlt />
              What Should You Do?
            </h4>

            <div className="mac-emergency-steps">

              {safetySteps.map((step, index) => (
                <div className="mac-emergency-step" key={index}>

                  <span className="mac-step-number">
                    {index + 1}
                  </span>

                  <p>{step}</p>

                </div>
              ))}

            </div>

            {/* Contact Actions */}

            <div className="mac-emergency-contact">

              <h4>Need Immediate Assistance?</h4>

              <p>
                Contact the building management or authorized
                elevator rescue team.
              </p>

              <a
                href={`tel:+${supportNumber}`}
                className="mac-emergency-call"
              >
                <FaPhoneAlt />
                Call Support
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

            {/* Safety Note */}

            <div className="mac-emergency-note">
              <FaBell />

              <p>
                <strong>Important:</strong> Never attempt to rescue
                yourself by opening elevator doors or climbing out.
                Wait for trained personnel.
              </p>
            </div>

            <a
              href="tel:112"
              className="mac-emergency-helpline"
            >
              <FaPhoneAlt />
              India Emergency Helpline: 112
            </a>

          </div>

          {/* Footer */}

          <div className="mac-emergency-footer">
            <FaCheckCircle />
            Your safety comes first.
          </div>

        </div>
      )}

      {/* Floating Button */}

      <button
        className={`mac-emergency-toggle ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={
          isOpen ? "Close emergency assistance" : "Open emergency assistance"
        }
        aria-expanded={isOpen}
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
