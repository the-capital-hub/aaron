
import React, { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import {
  FaChevronDown,
  FaArrowRight,
  FaBars,
  FaTimes,
  FaCalendarAlt,
  FaSearch,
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
  FaProjectDiagram,
  FaQuestionCircle,
  FaCreditCard,
} from "react-icons/fa";

import "./Navbar.css";

/* ==============================
   PRODUCTS
============================== */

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

/* ==============================
   SERVICES
============================== */

const services = [
  { name: "Elevator Installation", path: "/services/installation", icon: FaTools },
  { name: "Elevator Maintenance", path: "/services/maintenance", icon: FaWrench },
  { name: "Annual Maintenance Contract", path: "/maintenance-amc", icon: FaSyncAlt },
  { name: "Elevator Modernization", path: "/elevator-modernization", icon: FaBuilding },
  { name: "Elevator Repair", path: "/services/repair", icon: FaTools },
  { name: "Technical Support", path: "/services/technical-support", icon: FaHeadset },
];

/* ==============================
   RESOURCES
============================== */

const resources = [
  {
    name: "EMI & Installation",
    description: "Explore EMI arrangements and understand the elevator installation process.",
    path: "/emi-installation",
    icon: FaCreditCard,
    tag: "FINANCING & INSTALLATION",
    action: "Explore Details",
  },
  {
    name: "Our Working Process",
    description: "Understand the stages involved in planning, installation and handover.",
    path: "/working-process",
    icon: FaProjectDiagram,
    tag: "OUR APPROACH",
    action: "View Our Process",
  },
  {
    name: "Frequently Asked Questions",
    description: "Find answers to common questions about elevators and our services.",
    path: "/faqs",
    icon: FaQuestionCircle,
    tag: "HELP & INFORMATION",
    action: "Find Answers",
  },
];

/* ==============================
   MAIN NAVIGATION
============================== */

const navigation = [
  { name: "Home", path: "/", type: "link" },
  { name: "About Us", path: "/about", type: "link" },
  { name: "Products", type: "dropdown", dropdown: "products" },
  { name: "Services", type: "dropdown", dropdown: "services" },
  { name: "Projects", path: "/projects", type: "link" },
  { name: "Resources", type: "dropdown", dropdown: "resources" },
  { name: "Contact", path: "/contact", type: "link" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const navigate = useNavigate();

  /* ==============================
     SCROLL EFFECT
  ============================== */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 35);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* ==============================
     ESCAPE KEY
  ============================== */

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeMenus();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  /* ==============================
     BODY SCROLL LOCK
  ============================== */

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  /* ==============================
     CLOSE MENUS
  ============================== */

  const closeMenus = () => {
    setActiveDropdown(null);
    setMobileOpen(false);
    setMobileDropdown(null);
    setSearchOpen(false);
  };

  /* ==============================
     DROPDOWN HANDLERS
  ============================== */

  const toggleDesktopDropdown = (name) => {
    setActiveDropdown((current) => (
      current === name ? null : name
    ));
  };

  const toggleMobileDropdown = (name) => {
    setMobileDropdown((current) => (
      current === name ? null : name
    ));
  };

  /* ==============================
     SEARCH
  ============================== */

  const handleSearch = (event) => {
    event.preventDefault();

    const query = searchValue.trim();

    if (!query) return;

    navigate(`/search?q=${encodeURIComponent(query)}`);

    setSearchValue("");
    closeMenus();
  };

  /* ==============================
     PRODUCTS MEGA MENU
  ============================== */

  const renderProductsMenu = () => (
    <div
      className={`mega-menu mnc-products-menu ${
        activeDropdown === "products" ? "mega-menu-open" : ""
      }`}
      onMouseEnter={() => setActiveDropdown("products")}
    >
      <div className="mnc-mega-container">

        <div className="mnc-mega-heading">
          <div>
            <span className="mega-eyebrow">OUR PRODUCTS</span>
            <h3>Explore Our Elevator Range</h3>
            <p>
              Discover elevator solutions for residential,
              commercial and specialized building requirements.
            </p>
          </div>

          <Link
            to="/products"
            className="mnc-mega-view-all"
            onClick={closeMenus}
          >
            View All Products <FaArrowRight />
          </Link>
        </div>

        <div className="mnc-product-menu-grid">
          {products.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                to={item.path}
                key={item.name}
                className="mnc-product-menu-card"
                onClick={closeMenus}
              >
                <span className="mnc-menu-icon">
                  <Icon />
                </span>

                <span className="mnc-menu-card-title">
                  {item.name}
                </span>

                <FaArrowRight className="mnc-menu-card-arrow" />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );

  /* ==============================
     SERVICES MEGA MENU
  ============================== */

  const renderServicesMenu = () => (
    <div
      className={`mega-menu mnc-services-menu ${
        activeDropdown === "services" ? "mega-menu-open" : ""
      }`}
      onMouseEnter={() => setActiveDropdown("services")}
    >
      <div className="mnc-mega-container">

        <div className="mnc-mega-heading">
          <div>
            <span className="mega-eyebrow">OUR SERVICES</span>
            <h3>Complete Elevator Care</h3>
            <p>
              Professional support for elevator installation,
              maintenance, modernization and repair.
            </p>
          </div>

          <Link
            to="/services"
            className="mnc-mega-view-all"
            onClick={closeMenus}
          >
            View All Services <FaArrowRight />
          </Link>
        </div>

        <div className="mnc-service-menu-grid">
          {services.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                to={item.path}
                key={item.name}
                className="mnc-service-menu-card"
                onClick={closeMenus}
              >
                <span className="mnc-menu-icon">
                  <Icon />
                </span>

                <span className="mnc-menu-card-title">
                  {item.name}
                </span>

                <FaArrowRight className="mnc-menu-card-arrow" />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );

  /* ==============================
     RESOURCES MEGA MENU
  ============================== */

  const renderResourcesMenu = () => (
    <div
      className={`mega-menu mnc-resources-menu ${
        activeDropdown === "resources" ? "mega-menu-open" : ""
      }`}
      onMouseEnter={() => setActiveDropdown("resources")}
    >
      <div className="mnc-resources-container">

        <div className="mnc-resources-header">
          <div>
            <span className="mega-eyebrow">MNC ELEVATOR RESOURCES</span>
            <h3>Everything You Need To Know</h3>
            <p>
              Helpful information to understand, plan and manage
              your elevator project.
            </p>
          </div>

          <div className="mnc-resources-header-mark">
            <FaBuilding />
          </div>
        </div>

        <div className="mnc-resource-cards">
          {resources.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                to={item.path}
                key={item.name}
                className="mnc-resource-card"
                onClick={closeMenus}
              >
                <div className="mnc-resource-card-top">
                  <span className="mnc-resource-card-icon">
                    <Icon />
                  </span>

                  <FaArrowRight className="mnc-resource-top-arrow" />
                </div>

                <span className="mnc-resource-tag">
                  {item.tag}
                </span>

                <h4>{item.name}</h4>

                <p>{item.description}</p>

                <span className="mnc-resource-card-action">
                  {item.action}
                  <FaArrowRight />
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mnc-resources-footer">
          <div className="mnc-resources-footer-content">
            <span className="mnc-resources-footer-icon">
              <FaHeadset />
            </span>

            <div>
              <h4>Need More Information?</h4>
              <p>Connect with our team for assistance with your enquiry.</p>
            </div>
          </div>

          <Link
            to="/contact"
            className="mnc-resources-contact"
            onClick={closeMenus}
          >
            Contact Our Team <FaArrowRight />
          </Link>
        </div>
      </div>
    </div>
  );

  /* ==============================
     MOBILE SUBMENU
  ============================== */

  const renderMobileSubmenu = (type) => {
    if (type === "products") {
      return (
        <>
          <Link
            to="/products"
            className="mnc-mobile-overview"
            onClick={closeMenus}
          >
            All Products <FaArrowRight />
          </Link>

          {products.map((item) => (
            <Link
              to={item.path}
              key={item.name}
              onClick={closeMenus}
            >
              {item.name}
            </Link>
          ))}
        </>
      );
    }

    if (type === "services") {
      return (
        <>
          <Link
            to="/services"
            className="mnc-mobile-overview"
            onClick={closeMenus}
          >
            All Services <FaArrowRight />
          </Link>

          {services.map((item) => (
            <Link
              to={item.path}
              key={item.name}
              onClick={closeMenus}
            >
              {item.name}
            </Link>
          ))}
        </>
      );
    }

    return resources.map((item) => (
      <Link
        to={item.path}
        key={item.name}
        onClick={closeMenus}
      >
        {item.name}
      </Link>
    ));
  };

  return (
    <header
      className={`aaron-header ${scrolled ? "is-scrolled" : ""}`}
      onMouseLeave={() => setActiveDropdown(null)}
    >
      <div className="aaron-nav-wrap">

        <div className="aaron-container">
          <nav className="aaron-navbar">

            {/* BRAND LOGO */}

            <Link
              to="/"
              className="aaron-logo"
              onClick={closeMenus}
              aria-label="MNC ELEVATOR home"
            >
              <img
                src="/images/logo1.png"
                alt="MNC ELEVATOR"
              />
            </Link>

            {/* DESKTOP NAVIGATION */}

            <div className="desktop-navigation">
              {navigation.map((item) => (
                <div
                  className={`nav-item ${
                    activeDropdown === item.dropdown ? "active" : ""
                  }`}
                  key={item.name}
                  onMouseEnter={() => {
                    setActiveDropdown(item.dropdown || null);
                  }}
                >
                  {item.type === "dropdown" ? (
                    <button
                      type="button"
                      className={`nav-link nav-dropdown-trigger ${
                        activeDropdown === item.dropdown ? "selected" : ""
                      }`}
                      onClick={() => toggleDesktopDropdown(item.dropdown)}
                      aria-expanded={activeDropdown === item.dropdown}
                    >
                      {item.name}

                      <FaChevronDown
                        className={`nav-chevron ${
                          activeDropdown === item.dropdown ? "rotate" : ""
                        }`}
                      />
                    </button>
                  ) : (
                    <NavLink
                      to={item.path}
                      end={item.path === "/"}
                      className={({ isActive }) =>
                        `nav-link ${isActive ? "selected" : ""}`
                      }
                      onClick={closeMenus}
                    >
                      {item.name}
                    </NavLink>
                  )}
                </div>
              ))}
            </div>

            {/* DESKTOP ACTIONS */}

            <div className="nav-actions">
              <button
                type="button"
                className="nav-search-btn"
                onClick={() => {
                  setSearchOpen((prev) => !prev);
                  setActiveDropdown(null);
                }}
                aria-label="Search website"
                aria-expanded={searchOpen}
              >
                <FaSearch />
              </button>

              <Link
                to="/appointment"
                className="nav-visit-btn"
                onClick={closeMenus}
              >
                <FaCalendarAlt />
                <span>Book a Site Visit</span>
              </Link>

              <Link
                to="/get-quote"
                className="nav-quote-btn"
                onClick={closeMenus}
              >
                <span>Get a Quote</span>
                <FaArrowRight />
              </Link>
            </div>

            {/* MOBILE MENU BUTTON */}

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <FaBars />
            </button>
          </nav>
        </div>

        {/* DESKTOP MEGA MENUS */}

        {renderProductsMenu()}
        {renderServicesMenu()}
        {renderResourcesMenu()}

        {/* SEARCH PANEL */}

        <div className={`nav-search-panel ${searchOpen ? "show-search" : ""}`}>
          <form onSubmit={handleSearch}>
            <FaSearch />

            <input
              type="search"
              placeholder="Search products and services..."
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              aria-label="Search products and services"
            />

            <button type="submit">Search</button>
          </form>
        </div>
      </div>

      {/* MOBILE OVERLAY */}

      <div
        className={`mobile-overlay ${mobileOpen ? "overlay-open" : ""}`}
        onClick={closeMenus}
      />

      {/* MOBILE DRAWER */}

      <aside
        className={`mobile-drawer ${mobileOpen ? "drawer-open" : ""}`}
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-drawer-header">
          <Link to="/" onClick={closeMenus}>
            <img src="/images/logo1.png" alt="MNC ELEVATOR" />
          </Link>

          <button
            type="button"
            onClick={closeMenus}
            aria-label="Close menu"
          >
            <FaTimes />
          </button>
        </div>

        <div className="mobile-drawer-body">
          {navigation.map((item) => {
            const isDropdown = item.type === "dropdown";

            return (
              <div className="mobile-nav-item" key={item.name}>
                {isDropdown ? (
                  <>
                    <button
                      type="button"
                      className="mobile-nav-link"
                      onClick={() => toggleMobileDropdown(item.dropdown)}
                      aria-expanded={mobileDropdown === item.dropdown}
                    >
                      {item.name}

                      <FaChevronDown
                        className={
                          mobileDropdown === item.dropdown ? "rotate" : ""
                        }
                      />
                    </button>

                    <div
                      className={`mobile-submenu ${
                        mobileDropdown === item.dropdown ? "submenu-open" : ""
                      }`}
                    >
                      {renderMobileSubmenu(item.dropdown)}
                    </div>
                  </>
                ) : (
                  <NavLink
                    to={item.path}
                    end={item.path === "/"}
                    className="mobile-nav-link"
                    onClick={closeMenus}
                  >
                    {item.name}
                  </NavLink>
                )}
              </div>
            );
          })}
        </div>

        {/* MOBILE ACTIONS */}

        <div className="mobile-drawer-actions">
          <Link
            to="/appointment"
            className="nav-visit-btn"
            onClick={closeMenus}
          >
            <FaCalendarAlt />
            <span>Book a Site Visit</span>
          </Link>

          <Link
            to="/get-quote"
            className="nav-quote-btn"
            onClick={closeMenus}
          >
            <span>Get a Quote</span>
            <FaArrowRight />
          </Link>
        </div>
      </aside>
    </header>
  );
};

export default Navbar;
