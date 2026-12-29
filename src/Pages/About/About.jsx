import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FaArrowRight,
  FaBuilding,
  FaLayerGroup,
  FaTools,
  FaShieldAlt,
  FaHeadset,
  FaUsers,
  FaHome,
  FaHospital,
  FaGraduationCap,
  FaLandmark,
  FaCheckCircle,
  FaAward,
  FaCog,
  FaHardHat,
  FaTruck,
  FaArrowUp,
} from "react-icons/fa";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import "./AboutUs.css";

gsap.registerPlugin(ScrollTrigger);

const capabilities = [
  { icon: FaBuilding, title: "Elevator", sub: "Manufacturing" },
  { icon: FaLayerGroup, title: "Project", sub: "Management" },
  { icon: FaTools, title: "Erection &", sub: "Commissioning" },
  { icon: FaShieldAlt, title: "Quality &", sub: "Safety" },
  { icon: FaHeadset, title: "Service", sub: "Support" },
];

const solutions = [
  {
    title: "Passenger Lift",
    image: "/images/elevators/standard-ss-elevator.png",
    icon: FaUsers,
  },
  {
    title: "Home Lift",
    image: "/images/elevators/home-lift.png",
    icon: FaHome,
  },
  {
    title: "Goods Lift",
    image: "/images/elevators/goods-lift.png",
    icon: FaTruck,
  },
  {
    title: "Hospital Bed Lift",
    image: "/images/elevators/hospital-bed-lift.png",
    icon: FaHospital,
  },
];

const reasons = [
  "Vast technical knowledge in elevator manufacturing",
  "Experience in elevator project management",
  "Execution from manufacturing to commissioning",
  "Focus on equipment quality and workmanship",
  "Concern for safety and services towards clients",
];

const industries = [
  {
    title: "Residential",
    sub: "Apartments & Houses",
    image: "/images/projects/skywood-residences.webp",
    icon: FaHome,
  },
  {
    title: "Commercial",
    sub: "Commercial Spaces",
    image: "/images/projects/vertex-business-park.webp",
    icon: FaBuilding,
  },
  {
    title: "Hospitals",
    sub: "Healthcare Buildings",
    image: "/images/projects/city-care-hospital.webp",
    icon: FaHospital,
  },
  {
    title: "Educational",
    sub: "Educational Institutions",
    image: "/images/projects/maple-heights.webp",
    icon: FaGraduationCap,
  },
  {
    title: "Public Sector",
    sub: "Public Sector Undertakings",
    image: "/images/projects/central-avenue-mall.webp",
    icon: FaLandmark,
  },
];

const quality = [
  {
    icon: FaAward,
    title: "Equipment Quality",
    description: "Concern for the quality of elevator equipment.",
  },
  {
    icon: FaShieldAlt,
    title: "Safety",
    description: "Safety remains an important priority.",
  },
  {
    icon: FaCog,
    title: "Workmanship",
    description: "Attention to workmanship and project execution.",
  },
  {
    icon: FaHeadset,
    title: "Client Services",
    description: "A focus on services towards our clients.",
  },
];

const partners = [
  {
    name: "ARKEL",
    image: "/images/partners/arkel.jpg",
  },
  {
    name: "MONTEFERRO",
    image: "/images/partners/monteferro.jpg",
  },
  {
    name: "MONADRIVE",
    image: "/images/partners/monadrive.jpg",
  },
  {
    name: "TORINDRIVE",
    image: "/images/partners/torindrive.jpg",
  },
  {
    name: "MONTANARI GROUP",
    image: "/images/partners/montanari.jpg",
  },
];

/* CLIENT LOGOS */

const clients = [
  {
    name: "Altius Hospitals",
    image: "/assets/images/clients/01_Altius_Hospitals.png",
  },
  {
    name: "Sukino",
    image: "/assets/images/clients/02_Sukino.png",
  },
  {
    name: "Zepto",
    image: "/assets/images/clients/03_Zepto.png",
  },
  {
    name: "Kaveri Super Station",
    image: "/assets/images/clients/04_Kaveri_Super_Station.png",
  },
  {
    name: "Shree Narayana Kids School",
    image: "/assets/images/clients/05_Shree_Narayana_Kids_School.png",
  },
  {
    name: "OYUM",
    image: "/assets/images/clients/06_OYUM.png",
  },
  {
    name: "FAD House",
    image: "/assets/images/clients/07_FAD_House.png",
  },
  {
    name: "BIBA",
    image: "/assets/images/clients/08_BIBA.png",
  },
  {
    name: "Palladium Hotels & Resorts",
    image: "/assets/images/clients/09_Palladium_Hotels_and_Resorts.png",
  },
  {
    name: "365 Spaces",
    image: "/assets/images/clients/10_365_Spaces.png",
  },
  {
    name: "Pooja Appliances",
    image: "/assets/images/clients/11_Pooja_Appliances.png",
  },
  {
    name: "VSM",
    image: "/assets/images/clients/12_VSM.png",
  },
];

const clientRows = [
  clients.slice(0, 6),
  clients.slice(6, 12),
];

/* REUSABLE CLIENT MARQUEE */

const AboutClientMarquee = ({ items, reverse = false }) => (
  <div className="about-client-marquee">
    <div
      className={`about-client-track${
        reverse ? " about-client-track-reverse" : ""
      }`}
    >
      {[0, 1].map((copy) => (
        <div
          className="about-client-marquee-group"
          key={copy}
          aria-hidden={copy === 1 ? "true" : undefined}
        >
          {items.map((client) => (
            <div className="about-client-card" key={client.name}>
              <img
                src={client.image}
                alt={copy === 0 ? client.name : ""}
                title={client.name}
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>
);

const AboutUs = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-hero-content > *", {
        y: 25,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.utils.toArray(".about-reveal").forEach((item) => {
        gsap.from(item, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 88%",
            once: true,
          },
        });
      });

      gsap.utils.toArray(".about-image-frame img").forEach((img) => {
        gsap.from(img, {
          scale: 1.1,
          duration: 1.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: img,
            start: "top 88%",
            once: true,
          },
        });
      });
    }, page);

    return () => ctx.revert();
  }, []);

  return (
    <main className="mnc-about" ref={pageRef}>
      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-image">
          <img src="/images/home/elevator-poster.png" alt="MNC Elevator" />
        </div>

        <div className="about-hero-shade" />

        <div className="about-container about-hero-container">
          <div className="about-hero-content">
            <div className="about-breadcrumb">
              <a href="/">Home</a>
              <span>/</span>
              <span>About Us</span>
            </div>

            <Eyebrow>ABOUT US</Eyebrow>

            <h1>
              ABOUT MNC <span>ELEVATOR</span>
            </h1>

            <p>
              MNC ELEVATOR has enormous experience and vast technical
              knowledge in all aspects of elevator manufacturing and
              project management, ensuring execution from manufacturing
              to project erection and commissioning.
            </p>
          </div>
        </div>
      </section>

      {/* DIRECTOR AND COMPANY INTRODUCTION */}
      <section className="about-intro about-container">
        <div className="about-director-card about-reveal">
          <div className="about-director-photo">
            <img
              src="/images/mnc.png"
              alt="Mr. Chandrashekhara MN"
            />
          </div>

          <div className="about-director-name">
            <strong>MR. CHANDRASHEKHARA MN</strong>
            <span>DIRECTOR</span>
          </div>
        </div>

        <div className="about-director-message about-reveal">
          <Eyebrow>DIRECTOR’S MESSAGE</Eyebrow>

          <div className="about-quote">
            <span className="about-quote-mark">“</span>

            <p>
              We’re doing something different, and we'd like to explain
              how. Our journey in elevators now reaches records in
              number around India, and more people than we expected
              have supported our elevators. We continue to face
              challenges, but we haven’t compromised on quality and
              service. We want MNC ELEVATOR to remain accessible to
              all, regardless of where they live or what they can afford.
            </p>

            <span className="about-quote-end">”</span>
          </div>
        </div>

        <div className="about-company-content about-reveal">
          <Eyebrow>A COMMITMENT TO QUALITY AND SERVICE</Eyebrow>

          <p>
            MNC ELEVATOR has enormous experience and vast technical
            knowledge in all aspects of elevator manufacturing and
            project management. This has ensured execution from
            manufacturing, project erection and commissioning.
          </p>

          <p>
            We have completed numerous installations in residential
            apartments and houses, commercial spaces, hospitals,
            educational institutions and public sector undertakings.
            We are concerned about the safety, quality of equipment,
            workmanship and services towards our clients.
          </p>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="about-capabilities">
        <div className="about-container about-capabilities-layout">
          <div className="about-side-heading">
            <Eyebrow>OUR CORE</Eyebrow>
            <h2>CAPABILITIES</h2>

            <p>
              End to end elevator solutions with a focus on quality,
              safety and reliable execution.
            </p>
          </div>

          <div className="about-capabilities-grid">
            {capabilities.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  className="about-capability-card about-reveal"
                  key={item.title}
                >
                  <Icon />
                  <h3>{item.title}</h3>
                  <h3>{item.sub}</h3>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ELEVATOR SOLUTIONS */}
      <section className="about-solutions about-container">
        <div className="about-side-heading">
          <Eyebrow>OUR ELEVATOR</Eyebrow>
          <h2>SOLUTIONS</h2>

          <p>
            A wide range of elevator solutions for different
            building requirements.
          </p>
        </div>

        <div className="about-solutions-grid">
          {solutions.map((item) => {
            const Icon = item.icon;

            return (
              <a
                className="about-solution-card about-reveal"
                href="/products"
                key={item.title}
              >
                <img src={item.image} alt={item.title} loading="lazy" />

                <div className="about-solution-caption">
                  <Icon />
                  <h3>{item.title}</h3>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* WHY MNC */}
      <section className="about-why">
        <div className="about-container about-why-layout">
          <div className="about-why-heading">
            <Eyebrow>WHY MNC</Eyebrow>
            <h2>ELEVATOR</h2>
          </div>

          <div className="about-reasons-grid">
            {reasons.map((reason) => (
              <div className="about-reason about-reveal" key={reason}>
                <FaCheckCircle />
                <span>{reason}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="about-industries about-container">
        <div className="about-side-heading">
          <Eyebrow>INDUSTRIES</Eyebrow>
          <h2>WE SERVE</h2>

          <p>
            MNC ELEVATOR has completed installations across
            different sectors.
          </p>
        </div>

        <div className="about-industries-grid">
          {industries.map((item) => {
            const Icon = item.icon;

            return (
              <article
                className="about-industry-card about-reveal"
                key={item.title}
              >
                <img src={item.image} alt={item.title} loading="lazy" />

                <div className="about-industry-overlay">
                  <Icon />

                  <div>
                    <h3>{item.title}</h3>
                    <span>{item.sub}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* QUALITY */}
      <section className="about-quality-section">
        <div className="about-container about-quality-layout">
          <div className="about-side-heading">
            <Eyebrow>QUALITY, SAFETY</Eyebrow>
            <h2>SERVICE</h2>

            <p>
              We are very concerned about the safety, quality of
              equipment, workmanship and services towards our clients.
            </p>
          </div>

          <div className="about-quality-grid">
            {quality.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  className="about-quality-card about-reveal"
                  key={item.title}
                >
                  <Icon />

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* GLOBAL PARTNERS */}
      <section className="about-partners">
        <div className="about-container about-partners-layout">
          <div className="about-partners-heading">
            <Eyebrow>GLOBAL</Eyebrow>
            <h2>TECHNOLOGY PARTNERS</h2>
          </div>
        </div>
      </section>

      {/* CLIENT LOGOS MARQUEE */}
      <section className="about-clients">
        <div className="about-container">
          

          <div className="about-client-rows about-reveal">
            <AboutClientMarquee items={clientRows[0]} />

            <AboutClientMarquee
              items={clientRows[1]}
              reverse
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-final-cta">
        <div className="about-final-image">
          <img
            src="/images/home/elevator-poster.png"
            alt=""
            loading="lazy"
          />
        </div>

        <div className="about-final-overlay" />

        <div className="about-container about-final-content">
          <div className="about-final-copy">
            <h2>We’re Available for Everyone</h2>

            <p>
              Get in touch with MNC ELEVATOR for your elevator
              requirements, from planning to commissioning.
            </p>
          </div>

          <a href="/contact" className="about-primary-btn">
            CONTACT US <FaArrowRight />
          </a>
        </div>
      </section>
    </main>
  );
};

export default AboutUs;