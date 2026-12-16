
import React, { useEffect, useRef, useState } from "react";
import "./SpecializedElevators.css";
import Eyebrow from "../../components/Eyebrow/Eyebrow";

const products = [
  {
    name: "MRL single Car Elevator",
    category: "Car Elevators",
    image: "/assets/images/specialized/apex-autovault-car-lift.webp",
    description:
      "Single Vehicle Machine-Room-Less (MRL) Elevator for Luxury Garages & Showrooms",
    speed: "0.25 m/s - 0.5 m/s",
    capacity: "3,000 kg - 5,000 kg (SUVs, Sports Cars & EV Vehicles)",
    pit: "1200mm Heavy-Duty Pit or Ramp Access",
    features: [
      "Dual COP Control for In-Car Driver Access",
      "Heavy-Duty Diamond Plate Anti-Skid Steel Floor",
      "Infrared Laser Vehicle Positioning Guidance",
    ],
    price: "₹40 – ₹45 L*",
    whatsapp:
      "https://wa.me/917592056788?text=Hello%20Aaron%20Elevators%2C%20I%20would%20like%20to%20get%20a%20price%20quote%20for%20the%20MRL%20single%20Car%20Elevator%20(Car%20Elevators)%20model.",
  },
  {
    name: "MRL Heavy twin Car Elevator",
    category: "Car Elevators",
    image: "/assets/images/specialized/grand-autodrive-car-lift.webp",
    description:
      "High-Capacity Machine-Room-Less Twin Car Elevator for Residential & Commercial Parking",
    speed: "0.2 m/s - 0.35 m/s",
    capacity: "5,000 kg - 7,000 kg (Twin Vehicle / Heavy Luxury SUVs)",
    pit: "900mm Shallow Pit / Drive-in Ramp",
    features: [
      "Wireless Remote Keyfob Control",
      "Twin Vehicle Platform & Structural Support",
      "Weather-Sealed Outdoor Enclosure Kit",
    ],
    price: "₹38 – ₹40 L*",
    whatsapp:
      "https://wa.me/917592056788?text=Hello%20Aaron%20Elevators%2C%20I%20would%20like%20to%20get%20a%20price%20quote%20for%20the%20MRL%20Heavy%20twin%20Car%20Elevator%20(Car%20Elevators)%20model.",
  },
  {
    name: "MRL Stealth Luxury Car Elevators",
    category: "Car Elevators",
    image: "/assets/images/specialized/phantom-stealth-car-lift.webp",
    description:
      "Discreet Machine-Room-Less Subterranean Vehicle Elevator with Flush Top Deck",
    speed: "0.15 m/s - 0.3 m/s",
    capacity: "3,500 kg - 6,000 kg (Supercars, Armored SUVs & EVs)",
    pit: "1500mm Water-Tight Sub-Grade Pit",
    features: [
      "Flush Drive-Over Top Deck Conceals Car Below Lawn or Driveway",
      "Heavy Duty Waterproof Submersible MRL System",
      "High Load Capacity for Heavy Armored SUVs & Supercars",
    ],
    price: "₹42 – ₹44 L*",
    whatsapp:
      "https://wa.me/917592056788?text=Hello%20Aaron%20Elevators%2C%20I%20would%20like%20to%20get%20a%20price%20quote%20for%20the%20MRL%20Stealth%20Luxury%20Car%20Elevators%20(Car%20Elevators)%20model.",
  },
  {
    name: "Small Stainless Kitchen Lift",
    category: "Kitchen Elevators",
    image: "/assets/images/specialized/culinarypro-kitchen-dumbwaiter.webp",
    description:
      "Hygienic Food-Grade Dumbwaiter for Villa Kitchens & Duplex Dining",
    speed: "0.35 m/s - 0.5 m/s",
    capacity: "100 kg - 150 kg (Food Trays, Crockery & Groceries)",
    pit: "Zero Pit / Countertop Level Mounting",
    features: [
      "Food-Grade 304 Stainless Steel Cabin",
      "Countertop Height Access for Easy Loading",
      "Infrared Food Heating Lamp Option",
    ],
    price: "₹4 – ₹5 L*",
    whatsapp:
      "https://wa.me/917592056788?text=Hello%20Aaron%20Elevators%2C%20I%20would%20like%20to%20get%20a%20price%20quote%20for%20the%20Small%20Stainless%20Kitchen%20Lift%20(Kitchen%20Elevators)%20model.",
  },
  {
    name: "Medium Stainless Kitchen Lift",
    category: "Kitchen Elevators",
    image: "/assets/images/specialized/chefmaster-food-lift.webp",
    description:
      "High-Capacity Multi-Level Food & Beverage Service Elevator for Hotels & Cafes",
    speed: "0.4 m/s - 0.6 m/s",
    capacity: "200 kg - 250 kg (Multi-Tray Hotel & Catering Loads)",
    pit: "150mm Minimal Pit / Floor Access",
    features: [
      "Dual-Level Heated Compartments",
      "Washable Hygienic SS Interior Panels",
      "Microprocessor Floor Call Stations",
    ],
    price: "₹5 – ₹6 L*",
    whatsapp:
      "https://wa.me/917592056788?text=Hello%20Aaron%20Elevators%2C%20I%20would%20like%20to%20get%20a%20price%20quote%20for%20the%20Medium%20Stainless%20Kitchen%20Lift%20(Kitchen%20Elevators)%20model.",
  },
  {
    name: "Heavy Duty Stainless Kitchen Lift",
    category: "Kitchen Elevators",
    image: "/assets/images/specialized/express-pantry-kitchen-lift.webp",
    description:
      "Ultra-Compact Domestic Food & Grocery Dumbwaiter for Villa Pantries",
    speed: "0.3 m/s - 0.45 m/s",
    capacity: "300 kg - 500 kg (Meals, Heavy Supplies & Catering)",
    pit: "Zero Pit / Countertop & Cabinet Mount",
    features: [
      "Slim Footprint Fits Directly Inside Cabinet Shafts",
      "Whisper-Quiet Silent Motor Operation (<40 dB)",
      "Removable Food-Grade Glass & SS Trays",
    ],
    price: "₹7 – ₹8 L*",
    whatsapp:
      "https://wa.me/917592056788?text=Hello%20Aaron%20Elevators%2C%20I%20would%20like%20to%20get%20a%20price%20quote%20for%20the%20Heavy%20Duty%20Stainless%20Kitchen%20Lift%20(Kitchen%20Elevators)%20model.",
  },
  {
    name: "Aaron Stretcher & Bed Hospital Elevator",
    category: "Hospital Elevators",
    image: "/assets/images/specialized/mediguard-hospital-lift.webp",
    description:
      "Smooth Stretcher Transition & Micro-Precision Leveling for Healthcare Facilities",
    speed: "1.0 m/s - 1.75 m/s",
    capacity: "1,020 kg - 1,600 kg (15 - 24 Passengers / Bed Stretcher)",
    pit: "1500mm Pit Depth",
    features: [
      "Antimicrobial Stainless Steel & Handrails",
      "Jerk-Free Soft-Start / Soft-Stop VVVF Motion",
      "Priority Emergency Override Mode for Doctors",
    ],
    price: "₹12 – ₹24 L*",
    whatsapp:
      "https://wa.me/917592056788?text=Hello%20Aaron%20Elevators%2C%20I%20would%20like%20to%20get%20a%20price%20quote%20for%20the%20Aaron%20Stretcher%20%26%20Bed%20Hospital%20Elevator%20(Hospital%20Elevators)%20model.",
  },
  {
    name: "Aaron Heavy Duty Industrial Freight Elevator",
    category: "Industrial Lifts",
    image: "/assets/images/specialized/titan-freight-lift.webp",
    description:
      "Rugged Material & Cargo Handling Lift for Factories, Warehouses & Logistics Parks",
    speed: "0.5 m/s - 1.0 m/s",
    capacity: "1,000 kg - 5,000 kg (Pallet Jacks & Heavy Machinery)",
    pit: "1500mm Industrial Pit",
    features: [
      "Diamond Plate Anti-Skid Steel Floor",
      "Forklift-Rated Heavy Impact Load Capacity",
      "Heavy-Duty Rubber Wall Bumper Guards",
    ],
    price: "₹9.5 – ₹25 L*",
    whatsapp:
      "https://wa.me/917592056788?text=Hello%20Aaron%20Elevators%2C%20I%20would%20like%20to%20get%20a%20price%20quote%20for%20the%20Aaron%20Heavy%20Duty%20Industrial%20Freight%20Elevator%20(Industrial%20Lifts)%20model.",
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
      : products.filter((product) => product.category === activeCategory);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            section.classList.add("se-visible");
            observer.unobserve(section);
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  }, [activeCategory]);

  const moveCarousel = (direction) => {
    if (!trackRef.current) return;

    const card = trackRef.current.querySelector(".se-card");
    const distance = card ? card.offsetWidth + 24 : 360;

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
    >
      <div className="se-heading">
        <Eyebrow>
            OUR ELEVATOR COLLECTION

        </Eyebrow>
        

        <h2 className="se-title">
          Specialized <span>Elevator Models</span>
        </h2>

        <p className="se-subtitle">
          Advanced elevator solutions designed for unique requirements
          across residential, commercial and industrial spaces.
        </p>
      </div>

      <div className="se-filters">
        {categories.map((category) => (
          <button
            key={category}
            className={`se-filter ${
              activeCategory === category ? "active" : ""
            }`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="se-carousel">
        <button
          className="se-arrow se-arrow-left"
          onClick={() => moveCarousel(-1)}
          aria-label="Previous products"
        >
          &#8592;
        </button>

        <div className="se-track" ref={trackRef}>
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
                    alt={product.name}
                    className="se-product-image"
                    loading="lazy"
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
                        <span className="se-check">✓</span>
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
                    >
                      Get Quote
                      <span>↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <button
          className="se-arrow se-arrow-right"
          onClick={() => moveCarousel(1)}
          aria-label="Next products"
        >
          &#8594;
        </button>
      </div>

      <div className="se-bottom-note">
        <span />
        Explore our specialized elevator solutions
        <span />
      </div>
    </section>
  );
}

export default SpecializedElevators;
