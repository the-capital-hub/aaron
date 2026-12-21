
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Link,
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";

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

const navigation = [
  { name: "Home", path: "/", type: "link" },
  { name: "About Us", path: "/about", type: "link" },
  { name: "Products", type: "dropdown", dropdown: "products" },
  { name: "Services", type: "dropdown", dropdown: "services" },
  { name: "Projects", path: "/projects", type: "link" },
  { name: "Resources", type: "dropdown", dropdown: "resources" },
  { name: "Contact", path: "/contact", type: "link" },
];

const focusableSelector =
  'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchError, setSearchError] = useState("");

  const headerRef = useRef(null);
  const drawerRef = useRef(null);
  const mobileButtonRef = useRef(null);
  const searchInputRef = useRef(null);
  const wasMobileOpenRef = useRef(false);

  const navigate = useNavigate();
  const location = useLocation();

  const closeMenus = useCallback(() => {
    setActiveDropdown(null);
    setMobileOpen(false);
    setMobileDropdown(null);
    setSearchOpen(false);
    setSearchError("");
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 35);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    closeMenus();
    setSearchValue("");
  }, [location.pathname, location.search, closeMenus]);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setActiveDropdown(null);
        setSearchOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") closeMenus();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [closeMenus]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = previousOverflow;

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      drawerRef.current?.querySelector(focusableSelector)?.focus();
    } else if (wasMobileOpenRef.current) {
      mobileButtonRef.current?.focus();
    }

    wasMobileOpenRef.current = mobileOpen;
  }, [mobileOpen]);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  const handleDrawerKeyDown = (event) => {
    if (event.key !== "Tab") return;

    const items = drawerRef.current?.querySelectorAll(focusableSelector);
    if (!items?.length) return;

    const first = items[0];
    const last = items[items.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const toggleDesktopDropdown = (name) => {
    setActiveDropdown((current) => current === name ? null : name);
    setSearchOpen(false);
  };

  const toggleMobileDropdown = (name) => {
    setMobileDropdown((current) => current === name ? null : name);
  };

  const toggleSearch = () => {
    setSearchOpen((current) => !current);
    setActiveDropdown(null);
    setSearchError("");
  };

  const handleSearch = (event) => {
    event.preventDefault();
    const query = searchValue.trim();

    if (!query) {
      setSearchError("Please enter a search keyword.");
      searchInputRef.current?.focus();
      return;
    }

    closeMenus();
    navigate(`/search?q=${encodeURIComponent(query)}`);
    setSearchValue("");
  };

  const renderProductServiceMenu = (type, items, heading, description, allPath) => {
    const isActive = activeDropdown === type;

    return (
      <div
        id={`${type}-mega-menu`}
        className={`mega-menu ${type}-mega-menu ${isActive ? "mega-menu-open" : ""}`}
        aria-hidden={!isActive}
        inert={!isActive}
        onMouseEnter={() => setActiveDropdown(type)}
      >
        <div className="mnc-mega-container">
          <div className="mnc-mega-heading">
            <div>
              <span className="mega-eyebrow">
                MNC ELEVATOR / {type.toUpperCase()}
              </span>
              <h3>{heading}</h3>
              <p>{description}</p>
            </div>

            <Link
              to={allPath}
              className="mnc-mega-view-all"
              onClick={closeMenus}
              tabIndex={isActive ? 0 : -1}
            >
              View All <FaArrowRight />
            </Link>
          </div>

          <div className={`mnc-${type === "products" ? "product" : "service"}-menu-grid`}>
            {items.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  to={item.path}
                  key={item.name}
                  className={`${type === "products" ? "mnc-product" : "mnc-service"}-menu-card`}
                  onClick={closeMenus}
                  tabIndex={isActive ? 0 : -1}
                >
                  <span className="mnc-menu-icon"><Icon /></span>
                  <span className="mnc-menu-card-title">{item.name}</span>
                  <FaArrowRight className="mnc-menu-card-arrow" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderResourcesMenu = () => {
    const isActive = activeDropdown === "resources";

    return (
      <div
        id="resources-mega-menu"
        className={`mega-menu mnc-resources-menu ${isActive ? "mega-menu-open" : ""}`}
        aria-hidden={!isActive}
        inert={!isActive}
        onMouseEnter={() => setActiveDropdown("resources")}
      >
        <div className="mnc-resources-container">
          <div className="mnc-resources-header">
            <div>
              <span className="mega-eyebrow">MNC ELEVATOR / KNOWLEDGE CENTRE</span>
              <h3>Project Resources</h3>
              <p>Useful information to plan and manage your elevator project.</p>
            </div>
            <div className="mnc-resources-header-mark"><FaBuilding /></div>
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
                  tabIndex={isActive ? 0 : -1}
                >
                  <div className="mnc-resource-card-top">
                    <span className="mnc-resource-card-icon"><Icon /></span>
                    <FaArrowRight className="mnc-resource-top-arrow" />
                  </div>
                  <span className="mnc-resource-tag">{item.tag}</span>
                  <h4>{item.name}</h4>
                  <p>{item.description}</p>
                  <span className="mnc-resource-card-action">
                    {item.action} <FaArrowRight />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mnc-resources-footer">
            <div className="mnc-resources-footer-content">
              <span className="mnc-resources-footer-icon"><FaHeadset /></span>
              <div>
                <h4>Need Assistance?</h4>
                <p>Talk to our team about your elevator requirements.</p>
              </div>
            </div>
            <Link
              to="/contact"
              className="mnc-resources-contact"
              onClick={closeMenus}
              tabIndex={isActive ? 0 : -1}
            >
              Contact Our Team <FaArrowRight />
            </Link>
          </div>
        </div>
      </div>
    );
  };

  const renderMobileSubmenu = (type) => {
    const items = type === "products" ? products : type === "services" ? services : resources;
    const overviewPath = type === "products" ? "/products" : "/services";

    return (
      <>
        {type !== "resources" && (
          <Link to={overviewPath} className="mnc-mobile-overview" onClick={closeMenus}>
            View All {type === "products" ? "Products" : "Services"}
            <FaArrowRight />
          </Link>
        )}

        {items.map((item) => (
          <Link to={item.path} key={item.name} onClick={closeMenus}>
            {item.name}
          </Link>
        ))}
      </>
    );
  };

  return (
    <header
      ref={headerRef}
      className={`aaron-header ${scrolled ? "is-scrolled" : ""}`}
      onMouseLeave={() => setActiveDropdown(null)}
    >
      <div className="aaron-nav-wrap">
        <div className="aaron-container">
          <nav className="aaron-navbar" aria-label="Main navigation">
            <Link
              to="/"
              className="aaron-logo"
              onClick={closeMenus}
              aria-label="MNC ELEVATOR home"
            >
              <img src="/images/logo1.png" alt="MNC ELEVATOR" />
            </Link>

            <div className="desktop-navigation">
              {navigation.map((item) => (
                <div
                  className={`nav-item ${activeDropdown === item.dropdown ? "active" : ""}`}
                  key={item.name}
                  onMouseEnter={() => {
                    setActiveDropdown(item.dropdown || null);
                    setSearchOpen(false);
                  }}
                >
                  {item.type === "dropdown" ? (
                    <button
                      type="button"
                      className={`nav-link nav-dropdown-trigger ${activeDropdown === item.dropdown ? "selected" : ""}`}
                      onClick={() => toggleDesktopDropdown(item.dropdown)}
                      onFocus={() => setActiveDropdown(item.dropdown)}
                      aria-expanded={activeDropdown === item.dropdown}
                      aria-controls={`${item.dropdown}-mega-menu`}
                    >
                      {item.name}
                      <FaChevronDown className={`nav-chevron ${activeDropdown === item.dropdown ? "rotate" : ""}`} />
                    </button>
                  ) : (
                    <NavLink
                      to={item.path}
                      end={item.path === "/"}
                      className={({ isActive }) => `nav-link ${isActive ? "selected" : ""}`}
                      onClick={closeMenus}
                    >
                      {item.name}
                    </NavLink>
                  )}
                </div>
              ))}
            </div>

            <div className="nav-actions">
              <button
                type="button"
                className="nav-search-btn"
                onClick={toggleSearch}
                aria-label="Open search"
                aria-expanded={searchOpen}
              >
                {searchOpen ? <FaTimes /> : <FaSearch />}
              </button>

              <Link to="/appointment" className="nav-visit-btn" onClick={closeMenus}>
                <FaCalendarAlt />
                <span>Book a Site Visit</span>
              </Link>

              <Link to="/get-quote" className="nav-quote-btn" onClick={closeMenus}>
                <span>Get a Quote</span>
                <FaArrowRight />
              </Link>
            </div>

            <button
              ref={mobileButtonRef}
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mnc-mobile-drawer"
            >
              <FaBars />
            </button>
          </nav>

          {renderProductServiceMenu(
            "products",
            products,
            "Elevator Solutions",
            "Engineered vertical mobility for residential, commercial and specialized spaces.",
            "/products"
          )}

          {renderProductServiceMenu(
            "services",
            services,
            "Complete Elevator Care",
            "Professional installation, maintenance and technical support.",
            "/services"
          )}

          {renderResourcesMenu()}

          <div className={`nav-search-panel ${searchOpen ? "show-search" : ""}`}>
            <form onSubmit={handleSearch}>
              <FaSearch />
              <input
                ref={searchInputRef}
                type="search"
                value={searchValue}
                onChange={(event) => {
                  setSearchValue(event.target.value);
                  setSearchError("");
                }}
                placeholder="Search products, services..."
                aria-label="Search website"
              />
              <button type="submit">Search</button>
            </form>
            {searchError && <p className="mnc-search-error">{searchError}</p>}
          </div>
        </div>
      </div>

      <div
        className={`mobile-overlay ${mobileOpen ? "overlay-open" : ""}`}
        onClick={closeMenus}
        aria-hidden="true"
      />

      <aside
        id="mnc-mobile-drawer"
        ref={drawerRef}
        className={`mobile-drawer ${mobileOpen ? "drawer-open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
        onKeyDown={handleDrawerKeyDown}
      >
        <div className="mobile-drawer-header">
          <Link to="/" onClick={closeMenus}>
            <img src="/images/logo1.png" alt="MNC ELEVATOR" />
          </Link>
          <button type="button" onClick={closeMenus} aria-label="Close menu">
            <FaTimes />
          </button>
        </div>

        <div className="mobile-drawer-body">
          {navigation.map((item) => (
            <div className="mobile-nav-item" key={item.name}>
              {item.type === "dropdown" ? (
                <>
                  <button
                    type="button"
                    className="mobile-nav-link"
                    onClick={() => toggleMobileDropdown(item.dropdown)}
                    aria-expanded={mobileDropdown === item.dropdown}
                  >
                    {item.name}
                    <FaChevronDown className={mobileDropdown === item.dropdown ? "rotate" : ""} />
                  </button>

                  <div
                    className={`mobile-submenu ${mobileDropdown === item.dropdown ? "submenu-open" : ""}`}
                    aria-hidden={mobileDropdown !== item.dropdown}
                    inert={mobileDropdown !== item.dropdown}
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
          ))}
        </div>

        <div className="mobile-drawer-actions">
          <Link to="/appointment" className="nav-visit-btn" onClick={closeMenus}>
            <FaCalendarAlt />
            <span>Book a Site Visit</span>
          </Link>
          <Link to="/get-quote" className="nav-quote-btn" onClick={closeMenus}>
            <span>Get a Quote</span>
            <FaArrowRight />
          </Link>
        </div>
      </aside>
    </header>
  );
};

export default Navbar;
