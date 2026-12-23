
import React, { useEffect, useRef, useState } from "react";
import "./OurElevatorCollection.css";

const PHONE = "919686878652";

const products = [
  {
    id: 1,
    name: "Golden Home Elevator",
    category: "Home Lifts",
    image: "/assets/images/elevators/golden-home-elevator.webp",
    description: "Elegant gold finish cabin with modern elevator engineering.",
    speed: "1 m/s",
    capacity: "300 kg to 450 kg",
    passengers: "4 to 6 Passengers",
    pit: "Pitless / 100mm minimal pit",
    price: "₹10 – ₹20 L*",
    features: [
      "Gold Embossed Mandala Ceiling",
      "Etched Gold Mirror Cabins",
      "Zero Shaft Machine Room",
    ],
  },
  {
    id: 2,
    name: "Rose Gold Home Elevator",
    category: "Home Lifts",
    image: "/assets/images/elevators/rose-gold-elevator.webp",
    description: "Contemporary rose gold cabin with floral detailing.",
    speed: "1 m/s",
    capacity: "200 kg to 320 kg",
    passengers: "2 to 4 Passengers",
    pit: "Zero Pit / Direct Floor Mounting",
    price: "₹10 – ₹20 L*",
    features: [
      "Sunburst Floral Mandala Ceiling",
      "Etched Rose Gold Mirror Walls",
      "Inlaid Circular Flower Marble Floor",
    ],
  },
  {
    id: 3,
    name: "Black Mirror Home Elevator",
    category: "Home Lifts",
    image: "/assets/images/elevators/black-mirror-elevator.webp",
    description: "Sleek black mirror cabin with ambient LED lighting.",
    speed: "1 m/s",
    capacity: "400 kg",
    passengers: "5 Passengers",
    pit: "150mm Shallow Pit",
    price: "₹11 – ₹22 L*",
    features: [
      "Illuminated Diffuse Canopy Ceiling",
      "Black Obsidian Mirror Panels",
      "Glass Touch Operating Panel",
    ],
  },
  {
    id: 4,
    name: "Ultra Luxury Home Elevator",
    category: "Home Lifts",
    image: "/assets/images/elevators/ultra-luxury-elevator.webp",
    description: "Statement cabin with decorative finishes and lighting.",
    speed: "1 m/s",
    capacity: "400 kg to 650 kg",
    passengers: "5 to 8 Passengers",
    pit: "100mm Minimal Pit / Ramp Option",
    price: "₹15 – ₹28 L*",
    features: [
      "Crystal Chandelier Ceiling",
      "Backlit Gold Geometric Jali",
      "Textured Decorative Wall Panels",
    ],
  },
  {
    id: 5,
    name: "Wooden Home Elevator",
    category: "Home Lifts",
    image: "/assets/images/elevators/wooden-home-elevator.webp",
    description: "Warm wooden cabin finish with ambient lighting.",
    speed: "1 m/s",
    capacity: "250 kg to 400 kg",
    passengers: "3 to 5 Passengers",
    pit: "Zero Pit / 100mm Shallow Pit",
    price: "₹12 – ₹20 L*",
    features: [
      "Teak and Walnut Wood Paneling",
      "Warm Ambient LED Strips",
      "Ornate Backlit Ceiling",
    ],
  },
  {
    id: 6,
    name: "Standard SS Elevator",
    category: "Passenger Lifts",
    image: "/assets/images/elevators/standard-ss-elevator.webp",
    description: "Brushed stainless steel cabin with modern LED lighting.",
    speed: "1 m/s",
    capacity: "320 kg to 400 kg",
    passengers: "4 to 5 Passengers",
    pit: "100mm Shallow Pit / Ramp Option",
    price: "₹09 – ₹13 L*",
    features: [
      "Brushed Hairline Stainless Steel",
      "Perimeter LED Cove Ceiling",
      "Laser Cut Accent Panels",
    ],
  },
  {
    id: 7,
    name: "SS Matt Elevator",
    category: "Passenger Lifts",
    image: "/assets/images/elevators/ss-matt-elevator.webp",
    description: "Matte black stainless steel with a refined interior finish.",
    speed: "1 m/s",
    capacity: "320 kg to 480 kg",
    passengers: "4 to 6 Passengers",
    pit: "150mm Shallow Pit / Ramp Option",
    price: "₹11 – ₹13 L*",
    features: [
      "Matte Black Stainless Steel Cabin",
      "Perimeter LED Cove Ceiling",
      "Warm Accent LED Strips",
    ],
  },
  {
    id: 8,
    name: "Round Glass Elevator",
    category: "Glass & Capsule",
    image: "/assets/images/elevators/round-glass-elevator.webp",
    description: "Curved glass elevator with a modern structural frame.",
    speed: "1 m/s",
    capacity: "400 kg to 630 kg",
    passengers: "5 to 8 Passengers",
    pit: "150mm Shallow Pit / MRL Drive",
    price: "₹35 – ₹45 L*",
    features: [
      "360 Degree Curved Toughened Glass",
      "Gold Bronze Anodized Structure",
      "Circular Radial Ceiling Lighting",
    ],
  },
  {
    id: 9,
    name: "Panoramic Glass Elevator",
    category: "Glass & Capsule",
    image: "/assets/images/elevators/panoramic-glass-elevator.webp",
    description: "Panoramic glass elevator with contemporary fittings.",
    speed: "1 m/s",
    capacity: "500 kg to 1000 kg",
    passengers: "6 to 13 Passengers",
    pit: "300mm Shallow Pit",
    price: "₹25 – ₹35 L*",
    features: [
      "360 Degree Transparent Glass",
      "Stainless Steel Spider Fittings",
      "Perimeter LED Base Lighting",
    ],
  },
  {
    id: 10,
    name: "Lumiere Crystal Round",
    category: "Glass & Capsule",
    image: "/assets/images/elevators/lumiere-round-lift.webp",
    description: "Crystal glass capsule lift for homes and atriums.",
    speed: "1 m/s",
    capacity: "630 kg to 1150 kg",
    passengers: "8 to 15 Passengers",
    pit: "350mm Shallow Pit",
    price: "₹35 – ₹60 L*",
    features: [
      "Cylindrical Curved Toughened Glass",
      "Champagne Gold Anodized Frame",
      "Spotlight Ring and Floor LED Halo",
    ],
  },
];

const filters = [
  "All Elevators",
  "Home Lifts",
  "Passenger Lifts",
  "Glass & Capsule",
];

function Arrow({ left = false }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={left ? "aec-arrow aec-arrow-left" : "aec-arrow"}
    >
      <path
        d="M5 12H19M12 5L19 12L12 19"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12.5L9.5 17L19 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ProductCard({ product, index }) {
  const message = `Hello MNC ELEVATOR, I would like to get a price quote for the ${product.name} model.`;
  const whatsappUrl = `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

  return (
    <article className="aec-card" style={{ "--card-index": index }}>
      <div className="aec-card-image">
        <img
          src={product.image}
          alt={`${product.name} by MNC ELEVATOR`}
          loading="lazy"
          decoding="async"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />

        <div className="aec-image-shade" />

        <span className="aec-category">{product.category}</span>

        <span className="aec-model-number">
          MODEL {String(product.id).padStart(2, "0")}
        </span>

        <div className="aec-image-content">
          <span className="aec-image-kicker">
            MNC ELEVATOR COLLECTION
          </span>

          <h3>{product.name}</h3>
          <p>{product.description}</p>
        </div>

        <div className="aec-image-frame" />
      </div>

      <div className="aec-card-content">
        <div className="aec-spec-grid">
          <div className="aec-spec">
            <span>Speed</span>
            <strong>{product.speed}</strong>
          </div>

          <div className="aec-spec">
            <span>Capacity</span>
            <strong>{product.capacity}</strong>
            <small>{product.passengers}</small>
          </div>

          <div className="aec-spec aec-spec-pit">
            <span>Pit Requirement</span>
            <strong>{product.pit}</strong>
          </div>
        </div>

        <div className="aec-features">
          <span className="aec-feature-title">KEY FEATURES</span>

          {product.features.map((feature) => (
            <div className="aec-feature" key={feature}>
              <span className="aec-check">
                <Check />
              </span>
              <span>{feature}</span>
            </div>
          ))}
        </div>

        <div className="aec-card-footer">
          <div className="aec-price">
            <span>Estimated Price</span>
            <strong>{product.price}</strong>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="aec-quote-button"
            aria-label={`Request a quote for ${product.name} on WhatsApp`}
          >
            <span>Get Quote</span>
            <Arrow />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function OurElevatorCollection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  const [activeFilter, setActiveFilter] = useState("All Elevators");
  const [revealed, setRevealed] = useState(false);

  const filteredProducts =
    activeFilter === "All Elevators"
      ? products
      : products.filter(
          (product) => product.category === activeFilter
        );

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!trackRef.current) return;

    trackRef.current.scrollTo({
      left: 0,
      behavior: "smooth",
    });
  }, [activeFilter]);

  const scrollProducts = (direction) => {
    const track = trackRef.current;

    if (!track) return;

    const card = track.querySelector(".aec-card");

    if (!card) return;

    const gap =
      Number.parseFloat(getComputedStyle(track).columnGap) || 20;

    track.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="our-elevator-collection"
      className={`aec-section ${revealed ? "aec-revealed" : ""}`}
      aria-labelledby="aec-title"
    >
      <div className="aec-container">
        <div className="aec-heading">
          <div className="aec-eyebrow">
            <span className="aec-eyebrow-orb" aria-hidden="true" />
            <span>THE MNC ELEVATOR COLLECTION</span>
            <span className="aec-eyebrow-year">
              ENGINEERED TO ELEVATE
            </span>
          </div>

          <div className="aec-heading-row">
            <div className="aec-heading-copy">
              <h2 id="aec-title">
                Elevate Your World.
                <span> Explore Our Elevators.</span>
              </h2>

              <p>
                Explore elevator solutions designed to bring
                together thoughtful engineering, functional
                performance and contemporary design.
              </p>
            </div>

            <div
              className="aec-navigation"
              aria-label="Product carousel controls"
            >
              <button
                type="button"
                aria-label="Scroll to previous products"
                onClick={() => scrollProducts(-1)}
              >
                <Arrow left />
              </button>

              <button
                type="button"
                aria-label="Scroll to next products"
                onClick={() => scrollProducts(1)}
              >
                <Arrow />
              </button>
            </div>
          </div>

          <div className="aec-heading-line">
            <span />
          </div>
        </div>

        <div className="aec-filter-row">
          <div
            className="aec-filters"
            role="group"
            aria-label="Filter elevators by category"
          >
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`aec-filter ${
                  activeFilter === filter ? "is-active" : ""
                }`}
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
              >
                {filter}

                {filter === "All Elevators" && (
                  <span aria-label={`${products.length} models`}>
                    {products.length}
                  </span>
                )}
              </button>
            ))}
          </div>

          <span className="aec-result-count" aria-live="polite">
            SHOWING {filteredProducts.length} MODELS
          </span>
        </div>

        <div className="aec-track-outer">
          <div
            className="aec-track"
            ref={trackRef}
            aria-label="Elevator models"
          >
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
              />
            ))}
          </div>
        </div>

        <div className="aec-signature">
          <div className="aec-signature-heading">
            <span className="aec-signature-icon" aria-hidden="true">
              ✧
            </span>

            <div>
              <strong>Designed Around You</strong>
              <span>Every detail has a purpose.</span>
            </div>
          </div>

          <div
            className="aec-signature-points"
            aria-label="Our focus"
          >
            <span>Modern Design</span>
            <i />
            <span>Precision Engineering</span>
            <i />
            <span>Dedicated Support</span>
          </div>

          <a href="#contact" className="aec-discover-link">
            DISCUSS YOUR PROJECT
            <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
