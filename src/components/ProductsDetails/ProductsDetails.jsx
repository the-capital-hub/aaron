
import React, { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FaHome,
  FaShieldAlt,
  FaExpandAlt,
  FaPalette,
  FaCog,
  FaGem,
  FaLayerGroup,
  FaArrowRight,
  FaPhoneAlt,
  FaCheck,
  FaPlus,
  FaMinus,
  FaHeadset,
  FaClipboardList,
  FaTools,
  FaDownload
} from "react-icons/fa";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Eyebrow from "../../components/Eyebrow/Eyebrow";
import { productsData } from "../../data/productsData";
import "./ProductsDetails.css";

gsap.registerPlugin(ScrollTrigger);

const iconMap = {
  home: FaHome,
  shield: FaShieldAlt,
  expand: FaExpandAlt,
  palette: FaPalette,
  settings: FaCog,
  gem: FaGem,
  layers: FaLayerGroup
};

const processIcons = [
  FaHeadset,
  FaClipboardList,
  FaTools,
  FaHeadset
];

const ProductsDetails = () => {
  const { slug } = useParams();
  const rootRef = useRef(null);
  const [activeFaq, setActiveFaq] = useState(0);

  const product = productsData.find((item) => item.slug === slug);

  useEffect(() => {
    if (!product || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const revealElements = gsap.utils.toArray(".mnc-product-reveal");

      revealElements.forEach((element) => {
        gsap.fromTo(
          element,
          {
            y: 35,
            opacity: 0
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true
            }
          }
        );
      });

      gsap.fromTo(
        ".mnc-product-hero-content",
        {
          x: -45,
          opacity: 0
        },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out"
        }
      );

      gsap.fromTo(
        ".mnc-product-hero-image",
        {
          scale: 1.08,
          opacity: 0.5
        },
        {
          scale: 1,
          opacity: 1,
          duration: 1.3,
          ease: "power2.out"
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, [product]);

  if (!product) {
    return (
      <div className="mnc-product-not-found">
        <h1>Product Not Found</h1>
        <p>The product you are looking for is not available.</p>
        <Link to="/products" className="mnc-product-btn">
          Explore Products <FaArrowRight />
        </Link>
      </div>
    );
  }

  const relatedProducts = product.relatedProducts
    .map((relatedSlug) =>
      productsData.find((item) => item.slug === relatedSlug)
    )
    .filter(Boolean);

  const handleFaq = (index) => {
    setActiveFaq(activeFaq === index ? -1 : index);
  };

  return (
    <main className="mnc-product-detail" ref={rootRef}>

      {/* HERO SECTION */}
      <section className="mnc-product-hero">
        <div
          className="mnc-product-hero-image"
          style={{ backgroundImage: `url("${product.heroImage}")` }}
        />

        <div className="mnc-product-hero-overlay" />

        <div className="mnc-product-container mnc-product-hero-inner">
          <div className="mnc-product-hero-content">
            <div className="mnc-product-breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <Link to="/products">Products</Link>
              <span>/</span>
              <span>{product.name}</span>
            </div>

            <div className="mnc-product-hero-eyebrow">
              <Eyebrow>{product.category}</Eyebrow>
            </div>

            <h1>{product.name}</h1>

            <h2>{product.subtitle}</h2>

            <p>{product.description}</p>

            <div className="mnc-product-hero-actions">
              <a href="#product-contact" className="mnc-product-btn">
                Enquire Now <FaArrowRight />
              </a>

              <a href="#product-overview" className="mnc-product-outline-btn">
                Discover More <FaArrowRight />
              </a>
            </div>

            <div className="mnc-product-hero-highlights">
              {product.heroHighlights.map((item, index) => {
                const HighlightIcon = [
                  FaHome,
                  FaShieldAlt,
                  FaGem
                ][index % 3];

                return (
                  <div className="mnc-product-highlight" key={item}>
                    <HighlightIcon />
                    <span>{item}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW SECTION */}
      <section
        className="mnc-product-overview mnc-product-section"
        id="product-overview"
      >
        <div className="mnc-product-container mnc-product-overview-grid">

          <div className="mnc-product-overview-image mnc-product-reveal">
            <img src={product.overviewImage} alt={product.name} />
            <div className="mnc-product-image-caption">
              <span className="mnc-product-play">
                <FaArrowRight />
              </span>
              <span>{product.name}</span>
            </div>
          </div>

          <div className="mnc-product-overview-content mnc-product-reveal">
            <Eyebrow>{product.overviewLabel}</Eyebrow>

            <h2>{product.overviewTitle}</h2>

            <p>{product.overviewDescription}</p>

            <div className="mnc-product-overview-points">
              {product.overviewPoints.map((point) => (
                <div className="mnc-product-check" key={point}>
                  <FaCheck />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <a href="#product-contact" className="mnc-product-btn">
              Discuss Your Project <FaArrowRight />
            </a>
          </div>

        </div>
      </section>

      {/* FEATURES SECTION */}
      {product.features.length > 0 && (
        <section className="mnc-product-features mnc-product-section">
          <div className="mnc-product-container">

            <div className="mnc-product-section-heading mnc-product-reveal">
              <Eyebrow>KEY FEATURES</Eyebrow>
              <h2>{product.featuresTitle}</h2>
              <p>{product.featuresSubtitle}</p>
            </div>

            <div className="mnc-product-feature-grid">
              {product.features.map((feature, index) => {
                const FeatureIcon = iconMap[feature.icon] || FaCog;

                return (
                  <article
                    className="mnc-product-feature-card mnc-product-reveal"
                    key={feature.title}
                  >
                    <div className="mnc-product-feature-icon">
                      <FeatureIcon />
                    </div>

                    <span className="mnc-product-card-number">
                      0{index + 1}
                    </span>

                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </article>
                );
              })}
            </div>

          </div>
        </section>
      )}

      {/* APPLICATIONS SECTION */}
      {product.applications.length > 0 && (
        <section className="mnc-product-applications mnc-product-section">
          <div className="mnc-product-container mnc-product-split-heading">

            <div className="mnc-product-side-heading mnc-product-reveal">
              <Eyebrow>APPLICATIONS</Eyebrow>
              <h2>Where {product.name} Work Best.</h2>
              <p>
                Explore suitable applications based on your building
                and project requirements.
              </p>
            </div>

            <div className="mnc-product-application-grid">
              {product.applications.map((item, index) => {
                const ApplicationIcon = iconMap[item.icon] || FaHome;

                return (
                  <article
                    className="mnc-product-application-card mnc-product-reveal"
                    key={item.title}
                  >
                    <img src={item.image} alt={item.title} />

                    <div className="mnc-product-application-caption">
                      <ApplicationIcon />
                      <h3>{item.title}</h3>
                    </div>

                    <div className="mnc-product-application-description">
                      <p>{item.description}</p>
                    </div>
                  </article>
                );
              })}
            </div>

          </div>
        </section>
      )}

      {/* DESIGN OPTIONS SECTION */}
      {product.designOptions.length > 0 && (
        <section className="mnc-product-design mnc-product-section">
          <div className="mnc-product-container mnc-product-split-heading">

            <div className="mnc-product-side-heading mnc-product-reveal">
              <Eyebrow>DESIGN POSSIBILITIES</Eyebrow>
              <h2>A Look That Complements Your Home.</h2>
              <p>
                Explore interior finish and design possibilities
                for your elevator project.
              </p>
            </div>

            <div className="mnc-product-design-grid">
              {product.designOptions.map((item) => (
                <article
                  className="mnc-product-design-card mnc-product-reveal"
                  key={item.title}
                >
                  <img src={item.image} alt={item.title} />
                  <h3>{item.title}</h3>
                </article>
              ))}
            </div>

          </div>
        </section>
      )}

      {/* PROCESS SECTION */}
      {product.process.length > 0 && (
        <section className="mnc-product-process mnc-product-section">
          <div className="mnc-product-container">

            <div className="mnc-product-section-heading mnc-product-reveal">
              <Eyebrow>OUR PROCESS</Eyebrow>
              <h2>From Discussion to Your Project.</h2>
            </div>

            <div className="mnc-product-process-grid">
              {product.process.map((item, index) => {
                const ProcessIcon = processIcons[index % processIcons.length];

                return (
                  <div
                    className="mnc-product-process-item mnc-product-reveal"
                    key={item.number}
                  >
                    <div className="mnc-product-process-icon">
                      <ProcessIcon />
                    </div>

                    <div>
                      <span>STEP {item.number}</span>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>

                    {index !== product.process.length - 1 && (
                      <FaArrowRight className="mnc-product-process-arrow" />
                    )}
                  </div>
                );
              })}
            </div>

          </div>
        </section>
      )}

      {/* FAQ SECTION */}
      {product.faqs.length > 0 && (
        <section className="mnc-product-faq mnc-product-section">
          <div className="mnc-product-container mnc-product-faq-grid">

            <div className="mnc-product-faq-intro mnc-product-reveal">
              <Eyebrow>COMMON QUESTIONS</Eyebrow>
              <h2>Frequently Asked Questions.</h2>
              <p>
                Find answers to common questions about {product.name.toLowerCase()}.
              </p>

              <a href="#product-contact" className="mnc-product-outline-light">
                Ask Our Team <FaArrowRight />
              </a>
            </div>

            <div className="mnc-product-faq-list mnc-product-reveal">
              {product.faqs.map((faq, index) => (
                <div
                  className={`mnc-product-faq-item ${
                    activeFaq === index ? "active" : ""
                  }`}
                  key={faq.question}
                >
                  <button
                    type="button"
                    onClick={() => handleFaq(index)}
                    aria-expanded={activeFaq === index}
                  >
                    <span>{faq.question}</span>
                    {activeFaq === index ? <FaMinus /> : <FaPlus />}
                  </button>

                  {activeFaq === index && (
                    <div className="mnc-product-faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mnc-product-faq-cta mnc-product-reveal">
              <Eyebrow>PLAN TODAY</Eyebrow>
              <h3>Plan Your {product.name} with MNC ELEVATOR.</h3>
              <p>
                Talk to our team to discuss your requirements and
                explore a suitable solution.
              </p>

              <a href="#product-contact" className="mnc-product-btn">
                <FaPhoneAlt /> Get in Touch Today <FaArrowRight />
              </a>
            </div>

          </div>
        </section>
      )}

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <section className="mnc-product-related mnc-product-section">
          <div className="mnc-product-container">
            <div className="mnc-product-section-heading mnc-product-reveal">
              <Eyebrow>EXPLORE MORE</Eyebrow>
              <h2>Other Elevator Solutions.</h2>
            </div>

            <div className="mnc-product-related-grid">
              {relatedProducts.map((item) => (
                <Link
                  to={`/products/${item.slug}`}
                  className="mnc-product-related-card"
                  key={item.id}
                >
                  <img src={item.heroImage} alt={item.name} />
                  <h3>{item.name}</h3>
                  <FaArrowRight />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CONTACT CTA */}
      <section className="mnc-product-contact" id="product-contact">
        <div className="mnc-product-contact-overlay" />

        <div className="mnc-product-container mnc-product-contact-inner">
          <div className="mnc-product-reveal">
            <Eyebrow>LET'S PLAN YOUR PROJECT</Eyebrow>
            <h2>
              Your Project. Your Comfort. <span>Your Elevator.</span>
            </h2>
            <p>
              Connect with MNC ELEVATOR to discuss your {product.name.toLowerCase()}
              requirements and explore suitable solutions.
            </p>
          </div>

          <a href="/contact" className="mnc-product-btn">
            Get in Touch <FaArrowRight />
          </a>
        </div>
      </section>

    </main>
  );
};

export default ProductsDetails;
