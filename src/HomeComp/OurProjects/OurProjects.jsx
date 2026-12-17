
import React, { useEffect, useRef, useState } from "react";
import {
  House,
  Building2,
  Hospital,
  Factory,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

import "./OurProjects.css";
import Eyebrow from "../../components/Eyebrow/Eyebrow";

const projects = [
  {
    id: 1,
    title: "Residential Elevator Project",
    category: "Residential",
    location: "",
    image: "/assets/images/projects/residential-project.webp",
    icon: House,
  },
  {
    id: 2,
    title: "Commercial Elevator Project",
    category: "Commercial",
    location: "",
    image: "/assets/images/projects/commercial-project.webp",
    icon: Building2,
  },
  {
    id: 3,
    title: "Hospital Elevator Project",
    category: "Hospital",
    location: "",
    image: "/assets/images/projects/hospital-project.webp",
    icon: Hospital,
  },
  {
    id: 4,
    title: "Industrial Elevator Project",
    category: "Industrial",
    location: "",
    image: "/assets/images/projects/industrial-project.webp",
    icon: Factory,
  },
];

const filters = [
  "All Projects",
  "Residential",
  "Commercial",
  "Hospital",
  "Industrial",
];

const OurProjects = () => {
  const [activeFilter, setActiveFilter] = useState("All Projects");
  const sectionRef = useRef(null);

  // Scroll reveal with fallback
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const showSection = () => {
      section.classList.add("op-visible");
    };

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      showSection();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          showSection();
          observer.unobserve(section);
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  // Project filtering
  const filteredProjects =
    activeFilter === "All Projects"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

  return (
    <section
      className="op-section"
      id="projects"
      ref={sectionRef}
      aria-labelledby="op-main-title"
    >
      <div className="op-container">

        {/* Heading */}
        <div className="op-heading">
          <Eyebrow>MNC ELEVATOR PROJECTS</Eyebrow>

          <h2 className="op-title" id="op-main-title">
            Projects That <span>Elevate Standards</span>
          </h2>

          <p className="op-subtitle">
            Explore elevator project categories across
            residential, commercial, healthcare and
            industrial spaces.
          </p>
        </div>

        {/* Filters */}
        <div
          className="op-filters"
          role="group"
          aria-label="Filter projects by category"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`op-filter ${
                activeFilter === filter ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Project Cards */}
        <div className="op-grid" aria-live="polite">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project, index) => {
              const Icon = project.icon;

              return (
                <article
                  className="op-card"
                  key={project.id}
                  style={{ "--op-index": index }}
                  aria-labelledby={`op-project-${project.id}`}
                >
                  <div className="op-card-inner">

                    {/* Image */}
                    <div className="op-image-wrap">
                      <img
                        src={project.image}
                        alt={`${project.title} by MNC ELEVATOR`}
                        className="op-image"
                        loading="lazy"
                        decoding="async"
                      />

                      <div className="op-image-overlay" />

                      <span className="op-category">
                        <Icon size={14} aria-hidden="true" />
                        {project.category}
                      </span>

                      <span
                        className="op-image-number"
                        aria-hidden="true"
                      >
                        {String(project.id).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="op-content">
                      <h3 id={`op-project-${project.id}`}>
                        {project.title}
                      </h3>

                      {project.location &&
                        project.location !== "Add verified project location" && (
                          <div className="op-location">
                            <MapPin size={15} aria-hidden="true" />
                            <span>{project.location}</span>
                          </div>
                        )}

                      <span className="op-divider" />

                      <a
                        href="#contact"
                        className="op-view-button"
                        aria-label={`Discuss ${project.title}`}
                      >
                        Discuss Project
                        <ArrowUpRight size={17} aria-hidden="true" />
                      </a>
                    </div>

                  </div>
                </article>
              );
            })
          ) : (
            <div className="op-empty">
              <h3>No projects available</h3>
              <p>
                There are currently no projects in this category.
                Please explore another category.
              </p>
            </div>
          )}
        </div>

        {/* Bottom Action */}
        <div className="op-bottom">
          <span className="op-bottom-line" />

          <a href="#contact" className="op-all-button">
            Discuss Your Project
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>

          <span className="op-bottom-line" />
        </div>

      </div>
    </section>
  );
};

export default OurProjects;
