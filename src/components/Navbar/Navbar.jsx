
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
} from "react-icons/fa";
import "./Navbar.css";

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
  { name: "Elevator Modernization", path: "/elevator-modernization", icon: FaBuilding },
  { name: "Elevator Repair", path: "/services/repair", icon: FaTools },
  { name: "Technical Support", path: "/services/technical-support", icon: FaHeadset },
];

const navigation = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Products", path: "/products", dropdown: "products" },
  { name: "Services", path: "/services", dropdown: "services" },
  { name: "Projects", path: "/projects" },
  { name: "FAQs", path: "/faqs" },
  { name: "Contact Us", path: "/contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 35);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeMenus();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMenus = () => {
    setActiveDropdown(null);
    setMobileOpen(false);
    setMobileDropdown(null);
    setSearchOpen(false);
  };

  const handleSearch = (event) => {
    event.preventDefault();

    const query = searchValue.trim();

    if (!query) return;

    navigate(`/search?q=${encodeURIComponent(query)}`);
    setSearchValue("");
    closeMenus();
  };

  const renderDropdown = (type) => {
    const isProducts = type === "products";
    const items = isProducts ? products : services;

    return (
      <div
        className={`mega-menu ${
          activeDropdown === type ? "mega-menu-open" : ""
        }`}
        onMouseEnter={() => setActiveDropdown(type)}
      >
        {isProducts ? (
          <div className="mega-inner">
            <div className="mega-feature">
              <div className="mega-feature-image">
                <img
                  src="/images/mega-elevator.png"
                  alt="Premium elevator installation"
                />
              </div>

              <div className="mega-feature-content">
                <span className="mega-eyebrow">OUR PRODUCTS</span>

                <h3>Complete Elevator Solutions</h3>

                <p>
                  Explore elevator solutions for residential,
                  commercial and industrial spaces.
                </p>

                <Link to="/products" onClick={closeMenus}>
                  View All Products <FaArrowRight />
                </Link>
              </div>
            </div>

            <div className="mega-product-grid">
              {items.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    to={item.path}
                    key={item.name}
                    className="mega-product-card"
                    onClick={closeMenus}
                  >
                    <Icon className="mega-product-icon" />
                    <span>{item.name}</span>
                    <FaArrowRight className="mega-product-arrow" />
                  </Link>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="services-mega-inner">
            <div className="services-mega-heading">
              <span className="mega-eyebrow">OUR SERVICES</span>
              <h3>Complete Elevator Care</h3>
              <p>
                Professional elevator support from installation
                to maintenance and modernization.
              </p>
            </div>

            <div className="services-mega-grid">
              {items.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    to={item.path}
                    key={item.name}
                    className="service-menu-link"
                    onClick={closeMenus}
                  >
                    <Icon />
                    <span>{item.name}</span>
                    <FaArrowRight className="service-arrow" />
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <header
      className={`aaron-header ${scrolled ? "is-scrolled" : ""}`}
      onMouseLeave={() => setActiveDropdown(null)}
    >
      <div className="aaron-nav-wrap">
        <div className="aaron-container">
          <nav className="aaron-navbar">

            {/* ORIGINAL BRAND LOGO */}

            <Link
              to="/"
              className="aaron-logo"
              onClick={closeMenus}
              aria-label="Aaron Elevators home"
            >
              <img src="/images/logo1.png" alt="Aaron Elevators" />
            </Link>

            {/* DESKTOP NAVIGATION */}

            <div className="desktop-navigation">
              {navigation.map((item) => (
                <div
                  className={`nav-item ${
                    activeDropdown === item.dropdown ? "active" : ""
                  }`}
                  key={item.name}
                  onMouseEnter={() =>
                    setActiveDropdown(item.dropdown || null)
                  }
                >
                  {item.dropdown ? (
                    <button
                      className={`nav-link nav-dropdown-trigger ${
                        activeDropdown === item.dropdown ? "selected" : ""
                      }`}
                      onClick={() =>
                        setActiveDropdown(
                          activeDropdown === item.dropdown
                            ? null
                            : item.dropdown
                        )
                      }
                      aria-expanded={activeDropdown === item.dropdown}
                    >
                      {item.name}
                      <FaChevronDown className="nav-chevron" />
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

            {/* NAVIGATION ACTIONS */}

            <div className="nav-actions">
              <button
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
                to="/contact?type=site-visit"
                className="nav-visit-btn"
                onClick={closeMenus}
              >
                <FaCalendarAlt />
                <span>Book a Site Visit</span>
              </Link>

              <Link
                to="/contact?type=quote"
                className="nav-quote-btn"
                onClick={closeMenus}
              >
                <span>Get a Quote</span>
                <FaArrowRight />
              </Link>
            </div>

            {/* MOBILE MENU BUTTON */}

            <button
              className="mobile-menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <FaBars />
            </button>
          </nav>
        </div>

        {/* MEGA MENUS */}

        {renderDropdown("products")}
        {renderDropdown("services")}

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
            <img src="/images/logo1.png" alt="Aaron Elevators" />
          </Link>

          <button onClick={closeMenus} aria-label="Close menu">
            <FaTimes />
          </button>
        </div>

        <div className="mobile-drawer-body">
          {navigation.map((item) => {
            const hasDropdown = Boolean(item.dropdown);
            const children =
              item.dropdown === "products" ? products : services;

            return (
              <div className="mobile-nav-item" key={item.name}>
                {hasDropdown ? (
                  <>
                    <button
                      className="mobile-nav-link"
                      onClick={() =>
                        setMobileDropdown(
                          mobileDropdown === item.dropdown
                            ? null
                            : item.dropdown
                        )
                      }
                      aria-expanded={mobileDropdown === item.dropdown}
                    >
                      {item.name}
                      <FaChevronDown />
                    </button>

                    <div
                      className={`mobile-submenu ${
                        mobileDropdown === item.dropdown ? "submenu-open" : ""
                      }`}
                    >
                      {children.map((child) => (
                        <Link
                          to={child.path}
                          key={child.name}
                          onClick={closeMenus}
                        >
                          {child.name}
                        </Link>
                      ))}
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

        <div className="mobile-drawer-actions">
          <Link
            to="/contact?type=site-visit"
            className="nav-visit-btn"
            onClick={closeMenus}
          >
            <FaCalendarAlt />
            Book a Site Visit
          </Link>

          <Link
            to="/contact?type=quote"
            className="nav-quote-btn"
            onClick={closeMenus}
          >
            Get a Quote <FaArrowRight />
          </Link>
        </div>
      </aside>
    </header>
  );
};

export default Navbar;
