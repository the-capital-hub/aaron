
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaMapMarkerAlt,
  FaHome,
  FaBuilding,
  FaIndustry,
  FaGraduationCap,
  FaPhoneAlt,
  FaShieldAlt,
  FaUsers,
} from "react-icons/fa";
import { gsap } from "gsap";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import "./Projects.css";

const categories = [
  { label: "All Projects", value: "All", icon: null },
  { label: "Residential", value: "Residential", icon: <FaHome /> },
  { label: "Commercial", value: "Commercial", icon: <FaBuilding /> },
  { label: "Industrial", value: "Industrial", icon: <FaIndustry /> },
  {
    label: "Institutional",
    value: "Institutional",
    icon: <FaGraduationCap />,
  },
];

// Replace demo content with verified MNC ELEVATOR project details.
const projects = [
  {
    id: 1,
    name: "Skyline Residences",
    location: "Mumbai, Maharashtra",
    category: "Residential",
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1000&auto=format&fit=crop&q=85",
    alt: "Modern residential apartment building",
  },
  {
    id: 2,
    name: "Vertex Business Park",
    location: "Pune, Maharashtra",
    category: "Commercial",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000&auto=format&fit=crop&q=85",
    alt: "Contemporary commercial office building",
  },
  {
    id: 3,
    name: "Global Institute of Technology",
    location: "Noida, Uttar Pradesh",
    category: "Institutional",
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?w=1000&auto=format&fit=crop&q=85",
    alt: "Modern institutional campus building",
  },
  {
    id: 4,
    name: "Apex Manufacturing Unit",
    location: "Bhiwadi, Rajasthan",
    category: "Industrial",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1000&auto=format&fit=crop&q=85",
    alt: "Industrial manufacturing facility",
  },
  {
    id: 5,
    name: "Green Valley Apartments",
    location: "Bangalore, Karnataka",
    category: "Residential",
    image:
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?w=1000&auto=format&fit=crop&q=85",
    alt: "Contemporary residential apartment complex",
  },
  {
    id: 6,
    name: "City Mall",
    location: "Indore, Madhya Pradesh",
    category: "Commercial",
    image:
      "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=1000&auto=format&fit=crop&q=85",
    alt: "Modern commercial shopping destination",
  },
];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const pageRef = useRef(null);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  // Hero entrance animation
  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      intro
        .from(".projects-hero-content > *", {
          opacity: 0,
          y: 24,
          duration: 0.7,
          stagger: 0.12,
        })
        .from(
          ".projects-hero-image",
          {
            opacity: 0,
            x: 35,
            duration: 0.9,
          },
          "-=0.5"
        )
        .from(
          ".projects-section-heading > *",
          {
            opacity: 0,
            y: 18,
            duration: 0.55,
            stagger: 0.1,
          },
          "-=0.35"
        );
    }, page);

    return () => ctx.revert();
  }, []);

  // Animate filtered project cards
  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const cards = page.querySelectorAll(".project-card");
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      gsap.set(cards, { clearProps: "all" });
      return;
    }

    gsap.fromTo(
      cards,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.07,
        ease: "power2.out",
        clearProps: "transform",
      }
    );
  }, [activeCategory]);

  return (
    <main className="mnc-projects-page" ref={pageRef}>
      {/* HERO */}
      <section className="projects-hero">
        <div className="projects-hero-inner">
          <div className="projects-hero-content">
            <Eyebrow>OUR PROJECTS</Eyebrow>

            <h1>
              Projects That
              <br />
              Move You <span>Forward.</span>
            </h1>

            <p>
              Explore our project portfolio across residential,
              commercial, industrial and institutional spaces.
              Discover solutions designed around quality,
              performance and dependable vertical mobility.
            </p>

            <div className="projects-breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Projects</span>
            </div>
          </div>

          <div className="projects-hero-image">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&auto=format&fit=crop&q=90"
              alt="Premium modern architectural interior"
              fetchPriority="high"
            />
            
          </div>
        </div>
      </section>

      {/* PROJECT PORTFOLIO */}
      <section className="projects-main-section">
        <div className="projects-container">
          <div className="projects-section-heading">
            <Eyebrow>OUR WORK</Eyebrow>
            <h2>
              Explore Our <span>Projects</span>
            </h2>
            <p>
              A closer look at the spaces and environments
              where elevator solutions make a difference.
            </p>
          </div>

          {/* CATEGORY FILTER */}
          <div
            className="projects-filters"
            role="group"
            aria-label="Filter projects by category"
          >
            {categories.map((category) => (
              <button
                key={category.value}
                type="button"
                className={`project-filter ${
                  activeCategory === category.value ? "active" : ""
                }`}
                aria-pressed={activeCategory === category.value}
                onClick={() => setActiveCategory(category.value)}
              >
                {category.icon && (
                  <span className="project-filter-icon">
                    {category.icon}
                  </span>
                )}
                {category.label}
              </button>
            ))}
          </div>

          <div className="projects-results-heading">
            <span>
              Showing <strong>{filteredProjects.length}</strong> projects
            </span>
            <span className="projects-results-category">
              {activeCategory === "All" ? "All Categories" : activeCategory}
            </span>
          </div>

          {/* PROJECT GRID */}
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <article className="project-card" key={project.id}>
                <div className="project-card-image">
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                  />

                  <span className="project-category-tag">
                    {project.category}
                  </span>

                  <div className="project-image-overlay">
                    <span>PROJECT PORTFOLIO</span>
                    <FaArrowRight />
                  </div>
                </div>

                <div className="project-card-content">
                  <div className="project-card-info">
                    <h3>{project.name}</h3>
                    <p>
                      <FaMapMarkerAlt />
                      {project.location}
                    </p>
                  </div>

                  <Link
                    to="/#contact"
                    className="project-card-arrow"
                    aria-label={`Enquire about ${project.name}`}
                  >
                    <FaArrowRight />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECT */}
      <section className="projects-featured">
        <div className="projects-featured-inner">
          <div className="projects-featured-content">
            <Eyebrow>FEATURED PROJECT</Eyebrow>

            <h2>
              Designed for
              <br />
              Modern <span>Spaces.</span>
            </h2>

            <p>
              Every building has unique mobility requirements.
              Our approach focuses on understanding the space,
              selecting suitable solutions and supporting
              dependable elevator performance.
            </p>

            <div className="featured-project-points">
              <div>
                <span className="featured-point-icon">
                  <FaBuilding />
                </span>
                <span>
                  <strong>Building Focused</strong>
                  <small>Solutions for different spaces</small>
                </span>
              </div>

              <div>
                <span className="featured-point-icon">
                  <FaUsers />
                </span>
                <span>
                  <strong>User Experience</strong>
                  <small>Comfort and accessibility</small>
                </span>
              </div>

              <div>
                <span className="featured-point-icon">
                  <FaShieldAlt />
                </span>
                <span>
                  <strong>Safety Focus</strong>
                  <small>Quality driven approach</small>
                </span>
              </div>
            </div>

            <Link to="/services" className="featured-project-link">
              Explore Our Services <FaArrowRight />
            </Link>
          </div>

          <div className="projects-featured-image">
            <img
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1400&auto=format&fit=crop&q=90"
              alt="Modern premium building interior"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="projects-cta">
        <div className="projects-cta-inner">
          <div className="projects-cta-copy">
            <Eyebrow>LET'S BUILD TOGETHER</Eyebrow>
            <h2>Have a Project in Mind?</h2>
            <p>
              Tell us about your space and elevator requirements.
              Let's explore the right solution for your project.
            </p>
          </div>

          <div className="projects-cta-actions">
            <Link to="/#contact" className="projects-contact-btn">
              <FaPhoneAlt />
              Contact Us
            </Link>

            <Link to="/#contact" className="projects-enquire-btn">
              Enquire Now <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Projects;
