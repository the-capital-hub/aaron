
import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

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

  const navigate = useNavigate();
  const location = useLocation();

  /* ==============================
     CLOSE MENUS
  ============================== */

  const closeMenus = useCallback(() => {
    setActiveDropdown(null);
    setMobileOpen(false);
    setMobileDropdown(null);
    setSearchOpen(false);
    setSearchError("");
  }, []);

  /* ==============================
     SCROLL EFFECT
  ============================== */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 35);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* ==============================
     ROUTE CHANGE
  ============================== */

  useEffect(() => {
    closeMenus();
    setSearchValue("");
  }, [location.pathname, location.search, closeMenus]);

  /* ==============================
     ESCAPE KEY AND OUTSIDE CLICK
  ============================== */

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target)
      ) {
        setActiveDropdown(null);
        setSearchOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeMenus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [closeMenus]);

  /* ==============================
     BODY SCROLL LOCK
  ============================== */

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  /* ==============================
     MOBILE DRAWER FOCUS
  ============================== */

  useEffect(() => {
    if (mobileOpen) {
      const firstFocusable =
        drawerRef.current?.querySelector(focusableSelector);

      firstFocusable?.focus();
    } else {
      mobileButtonRef.current?.focus();
    }
  }, [mobileOpen]);

  /* ==============================
     MOBILE DRAWER KEYBOARD
  ============================== */

  const handleDrawerKeyDown = (event) => {
    if (event.key !== "Tab") return;

    const focusableElements = drawerRef.current?.querySelectorAll(
      focusableSelector
    );

    if (!focusableElements?.length) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (
      !event.shiftKey &&
      document.activeElement === lastElement
    ) {
      event.preventDefault();
      firstElement.focus();
    }
  };

  /* ==============================
     DROPDOWN HANDLERS
  ============================== */

  const toggleDesktopDropdown = (name) => {
    setActiveDropdown((current) =>
      current === name ? null : name
    );

    setSearchOpen(false);
  };

  const toggleMobileDropdown = (name) => {
    setMobileDropdown((current) =>
      current === name ? null : name
    );
  };

  /* ==============================
     SEARCH
  ============================== */

  const toggleSearch = () => {
    setSearchOpen((previous) => !previous);
    setActiveDropdown(null);
    setSearchError("");
  };

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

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

  /* ==============================
     PRODUCTS MEGA MENU
  ============================== */

  const renderProductsMenu = () => (
    <div
      id="products-mega-menu"
      className={`mega-menu mnc-products-menu ${
        activeDropdown === "products" ? "mega-menu-open" : ""
      }`}
      onMouseEnter={() => setActiveDropdown("products")}
      aria-hidden={activeDropdown !== "products"}
      inert={activeDropdown !== "products"}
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
            tabIndex={activeDropdown === "products" ? 0 : -1}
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
                tabIndex={activeDropdown === "products" ? 0 : -1}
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
      id="services-mega-menu"
      className={`mega-menu mnc-services-menu ${
        activeDropdown === "services" ? "mega-menu-open" : ""
      }`}
      onMouseEnter={() => setActiveDropdown("services")}
      aria-hidden={activeDropdown !== "services"}
      inert={activeDropdown !== "services"}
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
            tabIndex={activeDropdown === "services" ? 0 : -1}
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
                tabIndex={activeDropdown === "services" ? 0 : -1}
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
      id="resources-mega-menu"
      className={`mega-menu mnc-resources-menu ${
        activeDropdown === "resources" ? "mega-menu-open" : ""
      }`}
      onMouseEnter={() => setActiveDropdown("resources")}
      aria-hidden={activeDropdown !== "resources"}
      inert={activeDropdown !== "resources"}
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
                tabIndex={activeDropdown === "resources" ? 0 : -1}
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
              <p>
                Connect with our team for assistance with your enquiry.
              </p>
            </div>
          </div>

          <Link
            to="/contact"
            className="mnc-resources-contact"
            onClick={closeMenus}
            tabIndex={activeDropdown === "resources" ? 0 : -1}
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

  /* ==============================
     RENDER
  ============================== */

  return (
    <header
      ref={headerRef}
      className={`aaron-header ${scrolled ? "is-scrolled" : ""}`}
      onMouseLeave={() => setActiveDropdown(null)}
    >
      <div className="aaron-nav-wrap">

        <div className="aaron-container">
          <nav className="aaron-navbar" aria-label="Main navigation">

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
                    setSearchOpen(false);
                  }}
                >
                  {item.type === "dropdown" ? (
                    <button
                      type="button"
                      className={`nav-link nav-dropdown-trigger ${
                        activeDropdown === item.dropdown ? "selected" : ""
                      }`}
                      onClick={() =>
                        toggleDesktopDropdown(item.dropdown)
                      }
                      onFocus={() =>
                        setActiveDropdown(item.dropdown)
                      }
                      aria-expanded={activeDropdown === item.dropdown}
                      aria-controls={`${item.dropdown}-mega-menu`}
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
                onClick={toggleSearch}
                aria-label="Search website"
                aria-expanded={searchOpen}
                aria-controls="navbar-search-panel"
              >
                {searchOpen ? <FaTimes /> : <FaSearch />}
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
              ref={mobileButtonRef}
              type="button"
              className="mobile-menu-btn"
              onClick={() => {
                setMobileOpen((previous) => !previous);
                setActiveDropdown(null);
              }}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mnc-mobile-drawer"
            >
              {mobileOpen ? <FaTimes /> : <FaBars />}
            </button>

          </nav>
        </div>

        {/* DESKTOP MEGA MENUS */}

        {renderProductsMenu()}
        {renderServicesMenu()}
        {renderResourcesMenu()}

        {/* SEARCH PANEL */}

        <div
          id="navbar-search-panel"
          className={`nav-search-panel ${
            searchOpen ? "show-search" : ""
          }`}
          aria-hidden={!searchOpen}
          inert={!searchOpen}
        >
          <form onSubmit={handleSearch}>
            <FaSearch />

            <input
              ref={searchInputRef}
              type="search"
              placeholder="Search products and services..."
              value={searchValue}
              onChange={(event) => {
                setSearchValue(event.target.value);
                setSearchError("");
              }}
              aria-label="Search products and services"
              tabIndex={searchOpen ? 0 : -1}
            />

            <button type="submit" tabIndex={searchOpen ? 0 : -1}>
              Search
            </button>
          </form>

          {searchError && (
            <p className="mnc-search-error" role="alert">
              {searchError}
            </p>
          )}
        </div>

      </div>

      {/* MOBILE OVERLAY */}

      <div
        className={`mobile-overlay ${
          mobileOpen ? "overlay-open" : ""
        }`}
        onClick={closeMenus}
        aria-hidden="true"
      />

      {/* MOBILE DRAWER */}

      <aside
        ref={drawerRef}
        id="mnc-mobile-drawer"
        className={`mobile-drawer ${
          mobileOpen ? "drawer-open" : ""
        }`}
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
        onKeyDown={handleDrawerKeyDown}
      >
        <div className="mobile-drawer-header">
          <Link to="/" onClick={closeMenus}>
            <img
              src="/images/logo1.png"
              alt="MNC ELEVATOR"
            />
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
                      onClick={() =>
                        toggleMobileDropdown(item.dropdown)
                      }
                      aria-expanded={
                        mobileDropdown === item.dropdown
                      }
                    >
                      {item.name}

                      <FaChevronDown
                        className={
                          mobileDropdown === item.dropdown
                            ? "rotate"
                            : ""
                        }
                      />
                    </button>

                    <div
                      className={`mobile-submenu ${
                        mobileDropdown === item.dropdown
                          ? "submenu-open"
                          : ""
                      }`}
                      aria-hidden={
                        mobileDropdown !== item.dropdown
                      }
                      inert={
                        mobileDropdown !== item.dropdown
                      }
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
