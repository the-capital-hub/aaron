
import React from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaArrowUp,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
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
  FaGlobeAsia,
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

const cities = [
  "Delhi", "Mumbai", "Navi Mumbai", "Thane", "Pune",
  "Bengaluru", "Chennai", "Hyderabad", "Kolkata", "Ahmedabad",
  "Surat", "Vadodara", "Jaipur", "Lucknow", "Chandigarh",
  "Noida", "Gurugram", "Faridabad", "Ghaziabad", "Indore",
  "Bhopal", "Nagpur", "Nashik", "Raipur", "Ranchi", "Patna",
  "Bhubaneswar", "Visakhapatnam", "Vijayawada", "Coimbatore",
  "Madurai", "Mangaluru", "Goa", "Thiruvananthapuram",
  "Kollam", "Pathanamthitta", "Alappuzha", "Kottayam",
  "Idukki", "Ernakulam", "Kochi", "Thrissur", "Palakkad",
  "Malappuram", "Calicut", "Kannur", "Kasaragod", "Keralam",
];

const Footer = () => {
  const year = new Date().getFullYear();

  const mapUrl =
    "https://www.google.com/maps/search/?api=1&query=Building+No.100+KHB+Colony+Koramangala+Bengaluru+Karnataka+560095";

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="aaron-footer">

      {/* MAIN FOOTER */}

      <div className="af-main">
        <div className="af-container">

          {/* BRAND */}

          <div className="af-brand">
            <Link to="/" className="af-logo" aria-label="MNC ELEVATOR home">
              <img
                src="/images/logo1.png"
                alt="MNC ELEVATOR"
              />
            </Link>

            <h3 className="af-tagline">
              QUALITY. PRECISION. PERFORMANCE.
            </h3>

            <p className="af-description">
              Discover dependable elevator solutions for residential,
              commercial and industrial spaces. From modern home lifts
              to passenger and goods elevators, MNC ELEVATOR focuses
              on quality, functionality and reliable elevator services.
            </p>

            <div className="af-socials">
              <a href="#" aria-label="LinkedIn">
                <FaLinkedinIn />
              </a>
              <a href="#" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="#" aria-label="YouTube">
                <FaYoutube />
              </a>
              <a href="#" aria-label="Facebook">
                <FaFacebookF />
              </a>
            </div>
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
              <strong> BENGALURU</strong>
            </h3>

            <div className="af-office-card">

              <div className="af-contact-row">
                <div className="af-contact-icon">
                  <FaMapMarkerAlt />
                </div>

                <p>
                  Building No.100, 2nd Floor, Opp. Emerald Suites,
                  KHB Colony, 5th Block, Koramangala,
                  Bengaluru, Karnataka - 560095
                </p>
              </div>

              <div className="af-contact-row">
                <div className="af-contact-icon">
                  <FaPhoneAlt />
                </div>

                <div className="af-phone-list">
                  <a href="tel:+917592056788">+91 75920 56788</a>
                  <span />
                  <a href="tel:+916362034164">+91 63620 34164</a>
                </div>
              </div>

              <div className="af-contact-row">
                <div className="af-contact-icon">
                  <FaEnvelope />
                </div>

                <a href="mailto:info@aaronelevators.com">
                  info@aaronelevators.com
                </a>
              </div>

              <div className="af-map">
                <iframe
                  title="MNC ELEVATOR Bengaluru Office"
                  src="https://maps.google.com/maps?q=KHB%20Colony%205th%20Block%20Koramangala%20Bengaluru&t=&z=15&ie=UTF8&iwloc=&output=embed"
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

      {/* PAN INDIA NETWORK */}

      <div className="af-network">
        <div className="af-container">

          <div className="af-network-top">

            <div className="af-network-title">
              <FaGlobeAsia className="af-india-icon" />

              <span className="af-network-divider" />

              <h3>
                PAN INDIA NETWORK &
                <strong> REGIONAL SERVICE CENTERS</strong>
              </h3>
            </div>

            <div className="af-network-benefits">
              <span><FaHeadset /> Nationwide Support</span>
              <i />
              <span><FaBuilding /> Reliable Service</span>
              <i />
              <span><FaArrowRight /> Faster Response</span>
            </div>

          </div>

          <div className="af-city-list">
            {cities.map((city, index) => (
              <React.Fragment key={city}>
                <span>{city}</span>
                {index !== cities.length - 1 && (
                  <i className="af-city-separator">|</i>
                )}
              </React.Fragment>
            ))}
          </div>

        </div>
      </div>

      {/* BOTTOM BAR */}

      <div className="af-bottom">
        <div className="af-container af-bottom-inner">

          <p>
            © {year} The Capital Hub. All Rights Reserved.
          </p>

          <div className="af-legal">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <span />
            <Link to="/terms-and-conditions">Terms & Conditions</Link>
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
