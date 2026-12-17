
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
  FaCar,
  FaBuilding,
  FaArrowRight,
  FaShieldAlt,
  FaCogs,
  FaBolt,
  FaSlidersH,
  FaPhoneAlt,
  FaUtensils,
} from "react-icons/fa";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import "./Products.css";

gsap.registerPlugin(ScrollTrigger);

const fallbackImage = "/images/elevators/standard-ss-elevator.png";

const products = [
  {
    name: "Home Elevators",
    path: "/products/home-elevators",
    icon: FaHome,
    image: fallbackImage,
    tag: "Residential",
    number: "01",
    description:
      "Comfortable elevator solutions designed for modern homes and private residences.",
  },
  {
    name: "Passenger Elevators",
    path: "/products/passenger-elevators",
    icon: FaUsers,
    image: fallbackImage,
    tag: "Popular Choice",
    number: "02",
    description:
      "Vertical transportation solutions for residential, commercial and institutional buildings.",
  },
  {
    name: "Glass Elevators",
    path: "/products/glass-elevators",
    icon: FaGlassMartiniAlt,
    image: fallbackImage,
    tag: "Modern Design",
    number: "03",
    description:
      "Contemporary elevator designs that complement modern architecture.",
  },
  {
    name: "Capsule Elevators",
    path: "/products/capsule-elevators",
    icon: FaLayerGroup,
    image: fallbackImage,
    tag: "Premium",
    number: "04",
    description:
      "Panoramic elevator solutions designed for distinctive architectural spaces.",
  },
  {
    name: "Hospital Elevators",
    path: "/products/hospital-elevators",
    icon: FaHospital,
    image: "/assets/images/specialized/mediguard-hospital-lift.webp",
    tag: "Healthcare",
    number: "05",
    description:
      "Elevator solutions designed for patient movement and healthcare facilities.",
  },
  {
    name: "Goods Elevators",
    path: "/products/goods-elevators",
    icon: FaBox,
    image: "/assets/images/specialized/titan-freight-lift.webp",
    tag: "Industrial",
    number: "06",
    description:
      "Practical vertical transportation solutions for goods and industrial operations.",
  },
  {
    name: "Car Elevators",
    path: "/products/car-elevators",
    icon: FaCar,
    image: "/assets/images/specialized/apex-autovault-car-lift.webp",
    tag: "Specialized",
    number: "07",
    description:
      "Specialized elevator solutions for vehicle movement in parking and commercial spaces.",
  },
  {
    name: "MRL Elevators",
    path: "/products/mrl-elevators",
    icon: FaBuilding,
    image: fallbackImage,
    tag: "Space Efficient",
    number: "08",
    description:
      "Machine room less elevator solutions designed for efficient building space utilization.",
  },
];

const carLiftImages = [
  {
    name: "Apex Autovault",
    image: "/assets/images/specialized/apex-autovault-car-lift.webp",
  },
  {
    name: "Grand Autodrive",
    image: "/assets/images/specialized/grand-autodrive-car-lift.webp",
  },
  {
    name: "Phantom Stealth",
    image: "/assets/images/specialized/phantom-stealth-car-lift.webp",
  },
];

const kitchenLiftImages = [
  {
    name: "Chefmaster Food Lift",
    image: "/assets/images/specialized/chefmaster-food-lift.webp",
  },
  {
    name: "CulinaryPro Kitchen Lift",
    image: "/assets/images/specialized/culinarypro-kitchen-dumbwaiter.webp",
  },
  {
    name: "Express Pantry Lift",
    image: "/assets/images/specialized/express-pantry-kitchen-lift.webp",
  },
];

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

  const handleImageError = (event) => {
    const image = event.currentTarget;

    if (image.src.includes("standard-ss-elevator.png")) return;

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
              Discover elevator solutions for homes, commercial
              spaces, healthcare facilities and industrial
              requirements.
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
              Explore our elevator categories and discover
              solutions for different building requirements.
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

                    <span className="product-card-tag">
                      {product.tag}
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

                    <h3>{product.name}</h3>
                    <p>{product.description}</p>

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
              src={fallbackImage}
              alt="Passenger elevator interior"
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
              Passenger
              <span> Elevators</span>
            </h2>

            <p>
              Designed for comfortable and convenient movement
              across residential, commercial and institutional
              buildings.
            </p>

            <div className="products-featured-points">
              <div>
                <span className="featured-point-icon"><FaUsers /></span>
                <span>
                  <strong>Capacity</strong>
                  <small>Based on project requirements</small>
                </span>
              </div>

              <div>
                <span className="featured-point-icon"><FaBolt /></span>
                <span>
                  <strong>Drive Options</strong>
                  <small>Configuration dependent</small>
                </span>
              </div>

              <div>
                <span className="featured-point-icon"><FaCogs /></span>
                <span>
                  <strong>Interior Design</strong>
                  <small>Multiple finish options</small>
                </span>
              </div>

              <div>
                <span className="featured-point-icon"><FaShieldAlt /></span>
                <span>
                  <strong>Safety Features</strong>
                  <small>Based on selected configuration</small>
                </span>
              </div>
            </div>

            <Link
              to="/products/passenger-elevators"
              className="products-primary-btn"
            >
              View Full Details <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* SPECIALIZED LIFTS */}
      <section className="specialized-lifts">
        <div className="products-container">
          <div className="specialized-section-heading">
            <Eyebrow>SPECIALIZED SOLUTIONS</Eyebrow>
            <h2>
              More Solutions for
              <span> Specialized Spaces.</span>
            </h2>
            <p>
              Explore selected vehicle, kitchen and food lift
              solutions from our specialized image collection.
            </p>
          </div>

          <div className="specialized-subheading">
            <FaCar />
            <h3>Car Lift Solutions</h3>
          </div>

          <div className="specialized-lift-grid">
            {carLiftImages.map((item, index) => (
              <article className="specialized-lift-card" key={item.name}>
                <div className="specialized-lift-image">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    onError={handleImageError}
                  />
                  <span>0{index + 1}</span>
                </div>
                <div className="specialized-lift-content">
                  <h4>{item.name}</h4>
                  <Link to="/products/car-elevators">
                    Explore Car Elevators <FaArrowRight />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="specialized-subheading kitchen-heading">
            <FaUtensils />
            <h3>Kitchen and Food Lifts</h3>
          </div>

          <div className="specialized-lift-grid">
            {kitchenLiftImages.map((item, index) => (
              <article className="specialized-lift-card" key={item.name}>
                <div className="specialized-lift-image">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    onError={handleImageError}
                  />
                  <span>0{index + 1}</span>
                </div>
                <div className="specialized-lift-content">
                  <h4>{item.name}</h4>
                  <Link to="/products/goods-elevators">
                    Explore Lift Solutions <FaArrowRight />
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
