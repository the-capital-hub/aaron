
import React from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaArrowUp,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaHome,
  FaUsers,
  FaBuilding,
  FaHospital,
  FaBox,
  FaCar,
  FaLayerGroup,
  FaGlassMartiniAlt,
  FaTools,
  FaWrench,
  FaSyncAlt,
  FaHeadset,
  FaChevronRight,
} from "react-icons/fa";
import "./Footer.css";

const quickLinks = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Products", "/products"],
  ["Services", "/services"],
  ["Projects", "/projects"],
  ["FAQs", "/faqs"],
  ["Contact Us", "/contact"],
];

const products = [
  { name: "Home Elevators", path: "/products/home-elevators", icon: FaHome },
  { name: "Passenger Elevators", path: "/products/passenger-elevators", icon: FaUsers },
  { name: "Glass Elevators", path: "/products/glass-elevators", icon: FaGlassMartiniAlt },
  { name: "Capsule Elevators", path: "/products/capsule-elevators", icon: FaLayerGroup },
  { name: "Hospital Elevators", path: "/products/hospital-elevators", icon: FaHospital },
  { name: "Goods Elevators", path: "/products/goods-elevators", icon: FaBox },
  { name: "Car Elevators", path: "/products/car-elevators", icon: FaCar },
  { name: "MRL Elevators", path: "/products/mrl-elevators", icon: FaBuilding },
];

const services = [
  { name: "Elevator Installation", path: "/services/installation", icon: FaTools },
  { name: "Elevator Maintenance", path: "/services/maintenance", icon: FaWrench },
  { name: "Annual Maintenance Contract", path: "/maintenance-amc", icon: FaSyncAlt },
  { name: "Elevator Modernization", path: "/elevator-modernization", icon: FaLayerGroup },
  { name: "Elevator Repair", path: "/services/repair", icon: FaTools },
  { name: "Technical Support", path: "/services/technical-support", icon: FaHeadset },
];

const Footer = () => {
  const year = new Date().getFullYear();

  const address =
    "No. 774, R K Nilaya, 2nd Floor, 1st Main, 4th Cross, ITI Layout, Bengaluru 560068";

  const mapUrl =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      "No. 774, R K Nilaya, 2nd Floor, 1st Main, 4th Cross, ITI Layout, Bengaluru 560068"
    );

  const mapEmbedUrl =
    "https://maps.google.com/maps?q=" +
    encodeURIComponent(
      "No. 774 R K Nilaya, 1st Main, 4th Cross, ITI Layout, Bengaluru 560068"
    ) +
    "&t=&z=15&ie=UTF8&iwloc=&output=embed";

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="aaron-footer">

      {/* MAIN FOOTER */}

      <div className="af-main">
        <div className="af-container af-main-grid">

          {/* BRAND */}

          <div className="af-brand">
            <Link to="/" className="af-logo" aria-label="MNC ELEVATOR home">
              <img src="/images/logo1.png" alt="MNC ELEVATOR" />
            </Link>

            <h3 className="af-tagline">
              QUALITY. PRECISION. PERFORMANCE.
            </h3>

            <p className="af-description">
              MNC ELEVATOR delivers elevator solutions for residential,
              commercial and industrial spaces. Our focus is on quality,
              safety, reliable installation and dependable service.
            </p>
          </div>

          {/* QUICK LINKS */}

          <div className="af-column">
            <h3 className="af-heading">Quick Links</h3>
            <span className="af-heading-line" />

            <ul className="af-links">
              {quickLinks.map(([name, path]) => (
                <li key={name}>
                  <Link to={path}>
                    <FaChevronRight />
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* PRODUCTS */}

          <div className="af-column">
            <h3 className="af-heading">Our Products</h3>
            <span className="af-heading-line" />

            <ul className="af-links">
              {products.map(({ name, path, icon: Icon }) => (
                <li key={name}>
                  <Link to={path}>
                    <Icon />
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* SERVICES */}

          <div className="af-column">
            <h3 className="af-heading">Our Services</h3>
            <span className="af-heading-line" />

            <ul className="af-links">
              {services.map(({ name, path, icon: Icon }) => (
                <li key={name}>
                  <Link to={path}>
                    <Icon />
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* OFFICE */}

          <div className="af-office">
            <h3 className="af-office-heading">
              <FaMapMarkerAlt />
              <span>HEAD OFFICE</span>
              <strong>BENGALURU</strong>
            </h3>

            <div className="af-office-card">

              {/* ADDRESS */}

              <div className="af-contact-row">
                <div className="af-contact-icon">
                  <FaMapMarkerAlt />
                </div>

                <p>{address}</p>
              </div>

              {/* PHONE */}

              <div className="af-contact-row">
                <div className="af-contact-icon">
                  <FaPhoneAlt />
                </div>

                <div className="af-contact-content">
                  <a href="tel:+919686878652">
                    +91 96868 78652
                  </a>
                  <a href="tel:+919880600442">
                    +91 98806 00442
                  </a>
                  <a href="tel:+918068446667">
                    Office: +91 80 68446667
                  </a>
                </div>
              </div>

              {/* EMAIL */}

              <div className="af-contact-row">
                <div className="af-contact-icon">
                  <FaEnvelope />
                </div>

                <div className="af-contact-content">
                  <Link to="mailto:info@mncelevator.com">
                    info@mncelevator.com
                  </Link>
                  <Link to="mailto:service@mncelevator.com">
                    service@mncelevator.com
                  </Link>
                </div>
              </div>

              {/* MAP */}

              <div className="af-map">
                <iframe
                  title="MNC ELEVATOR Bengaluru Head Office Location"
                  src={mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />

                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="af-map-button"
                >
                  Open in Maps <FaArrowRight />
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* SOLUTIONS STRIP */}

      <div className="af-network">
        <div className="af-container af-network-inner">

          <div className="af-network-title">
            <FaBuilding className="af-network-icon" />

            <div>
              <span>ENGINEERED FOR EVERY SPACE</span>
              <h3>
                ELEVATOR SOLUTIONS FOR
                <strong> EVERY NEED</strong>
              </h3>
            </div>
          </div>

          <div className="af-network-benefits">
            <span><FaHome /> Residential</span>
            <span><FaBuilding /> Commercial</span>
            <span><FaTools /> Industrial</span>
            <span><FaHeadset /> Service Support</span>
          </div>

        </div>
      </div>

      {/* BOTTOM BAR */}

      <div className="af-bottom">
        <div className="af-container af-bottom-inner">

          <p>
            © {year} MNC ELEVATOR. All Rights Reserved.
          </p>

          <div className="af-legal">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <span />
            <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
            <span />
            <Link to="/sitemap">Sitemap</Link>
          </div>

          <button
            type="button"
            className="af-back-top"
            onClick={scrollTop}
            aria-label="Back to top"
          >
            <FaArrowUp />
          </button>

        </div>
      </div>

    </footer>
  );
};

export default Footer;
