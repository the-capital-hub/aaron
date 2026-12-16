
import React, { useEffect, useRef, useState } from "react";
import "./OurClients.css";

const clientRows = [
  [
    {
      name: "The Rameshwaram Cafe",
      logo: "/assets/images/clients/rameshwaram-cafe.webp",
    },
    {
      name: "State Bank of India",
      logo: "/assets/images/clients/sbi.webp",
    },
    {
      name: "City Union Bank",
      logo: "/assets/images/clients/city-union-bank.webp",
    },
    {
      name: "IDFC FIRST Bank",
      logo: "/assets/images/clients/idfc-first.webp",
    },
    {
      name: "ZUDIO",
      logo: "/assets/images/clients/zudio.webp",
    },
    {
      name: "TRENDS",
      logo: "/assets/images/clients/trends.webp",
    },
    {
      name: "Skyline Builders",
      logo: "/assets/images/clients/skyline-builders.webp",
    },
  ],
  [
    {
      name: "Indel Money",
      logo: "/assets/images/clients/indel-money.webp",
    },
    {
      name: "Creo Homes",
      logo: "/assets/images/clients/creo-homes.webp",
    },
    {
      name: "Breadworld",
      logo: "/assets/images/clients/breadworld.webp",
    },
    {
      name: "Silpi Architects",
      logo: "/assets/images/clients/silpi-architects.webp",
    },
    {
      name: "SAN Builders",
      logo: "/assets/images/clients/san-builders.webp",
    },
    {
      name: "CMI Public School",
      logo: "/assets/images/clients/cmi-public-school.webp",
    },
  ],
];

const industries = [
  {
    icon: "⌂",
    title: "Banking & Financial Services",
  },
  {
    icon: "▦",
    title: "Commercial Enterprises",
  },
  {
    icon: "✚",
    title: "Healthcare Institutions",
  },
  {
    icon: "▤",
    title: "Educational Institutions",
  },
  {
    icon: "◇",
    title: "Residential & Real Estate",
  },
];

// Client logo card
const ClientCard = ({ client }) => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="aoc-client-card">
      <div className="aoc-card-shine" aria-hidden="true" />

      {!imageFailed ? (
        <img
          src={client.logo}
          alt={`${client.name} logo`}
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <span className="aoc-client-fallback">
          {client.name}
        </span>
      )}
    </div>
  );
};

// Infinite marquee
const ClientMarquee = ({ clients, reverse = false }) => {
  return (
    <div className="aoc-marquee">
      <div
        className={`aoc-marquee-track ${
          reverse ? "aoc-reverse" : ""
        }`}
      >
        {[0, 1].map((copy) => (
          <div
            className="aoc-marquee-group"
            key={copy}
            aria-hidden={copy === 1}
          >
            {clients.map((client) => (
              <ClientCard
                key={`${copy}-${client.name}`}
                client={client}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

const OurClients = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  // Scroll reveal
  useEffect(() => {
    const element = sectionRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="our-clients"
      className={`aoc-section ${
        visible ? "aoc-visible" : ""
      }`}
    >
      {/* Background decorations */}
      <div
        className="aoc-background-glow"
        aria-hidden="true"
      />

      <div
        className="aoc-floating-orb aoc-orb-one"
        aria-hidden="true"
      >
        <span />
      </div>

      <div
        className="aoc-floating-orb aoc-orb-two"
        aria-hidden="true"
      >
        <span />
      </div>

      <div className="aoc-container">

        {/* Section heading */}
        <div className="aoc-heading aoc-reveal">

          <span className="aoc-eyebrow">
            <span
              className="aoc-eyebrow-dot"
              aria-hidden="true"
            />
            TRUSTED PARTNERS
          </span>

          <h2>
            Building Relationships.
            <span> Elevating Possibilities.</span>
          </h2>

          <p>
            MAC ELEVATOR values every partnership.
            Our elevator solutions are designed to support
            the diverse requirements of residential,
            commercial and institutional spaces.
          </p>
        </div>

        {/* Client logo rows */}
        <div className="aoc-rows aoc-reveal aoc-delay-one">

          <ClientMarquee clients={clientRows[0]} />

          <ClientMarquee
            clients={clientRows[1]}
            reverse={true}
          />

        </div>

        {/* Industries strip */}
        <div className="aoc-industry-strip aoc-reveal aoc-delay-two">

          <div className="aoc-industry-heading">
            <span className="aoc-industry-icon">
              ✦
            </span>

            <span>Industries We Serve</span>
          </div>

          <div className="aoc-industries">
            {industries.map((industry, index) => (
              <div
                className="aoc-industry"
                key={industry.title}
                style={{
                  "--industry-index": index,
                }}
              >
                <span className="aoc-industry-symbol">
                  {industry.icon}
                </span>

                <span>{industry.title}</span>
              </div>
            ))}
          </div>

        </div>

        {/* Decorative bottom line */}
        <div className="aoc-bottom-line aoc-reveal aoc-delay-three">
          <span />
          <span className="aoc-bottom-diamond">◆</span>
          <span />
        </div>

      </div>
    </section>
  );
};

export default OurClients;
