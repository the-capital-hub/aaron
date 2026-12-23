
import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import "./WhatsAppButton.css";

const WhatsAppButton = () => {
  const phoneNumber = "919686878652";

  const message = encodeURIComponent(
    "Hello MNC ELEVATOR, I want to know more about your elevator solutions."
  );

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappURL}
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with MNC ELEVATOR on WhatsApp"
      title="Chat with MNC ELEVATOR"
    >
      <FaWhatsapp className="whatsapp-icon" />
      <span className="whatsapp-tooltip">
        Chat with us
      </span>
    </a>
  );
};

export default WhatsAppButton;
