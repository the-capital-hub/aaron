
import React, { useEffect, useRef, useState } from "react";
import "./SpecializedElevators.css";
import Eyebrow from "../../components/Eyebrow/Eyebrow";

const products = [
  {
    name: "MRL Single Car Elevator",
    category: "Car Elevators",
    image: "/assets/images/specialized/apex-autovault-car-lift.webp",
    description:
      "Single Vehicle Machine Room Less Elevator for Luxury Garages and Showrooms.",
    speed: "0.25 m/s to 0.5 m/s",
    capacity: "3,000 kg to 5,000 kg (SUVs, Sports Cars and EV Vehicles)",
    pit: "1200mm Heavy Duty Pit or Ramp Access",
    features: [
      "Dual COP Control for In Car Driver Access",
      "Heavy Duty Diamond Plate Anti Skid Steel Floor",
      "Infrared Laser Vehicle Positioning Guidance",
    ],
    price: "₹40 to ₹45 L*",
    whatsapp:
      "https://wa.me/917592056788?text=Hello%20MNC%20ELEVATOR%2C%20I%20would%20like%20a%20price%20quote%20for%20the%20MRL%20Single%20Car%20Elevator.",
  },
  {
    name: "MRL Heavy Twin Car Elevator",
    category: "Car Elevators",
    image: "/assets/images/specialized/grand-autodrive-car-lift.webp",
    description:
      "High Capacity Machine Room Less Twin Car Elevator for Residential and Commercial Parking.",
    speed: "0.2 m/s to 0.35 m/s",
    capacity: "5,000 kg to 7,000 kg (Twin Vehicle and Heavy Luxury SUVs)",
    pit: "900mm Shallow Pit or Drive In Ramp",
    features: [
      "Wireless Remote Keyfob Control",
      "Twin Vehicle Platform and Structural Support",
      "Weather Sealed Outdoor Enclosure Kit",
    ],
    price: "₹38 to ₹40 L*",
    whatsapp:
      "https://wa.me/917592056788?text=Hello%20MNC%20ELEVATOR%2C%20I%20would%20like%20a%20price%20quote%20for%20the%20MRL%20Heavy%20Twin%20Car%20Elevator.",
  },
  {
    name: "MRL Stealth Luxury Car Elevator",
    category: "Car Elevators",
    image: "/assets/images/specialized/phantom-stealth-car-lift.webp",
    description:
      "Discreet Machine Room Less Subterranean Vehicle Elevator with Flush Top Deck.",
    speed: "0.15 m/s to 0.3 m/s",
    capacity: "3,500 kg to 6,000 kg (Supercars, Armored SUVs and EVs)",
    pit: "1500mm Water Tight Sub Grade Pit",
    features: [
      "Flush Drive Over Top Deck Conceals Vehicle Below Ground",
      "Heavy Duty Waterproof Submersible MRL System",
      "High Load Capacity for Heavy SUVs and Supercars",
    ],
    price: "₹42 to ₹44 L*",
    whatsapp:
      "https://wa.me/917592056788?text=Hello%20MNC%20ELEVATOR%2C%20I%20would%20like%20a%20price%20quote%20for%20the%20MRL%20Stealth%20Luxury%20Car%20Elevator.",
  },
  {
    name: "Small Stainless Kitchen Lift",
    category: "Kitchen Elevators",
    image: "/assets/images/specialized/culinarypro-kitchen-dumbwaiter.webp",
    description:
      "Food Grade Dumbwaiter for Villa Kitchens and Duplex Dining Spaces.",
    speed: "0.35 m/s to 0.5 m/s",
    capacity: "100 kg to 150 kg (Food Trays, Crockery and Groceries)",
    pit: "Zero Pit or Countertop Level Mounting",
    features: [
      "Food Grade 304 Stainless Steel Cabin",
      "Countertop Height Access for Easy Loading",
      "Infrared Food Heating Lamp Option",
    ],
    price: "₹4 to ₹5 L*",
    whatsapp:
      "https://wa.me/917592056788?text=Hello%20MNC%20ELEVATOR%2C%20I%20would%20like%20a%20price%20quote%20for%20the%20Small%20Stainless%20Kitchen%20Lift.",
  },
  {
    name: "Medium Stainless Kitchen Lift",
    category: "Kitchen Elevators",
    image: "/assets/images/specialized/chefmaster-food-lift.webp",
    description:
      "Multi Level Food and Beverage Service Elevator for Hotels and Cafes.",
    speed: "0.4 m/s to 0.6 m/s",
    capacity: "200 kg to 250 kg (Multi Tray Hotel and Catering Loads)",
    pit: "150mm Minimal Pit or Floor Access",
    features: [
      "Dual Level Heated Compartments",
      "Washable Hygienic Stainless Steel Interior Panels",
      "Microprocessor Floor Call Stations",
    ],
    price: "₹5 to ₹6 L*",
    whatsapp:
      "https://wa.me/917592056788?text=Hello%20MNC%20ELEVATOR%2C%20I%20would%20like%20a%20price%20quote%20for%20the%20Medium%20Stainless%20Kitchen%20Lift.",
  },
  {
    name: "Heavy Duty Stainless Kitchen Lift",
    category: "Kitchen Elevators",
    image: "/assets/images/specialized/express-pantry-kitchen-lift.webp",
    description:
      "Compact Domestic Food and Grocery Dumbwaiter for Villa Pantries.",
    speed: "0.3 m/s to 0.45 m/s",
    capacity: "300 kg to 500 kg (Meals, Heavy Supplies and Catering)",
    pit: "Zero Pit or Countertop and Cabinet Mount",
    features: [
      "Compact Design for Cabinet Shafts",
      "Quiet Motor Operation",
      "Removable Food Grade Glass and Stainless Steel Trays",
    ],
    price: "₹7 to ₹8 L*",
    whatsapp:
      "https://wa.me/917592056788?text=Hello%20MNC%20ELEVATOR%2C%20I%20would%20like%20a%20price%20quote%20for%20the%20Heavy%20Duty%20Stainless%20Kitchen%20Lift.",
  },
  {
    name: "Stretcher and Bed Hospital Elevator",
    category: "Hospital Elevators",
    image: "/assets/images/specialized/mediguard-hospital-lift.webp",
    description:
      "Hospital Elevator designed for stretcher movement and precise floor leveling.",
    speed: "1.0 m/s to 1.75 m/s",
    capacity: "1,020 kg to 1,600 kg (15 to 24 Passengers / Bed Stretcher)",
    pit: "1500mm Pit Depth",
    features: [
      "Stainless Steel Interior and Handrails",
      "Soft Start and Soft Stop VVVF Motion",
      "Emergency Priority Mode for Medical Staff",
    ],
    price: "₹12 to ₹24 L*",
    whatsapp:
      "https://wa.me/917592056788?text=Hello%20MNC%20ELEVATOR%2C%20I%20would%20like%20a%20price%20quote%20for%20the%20Stretcher%20and%20Bed%20Hospital%20Elevator.",
  },
  {
    name: "Heavy Duty Industrial Freight Elevator",
    category: "Industrial Lifts",
    image: "/assets/images/specialized/titan-freight-lift.webp",
    description:
      "Material and Cargo Handling Lift for Factories, Warehouses and Logistics Facilities.",
    speed: "0.5 m/s to 1.0 m/s",
    capacity: "1,000 kg to 5,000 kg (Pallet Jacks and Heavy Machinery)",
    pit: "1500mm Industrial Pit",
    features: [
      "Diamond Plate Anti Skid Steel Floor",
      "Heavy Impact Load Handling",
      "Heavy Duty Rubber Wall Bumper Guards",
    ],
    price: "₹9.5 to ₹25 L*",
    whatsapp:
      "https://wa.me/917592056788?text=Hello%20MNC%20ELEVATOR%2C%20I%20would%20like%20a%20price%20quote%20for%20the%20Heavy%20Duty%20Industrial%20Freight%20Elevator.",
  },
];

const categories = [
  "All Specialized",
  "Car Elevators",
  "Kitchen Elevators",
  "Hospital Elevators",
  "Industrial Lifts",
];

function SpecializedElevators() {
  const [activeCategory, setActiveCategory] = useState("All Specialized");

  const trackRef = useRef(null);
  const sectionRef = useRef(null);

  const filteredProducts =
    activeCategory === "All Specialized"
      ? products
      : products.filter(
          (product) => product.category === activeCategory
        );

  // Scroll reveal with fallback
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const showSection = () => {
      section.classList.add("se-visible");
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

  // Reset carousel after category change
  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.scrollTo({
        left: 0,
        behavior: "smooth",
      });
    }
  }, [activeCategory]);

  // Carousel navigation
  const moveCarousel = (direction) => {
    if (!trackRef.current) return;

    const card = trackRef.current.querySelector(".se-card");
    const distance = card
      ? card.getBoundingClientRect().width + 22
      : 360;

    trackRef.current.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  };

  return (
    <section
      className="se-section"
      id="specialized-elevators"
      ref={sectionRef}
      aria-labelledby="se-main-title"
    >
      <div className="se-heading">
        <Eyebrow>MNC ELEVATOR COLLECTION</Eyebrow>

        <h2 className="se-title" id="se-main-title">
          Specialized <span>Elevator Models</span>
        </h2>

        <p className="se-subtitle">
          Explore specialized elevator solutions for vehicle
          movement, kitchen services, healthcare facilities
          and industrial applications.
        </p>
      </div>

      {/* Category Filters */}
      <div className="se-filters" aria-label="Filter elevator categories">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`se-filter ${
              activeCategory === category ? "active" : ""
            }`}
            onClick={() => setActiveCategory(category)}
            aria-pressed={activeCategory === category}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Product Carousel */}
      <div className="se-carousel">
        <button
          type="button"
          className="se-arrow se-arrow-left"
          onClick={() => moveCarousel(-1)}
          aria-label="Previous products"
        >
          <span aria-hidden="true">←</span>
        </button>

        <div
          className="se-track"
          ref={trackRef}
          role="region"
          aria-label="Specialized elevator products"
          tabIndex={0}
        >
          {filteredProducts.map((product, index) => (
            <article
              className="se-card"
              key={product.name}
              style={{ "--card-index": index }}
            >
              <div className="se-card-inner">
                <div className="se-image-wrap">
                  <img
                    src={product.image}
                    alt={`${product.name} by MNC ELEVATOR`}
                    className="se-product-image"
                    loading="lazy"
                    decoding="async"
                  />

                  <div className="se-image-overlay" />

                  <span className="se-category-tag">
                    {product.category}
                  </span>

                  <div className="se-image-caption">
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                  </div>
                </div>

                <div className="se-card-content">
                  <div className="se-specs">
                    <div className="se-spec">
                      <span>Speed</span>
                      <strong>{product.speed}</strong>
                    </div>

                    <div className="se-spec">
                      <span>Capacity</span>
                      <strong>{product.capacity}</strong>
                    </div>

                    <div className="se-spec se-spec-wide">
                      <span>Pit Requirement</span>
                      <strong>{product.pit}</strong>
                    </div>
                  </div>

                  <ul className="se-features">
                    {product.features.map((feature) => (
                      <li key={feature}>
                        <span className="se-check" aria-hidden="true">
                          ✓
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="se-card-footer">
                    <div className="se-price">
                      <span>Estimated Price</span>
                      <strong>{product.price}</strong>
                    </div>

                    <a
                      href={product.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="se-quote-btn"
                      aria-label={`Get a quote for ${product.name}`}
                    >
                      Get Quote
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <button
          type="button"
          className="se-arrow se-arrow-right"
          onClick={() => moveCarousel(1)}
          aria-label="Next products"
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <div className="se-bottom-note">
        <span aria-hidden="true" />
        Explore our specialized elevator solutions
        <span aria-hidden="true" />
      </div>

      <p className="se-price-disclaimer">
        *Prices are indicative estimates and may vary based on site
        conditions, specifications and final quotation.
      </p>
    </section>
  );
}

export default SpecializedElevators;
