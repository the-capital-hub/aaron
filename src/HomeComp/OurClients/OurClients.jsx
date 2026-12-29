
import React, { useEffect, useState } from "react";
import "./OurClients.css";

const clientRows = [
  [
    {
      name: "Altius Hospitals",
      logo: "/assets/images/clients/01_Altius_Hospitals.png",
    },
    {
      name: "Sukino",
      logo: "/assets/images/clients/02_Sukino.png",
    },
    {
      name: "Zepto",
      logo: "/assets/images/clients/03_Zepto.png",
    },
    {
      name: "Kaveri Super Station",
      logo: "/assets/images/clients/04_Kaveri_Super_Station.png",
    },
    {
      name: "Shree Narayana Kids School",
      logo: "/assets/images/clients/05_Shree_Narayana_Kids_School.png",
    },
    {
      name: "OYUM",
      logo: "/assets/images/clients/06_OYUM.png",
    },
  ],
  [
    {
      name: "FAD House",
      logo: "/assets/images/clients/07_FAD_House.png",
    },
    {
      name: "BIBA",
      logo: "/assets/images/clients/08_BIBA.png",
    },
    {
      name: "Palladium Hotels & Resorts",
      logo: "/assets/images/clients/09_Palladium_Hotels_and_Resorts.png",
    },
    {
      name: "365 Spaces",
      logo: "/assets/images/clients/10_365_Spaces.png",
    },
    {
      name: "Pooja Appliances",
      logo: "/assets/images/clients/11_Pooja_Appliances.png",
    },
    {
      name: "VSM",
      logo: "/assets/images/clients/12_VSM.png",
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

// CLIENT LOGO CARD
const ClientCard = ({ client }) => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="aoc-client-card">
      <div className="aoc-card-shine" aria-hidden="true" />

      {!imageFailed ? (
        <img
          src={client.logo}
          alt={client.name}
          title={client.name}
          loading="lazy"
          decoding="async"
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

// INFINITE MARQUEE
const ClientMarquee = ({ clients, reverse = false }) => {
  return (
    <div
      className="aoc-marquee"
      role="group"
      aria-label="Client logos"
    >
      <div
        className={`aoc-marquee-track ${
          reverse ? "aoc-reverse" : ""
        }`}
      >
        {[0, 1].map((copy) => (
          <div
            className="aoc-marquee-group"
            key={copy}
            aria-hidden={copy === 1 ? "true" : undefined}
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
  const [visible, setVisible] = useState(false);

  // SCROLL REVEAL
  useEffect(() => {
    const section = document.getElementById("our-clients");

    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      prefersReducedMotion ||
      !("IntersectionObserver" in window)
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(section);
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="our-clients"
      className={`aoc-section ${
        visible ? "aoc-visible" : ""
      }`}
      aria-labelledby="aoc-title"
    >
      {/* BACKGROUND DECORATIONS */}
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

        {/* SECTION HEADING */}
        <div className="aoc-heading aoc-reveal">
          <span className="aoc-eyebrow">
            <span
              className="aoc-eyebrow-dot"
              aria-hidden="true"
            />
            OUR ESTEEMED CLIENTS
          </span>

          <h2 id="aoc-title">
            Building Relationships.
            <span> Elevating Possibilities.</span>
          </h2>

          <p>
            MNC ELEVATOR values every partnership.
            Our elevator solutions are designed to support
            the diverse requirements of residential,
            commercial and institutional spaces.
          </p>
        </div>

        {/* CLIENT LOGO ROWS */}
        <div className="aoc-rows aoc-reveal aoc-delay-one">
          <ClientMarquee clients={clientRows[0]} />

          <ClientMarquee
            clients={clientRows[1]}
            reverse
          />
        </div>

        {/* INDUSTRIES STRIP */}
        <div className="aoc-industry-strip aoc-reveal aoc-delay-two">
          <div className="aoc-industry-heading">
            <span
              className="aoc-industry-icon"
              aria-hidden="true"
            >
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
                <span
                  className="aoc-industry-symbol"
                  aria-hidden="true"
                >
                  {industry.icon}
                </span>

                <span>{industry.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* DECORATIVE BOTTOM LINE */}
        <div
          className="aoc-bottom-line aoc-reveal aoc-delay-three"
          aria-hidden="true"
        >
          <span />
          <span className="aoc-bottom-diamond">◆</span>
          <span />
        </div>

      </div>
    </section>
  );
};

export default OurClients;
