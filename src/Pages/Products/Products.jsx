
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  FaHome,
  FaUsers,
  FaGlassMartiniAlt,
  FaLayerGroup,
  FaHospital,
  FaBox,
  FaBuilding,
  FaArrowRight,
  FaShieldAlt,
  FaCogs,
  FaBolt,
  FaSlidersH,
  FaPhoneAlt,
} from "react-icons/fa";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import "./Products.css";

gsap.registerPlugin(ScrollTrigger);

// IMAGE PATHS
const IMAGE_BASE = "/assets/images";

const fallbackImage = `${IMAGE_BASE}/01-main-product-images/elevators/standard-ss-elevator.png`;

// MAIN PRODUCTS
const products = [
  {
    name: "Home Lift",
    path: "/products/home-elevators",
    icon: FaHome,
    image: `${IMAGE_BASE}/02-overview-images/home-elevator-overview.webp`,
    tag: "Residential",
    number: "01",
    description:
      "Lift solutions for private homes and residential spaces, planned around the building and user requirements.",
  },
  {
    name: "Passenger Lift",
    path: "/products/passenger-elevators",
    icon: FaUsers,
    image: `${IMAGE_BASE}/01-main-product-images/specialized/passenger-elevator.webp`,
    tag: "Passenger Movement",
    number: "02",
    description:
      "Passenger transportation solutions for residential, commercial and institutional buildings.",
  },
  {
    name: "Glass Door",
    path: "/products/glass-elevators",
    icon: FaGlassMartiniAlt,
    image: `${IMAGE_BASE}/01-main-product-images/specialized/glass-elevator.webp`,
    tag: "Door Collection",
    number: "03",
    description:
      "Glass door options presented in the MNC ELEVATOR brochure for selected elevator installations.",
  },
  {
    name: "Hospital Bed Lift",
    path: "/products/hospital-elevators",
    icon: FaHospital,
    image: `${IMAGE_BASE}/01-main-product-images/specialized/mediguard-hospital-lift.webp`,
    tag: "Healthcare",
    number: "04",
    description:
      "Lift solutions for hospital environments and the movement of patients on beds.",
  },
  {
    name: "Goods Lift",
    path: "/products/goods-elevators",
    icon: FaBox,
    image: `${IMAGE_BASE}/01-main-product-images/specialized/titan-freight-lift.webp`,
    tag: "0.5 to 3 Ton",
    number: "05",
    description:
      "Machine room type goods lift with brochure listed capacity from 0.5 ton to 3 ton and speed of 1 mtr/sec.",
  },
  {
    name: "MRL Lift",
    path: "/products/mrl-elevators",
    icon: FaBuilding,
    image: `${IMAGE_BASE}/01-main-product-images/specialized/mrl-elevator.webp`,
    tag: "Machine Room Less",
    number: "06",
    description:
      "Machine room less elevator option included in the MNC ELEVATOR product range.",
  },
];

// DOOR COLLECTION
const doorCollection = [
  {
    name: "Glass Edge Door",
    image: `${IMAGE_BASE}/05-doors-and-accessories/glass-edge-door.webp`,
  },
  {
    name: "Glass Frame Door",
    image: `${IMAGE_BASE}/05-doors-and-accessories/glass-frame-door.webp`,
  },
  {
    name: "Telescopic Door",
    image: `${IMAGE_BASE}/05-doors-and-accessories/telescopic-door.webp`,
  },
  {
    name: "SS Automatic Center Opening Door",
    image: `${IMAGE_BASE}/05-doors-and-accessories/ss-automatic-center-opening-door.webp`,
  },
  {
    name: "Glass Frame Half Vision Door",
    image: `${IMAGE_BASE}/05-doors-and-accessories/glass-frame-half-vision-door.webp`,
  },
  {
    name: "IFG Manual Gate",
    image: `${IMAGE_BASE}/05-doors-and-accessories/ifg-manual-gate.webp`,
  },
];

// ACCESSORY COLLECTION
const accessoryCollection = [
  {
    name: "LOP and COP",
    image: `${IMAGE_BASE}/05-doors-and-accessories/lop-cop-control-panel.webp`,
  },
  {
    name: "Dot Matrix Display",
    image: `${IMAGE_BASE}/05-doors-and-accessories/dot-matrix-floor-display.webp`,
  },
  {
    name: "Touch Display",
    image: `${IMAGE_BASE}/05-doors-and-accessories/touch-display-and-cabin-lighting.webp`,
  },
  {
    name: "Fingerprint and RFID",
    image: `${IMAGE_BASE}/05-doors-and-accessories/fingerprint-rfid-access-control.webp`,
  },
  {
    name: "Handles and Lighting",
    image: `${IMAGE_BASE}/05-doors-and-accessories/stainless-steel-handrail.webp`,
  },
  {
    name: "Blowers and Steel Rope",
    image: `${IMAGE_BASE}/05-doors-and-accessories/blower-ventilation-and-cabin-lighting.webp`,
  },
];

// BENEFITS
const benefits = [
  {
    icon: FaShieldAlt,
    title: "Safety Focus",
    description: "Solutions designed with safety in mind.",
  },
  {
    icon: FaCogs,
    title: "Reliable Performance",
    description: "Dependable and efficient operation.",
  },
  {
    icon: FaBolt,
    title: "Energy Efficient",
    description: "Options designed around project needs.",
  },
  {
    icon: FaSlidersH,
    title: "Flexible Options",
    description: "Solutions for different requirements.",
  },
];

const Products = () => {
  const pageRef = useRef(null);

  const [activeCategory, setActiveCategory] = useState("All Products");

  const categories = [
    { name: "All Products", icon: FaLayerGroup },
    ...products.map((product) => ({
      name: product.name,
      icon: product.icon,
    })),
  ];

  const filteredProducts = useMemo(() => {
    if (activeCategory === "All Products") return products;

    return products.filter(
      (product) => product.name === activeCategory
    );
  }, [activeCategory]);

  // GSAP PAGE ANIMATIONS
  useEffect(() => {
    const page = pageRef.current;

    if (!page) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      const hero = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      hero
        .from(".products-breadcrumb", {
          y: 18,
          opacity: 0,
          duration: 0.6,
        })
        .from(
          ".products-hero-content",
          {
            y: 35,
            opacity: 0,
            duration: 0.9,
          },
          "-=0.25"
        )
        .from(
          ".products-hero-points > div",
          {
            y: 18,
            opacity: 0,
            stagger: 0.12,
            duration: 0.5,
          },
          "-=0.4"
        );

      const reveal = [
        [".products-section-heading", 0, 30],
        [".products-filters", 0, 20],
        [".product-card", 0, 35],
        [".products-benefits-title", 0, 25],
        [".products-benefit", 0, 25],
        [".products-featured-image", -40, 0],
        [".products-featured-content", 40, 0],
        [".specialized-section-heading", 0, 30],
        [".specialized-lift-card", 0, 35],
        [".products-cta-content", 0, 25],
        [".products-cta-inner > .products-primary-btn", 0, 20],
      ];

      reveal.forEach(([selector, x, y]) => {
        gsap.from(selector, {
          x,
          y,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: selector,
            start: "top 88%",
            once: true,
          },
        });
      });

      gsap.from(".products-featured-image img", {
        scale: 1.15,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".products-featured-image",
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".products-benefit-icon", {
        scale: 0.7,
        rotation: -12,
        opacity: 0,
        stagger: 0.12,
        duration: 0.65,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: ".products-benefits-inner",
          start: "top 85%",
          once: true,
        },
      });
    }, page);

    return () => ctx.revert();
  }, []);

  // PRODUCT FILTER ANIMATION
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    const cards = pageRef.current?.querySelectorAll(".product-card");

    if (!cards?.length) return;

    gsap.fromTo(
      cards,
      { y: 18, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.06,
        ease: "power2.out",
        overwrite: true,
      }
    );
  }, [activeCategory]);

  // IMAGE FALLBACK
  const handleImageError = (event) => {
    const image = event.currentTarget;

    if (image.dataset.fallbackApplied === "true") return;

    image.dataset.fallbackApplied = "true";
    image.src = fallbackImage;
  };

  return (
    <main className="mnc-products" ref={pageRef}>
      {/* HERO */}
      <section className="products-hero">
        <div className="products-hero-overlay" />
        <div className="products-hero-shape" />

        <div className="products-container products-hero-inner">
          <div className="products-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Products</span>
          </div>

          <div className="products-hero-content">
            <Eyebrow>OUR PRODUCTS</Eyebrow>

            <h1>
              Elevator Solutions
              <span> for Every Space.</span>
            </h1>

            <p>
              Explore MNC ELEVATOR solutions for residential,
              commercial, healthcare and other building requirements.
            </p>

            <div className="products-hero-points">
              <div>
                <FaShieldAlt />
                <span>Safety Focused</span>
              </div>

              <div>
                <FaCogs />
                <span>Modern Engineering</span>
              </div>

              <div>
                <FaLayerGroup />
                <span>Custom Solutions</span>
              </div>
            </div>

            <a href="#product-collection" className="products-primary-btn">
              Explore Products <FaArrowRight />
            </a>
          </div>
        </div>
      </section>

      {/* PRODUCT COLLECTION */}
      <section className="products-collection" id="product-collection">
        <div className="products-container">
          <div className="products-section-heading">
            <div>
              <Eyebrow>OUR ELEVATOR RANGE</Eyebrow>

              <h2>
                Explore Our
                <span> Product Collection.</span>
              </h2>
            </div>

            <p>
              Browse the elevator products and options presented in the
              MNC ELEVATOR brochure.
            </p>
          </div>

          <div className="products-filters" aria-label="Product categories">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <button
                  type="button"
                  key={category.name}
                  className={`products-filter ${
                    activeCategory === category.name ? "active" : ""
                  }`}
                  onClick={() => setActiveCategory(category.name)}
                  aria-pressed={activeCategory === category.name}
                >
                  <Icon />
                  <span>{category.name}</span>
                </button>
              );
            })}
          </div>

          <div className="products-results-info">
            <span>
              Showing <strong>{filteredProducts.length}</strong> products
            </span>

            <span>MNC Elevator Solutions</span>
          </div>

          <div className="products-grid">
            {filteredProducts.map((product) => {
              const Icon = product.icon;

              return (
                <article className="product-card" key={product.path}>
                  <Link
                    to={product.path}
                    className="product-card-image"
                    aria-label={`View ${product.name}`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      onError={handleImageError}
                    />

                    <span className="product-card-tag" style={{color:"white"}}>
                      {}
                    </span>

                    <span className="product-card-icon">
                      <Icon />
                    </span>

                    <span className="product-card-image-overlay" />
                  </Link>

                  <div className="product-card-content">
                    <div className="product-card-meta">
                      <span>{product.number}</span>
                      <span>MNC ELEVATOR</span>
                    </div>

                    <h3 style={{color:"white"}}>{product.name}</h3>

                    <p style={{color:"white"}}>{product.description}</p>

                    <Link to={product.path} className="product-card-link">
                      View Details <FaArrowRight />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE MNC */}
      <section className="products-benefits">
        <div className="products-container products-benefits-inner">
          <div className="products-benefits-title">
            <Eyebrow>THE MNC ADVANTAGE</Eyebrow>

            <h2>
              Why Choose
              <span> MNC ELEVATOR?</span>
            </h2>
          </div>

          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div className="products-benefit" key={benefit.title}>
                <div className="products-benefit-icon">
                  <Icon />
                </div>

                <div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FEATURED PRODUCT */}
      <section className="products-featured">
        <div className="products-container products-featured-grid">
          <div className="products-featured-image">
            <img
              src={`${IMAGE_BASE}/02-overview-images/goods-lift-overview.webp`}
              alt="Goods lift installation"
              loading="lazy"
              onError={handleImageError}
            />

            <div className="products-featured-image-caption">
              <span>01</span>
              <span>FEATURED ELEVATOR SOLUTION</span>
            </div>
          </div>

          <div className="products-featured-content">
            <Eyebrow>FEATURED PRODUCT</Eyebrow>

            <h2>
              Goods
              <span> Lift</span>
            </h2>

            <p>
              MNC ELEVATOR brochure lists a machine room type goods lift
              with a capacity range of 0.5 ton to 3 ton and a speed of
              1 mtr/sec.
            </p>

            <div className="products-featured-points">
              <div>
                <span className="featured-point-icon">
                  <FaUsers />
                </span>

                <span>
                  <strong>Capacity</strong>
                  <small>0.5 ton to 3 ton</small>
                </span>
              </div>

              <div>
                <span className="featured-point-icon">
                  <FaBolt />
                </span>

                <span>
                  <strong>Type</strong>
                  <small>Machine Room</small>
                </span>
              </div>

              <div>
                <span className="featured-point-icon">
                  <FaCogs />
                </span>

                <span>
                  <strong>Speed</strong>
                  <small>1 mtr/sec</small>
                </span>
              </div>

              <div>
                <span className="featured-point-icon">
                  <FaShieldAlt />
                </span>

                <span>
                  <strong>Listed Features</strong>
                  <small>ARD, Alarm Call, Fireman Switch</small>
                </span>
              </div>
            </div>

            <Link
              to="/products/goods-elevators"
              className="products-primary-btn"
            >
              View Full Details <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* DOORS AND ACCESSORIES */}
      <section className="specialized-lifts">
        <div className="products-container">
          <div className="specialized-section-heading">
            <Eyebrow>DOORS AND ACCESSORIES</Eyebrow>

            <h2>
              Details That Complete
              <span> Your Lift.</span>
            </h2>

            <p>
              Explore door designs and elevator accessories listed in the
              MNC ELEVATOR brochure. Availability depends on the selected
              product and project configuration.
            </p>
          </div>

          <div className="specialized-subheading">
            <FaBuilding />
            <h3>Elevator Door Collection</h3>
          </div>

          <div className="specialized-lift-grid">
            {doorCollection.map((item, index) => (
              <article className="specialized-lift-card" key={item.name}>
                <div className="specialized-lift-image">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    onError={handleImageError}
                  />

                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>

                <div className="specialized-lift-content">
                  <h4>{item.name}</h4>

                  <Link to="/contact">
                    Ask About This Option <FaArrowRight />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="specialized-subheading kitchen-heading">
            <FaSlidersH />
            <h3>Elevator Accessories</h3>
          </div>

          <div className="specialized-lift-grid">
            {accessoryCollection.map((item, index) => (
              <article className="specialized-lift-card" key={item.name}>
                <div className="specialized-lift-image">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    onError={handleImageError}
                  />

                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>

                <div className="specialized-lift-content">
                  <h4>{item.name}</h4>

                  <Link to="/contact">
                    Ask About This Option <FaArrowRight />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="products-cta">
        <div className="products-cta-overlay" />

        <div className="products-container products-cta-inner">
          <div className="products-cta-content">
            <Eyebrow>DISCUSS YOUR REQUIREMENT</Eyebrow>

            <h2>
              Find the Right Elevator
              <span> for Your Space.</span>
            </h2>

            <p>
              Tell us about your building and requirements.
              Let's explore a suitable elevator solution for your space.
            </p>
          </div>

          <Link to="/contact" className="products-primary-btn">
            <FaPhoneAlt />
            Get a Product Consultation
            <FaArrowRight />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Products;
