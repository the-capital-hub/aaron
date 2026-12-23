
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";

import {
  FaArrowRight,
  FaMapMarkerAlt,
  FaBuilding,
  FaHome,
  FaIndustry,
  FaLandmark,
  FaUsers,
  FaAward,
  FaShieldAlt,
  FaBolt,
  FaLeaf,
  FaSearch,
} from "react-icons/fa";

import "./Projects.css";

const categories = [
  { name: "All Projects", icon: null },
  { name: "Residential", icon: FaHome },
  { name: "Commercial", icon: FaBuilding },
  { name: "Industrial", icon: FaIndustry },
  { name: "Institutional", icon: FaLandmark },
];

const projects = [
  {
    id: 1,
    name: "Skywood Residences",
    category: "Residential",
    location: "Pune, Maharashtra",
    image: "/images/projects/skywood-residences.webp",
    description: "Residential elevator installation.",
  },
  {
    id: 2,
    name: "Vertex Business Park",
    category: "Commercial",
    location: "Bengaluru, Karnataka",
    image: "/images/projects/vertex-business-park.webp",
    description: "Commercial building elevator installation.",
  },
  {
    id: 3,
    name: "City Care Hospital",
    category: "Institutional",
    location: "Nagpur, Maharashtra",
    image: "/images/projects/city-care-hospital.webp",
    description: "Hospital elevator installation.",
  },
  {
    id: 4,
    name: "Rivon Industrial Unit",
    category: "Industrial",
    location: "Chakan, Maharashtra",
    image: "/images/projects/rivon-industrial.webp",
    description: "Industrial goods elevator installation.",
  },
  {
    id: 5,
    name: "Maple Heights",
    category: "Residential",
    location: "Thane, Maharashtra",
    image: "/images/projects/maple-heights.webp",
    description: "Residential elevator installation.",
  },
  {
    id: 6,
    name: "Central Avenue Mall",
    category: "Commercial",
    location: "Indore, Madhya Pradesh",
    image: "/images/projects/central-avenue-mall.webp",
    description: "Commercial elevator installation.",
  },
];

/* Animated number */

const AnimatedNumber = ({ value, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const numberRef = useRef(null);

  useEffect(() => {
    const element = numberRef.current;
    if (!element) return;

    let interval;
    let started = false;

    const startCount = () => {
      if (started) return;
      started = true;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reducedMotion) {
        setCount(value);
        return;
      }

      const duration = 1400;
      const steps = 35;
      const increment = value / steps;
      let current = 0;

      interval = setInterval(() => {
        current += increment;

        if (current >= value) {
          setCount(value);
          clearInterval(interval);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startCount();
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      clearInterval(interval);
    };
  }, [value]);

  return (
    <strong ref={numberRef}>
      {count}{suffix}
    </strong>
  );
};

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All Projects");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All Projects") return projects;

    return projects.filter(
      (project) => project.category === activeCategory
    );
  }, [activeCategory]);

  /* Scroll reveal animation */

  useEffect(() => {
    const elements = document.querySelectorAll(
      ".mnc-reveal:not(.is-visible)"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [activeCategory]);

  return (
    <main className="mnc-projects-page">

      {/* HERO */}

      <section className="mnc-projects-hero">

        <div className="mnc-projects-hero-bg" />
        <div className="mnc-projects-hero-overlay" />
        <div className="mnc-hero-orange-glow" />
        <div className="mnc-hero-grid" />

        <div className="mnc-projects-container mnc-projects-hero-content">

          <div className="mnc-projects-eyebrow">
            <span />
            OUR PROJECTS
          </div>

          <h1>
            Elevator Projects
            <span>That Make a Difference</span>
          </h1>

          <p>
            A showcase of our elevator solutions across residential,
            commercial, industrial and institutional spaces.
          </p>

          <div className="mnc-projects-hero-actions">
            <a href="#project-portfolio" className="mnc-project-btn">
              Explore Projects
              <FaArrowRight />
            </a>

            <Link to="/contact" className="mnc-project-outline-btn">
              Request a Consultation
            </Link>
          </div>

          <div className="mnc-hero-bottom-label">
            <span className="mnc-hero-line" />
            ENGINEERING ELEVATION. BUILDING CONFIDENCE.
          </div>

        </div>

        <div className="mnc-projects-stats">

          <div className="mnc-stat-item">
            <FaBuilding />
            <div>
              <AnimatedNumber value={250} suffix="+" />
              <span>Projects Completed</span>
            </div>
          </div>

          <div className="mnc-stat-item">
            <FaUsers />
            <div>
              <AnimatedNumber value={500} suffix="+" />
              <span>Happy Clients</span>
            </div>
          </div>

          <div className="mnc-stat-item">
            <FaAward />
            <div>
              <AnimatedNumber value={10} suffix="+" />
              <span>Years of Expertise</span>
            </div>
          </div>

          <div className="mnc-stat-item">
            <FaShieldAlt />
            <div>
              <AnimatedNumber value={100} suffix="%" />
              <span>Safety & Compliance</span>
            </div>
          </div>

        </div>

      </section>

      {/* PORTFOLIO */}

      <section
        className="mnc-projects-portfolio"
        id="project-portfolio"
      >

        <div className="mnc-projects-container">

          <div className="mnc-projects-section-heading mnc-reveal">

            <div className="mnc-projects-eyebrow dark">
              <span />
              OUR PROJECT PORTFOLIO
              <span />
            </div>

            <h2>
              Delivered with <span>Precision & Trust</span>
            </h2>

            <p>
              Every project reflects thoughtful planning, modern
              engineering and attention to detail.
            </p>

          </div>

          {/* FILTERS */}

          <div
            className="mnc-project-filters mnc-reveal"
            role="group"
            aria-label="Filter projects by category"
          >
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <button
                  key={category.name}
                  type="button"
                  className={
                    activeCategory === category.name ? "active" : ""
                  }
                  onClick={() => setActiveCategory(category.name)}
                  aria-pressed={activeCategory === category.name}
                >
                  {Icon && <Icon aria-hidden="true" />}
                  {category.name}
                </button>
              );
            })}
          </div>

          {/* PROJECT GRID */}

          <div className="mnc-project-grid" aria-live="polite">

            {filteredProjects.map((project, index) => (
              <article
                className="mnc-project-card mnc-reveal"
                key={project.id}
                style={{ "--card-index": index }}
              >

                <div className="mnc-project-image">

                  <img
                    src={project.image}
                    alt={`${project.name} ${project.category} project`}
                    loading="lazy"
                  />

                  <span className="mnc-project-category">
                    {project.category}
                  </span>

                  <div className="mnc-project-image-overlay" />

                  <span className="mnc-project-view-label">
                    PROJECT
                    <FaArrowRight />
                  </span>

                </div>

                <div className="mnc-project-card-content">

                  <div>
                    <h3 style={{color:"white"}}>{project.name}</h3>

                    <p>
                      <FaMapMarkerAlt />
                      {project.location}
                    </p>
                  </div>

                  <Link to='/contact' className="mnc-project-card-arrow">
                   <FaArrowRight />

                  </Link>

                  <span>
                   
                    
                  </span>

                </div>

              </article>
            ))}

          </div>

          {filteredProjects.length === 0 && (
            <div className="mnc-project-empty">
              <FaSearch />
              <p>No projects found in this category.</p>
            </div>
          )}

        </div>
      </section>

      {/* FEATURED PROJECT */}

      <section className="mnc-featured-section">
        <div className="mnc-projects-container">

          <div className="mnc-featured-project mnc-reveal">

            <div className="mnc-featured-image">
              <img
                src="/images/projects/featured-elevator.webp"
                alt="Featured elevator installation"
                loading="lazy"
              />
            </div>

            <div className="mnc-featured-content">

              <span className="mnc-featured-label">
                FEATURED PROJECT
              </span>

              <h2>Orion Corporate Tower</h2>

              <p className="mnc-featured-location">
                <FaMapMarkerAlt />
                Mumbai, Maharashtra
              </p>

              <p className="mnc-featured-description">
                A commercial elevator project showcasing modern
                vertical transportation solutions designed for
                smooth and reliable movement.
              </p>

              <div className="mnc-featured-benefits">

                <div>
                  <span><FaBolt /></span>
                  <small>High Speed</small>
                </div>

                <div>
                  <span><FaLeaf /></span>
                  <small>Energy Efficient</small>
                </div>

                <div>
                  <span><FaShieldAlt /></span>
                  <small>Enhanced Safety</small>
                </div>

              </div>

            </div>

            <div className="mnc-featured-side-image">
              <img
                src="/images/projects/featured-building.webp"
                alt="Modern commercial building"
                loading="lazy"
              />
            </div>

          </div>

        </div>
      </section>

      {/* CTA */}

      <section className="mnc-project-cta-section">
        <div className="mnc-projects-container">

          <div className="mnc-project-cta mnc-reveal">

            <div className="mnc-cta-image">
              <img
                src="/images/projects/cta-elevator.webp"
                alt="Modern elevator interior"
                loading="lazy"
              />
            </div>

            <div className="mnc-cta-content">
              <span className="mnc-cta-eyebrow">
                LET'S BUILD SOMETHING BETTER
              </span>

              <h2>Planning an Elevator Project?</h2>

              <p>
                Let's discuss the right elevator solution for your space.
              </p>
            </div>

            <Link to="/get-quote" className="mnc-project-btn">
              Get in Touch
              <FaArrowRight />
            </Link>

            <div className="mnc-cta-decoration" />

          </div>

        </div>
      </section>

    </main>
  );
};

export default Projects;
