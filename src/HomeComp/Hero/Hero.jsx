
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  FaArrowRight,
  FaPlay,
  FaGem,
  FaMicrochip,
  FaShieldAlt,
} from "react-icons/fa";

import "./Hero.css";
import Eyebrow from "../../components/Eyebrow/Eyebrow";

const rotatingWords = [
  "Precision & Performance",
  "Innovation & Comfort",
  "Technology & Safety",
  "Design & Reliability",
];

const Hero = () => {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((current) => (current + 1) % rotatingWords.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="aaron-hero">

      {/* Background Video */}

      <div className="aaron-hero-media">
        <video
          className="aaron-hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/home/elevator-poster.png"
          aria-hidden="true"
        >
          <source src="/video/video.mp4" type="video/mp4" />
        </video>

        <div className="aaron-video-fallback" />
      </div>

      {/* Background Overlays */}

      <div className="aaron-hero-overlay" />
      <div className="aaron-hero-vignette" />
      <div className="aaron-hero-glow" />
      <div className="aaron-hero-grid" />

      {/* Main Content */}

      <div className="aaron-hero-inner">
        <div className="aaron-hero-content">

          <Eyebrow>ENGINEERED TO ELEVATE</Eyebrow>
          <h1 style={{color:"white"}}>Elevate Your Lifestyle</h1>

          <h1 className="aaron-hero-heading">
            <h2></h2>
            <span className="heading-line">
              
            </span>

            <span className="heading-second-line">
              with{" "}
              <span
                className="heading-changing-word"
                key={wordIndex}
                aria-live="polite"
                aria-atomic="true"
              >
                {rotatingWords[wordIndex]}
              </span>
            </span>
          </h1>

          <p className="aaron-hero-description">
            Discover thoughtfully designed elevator solutions
            that bring together modern engineering, refined design
            and dependable performance with MNC ELEVATOR.
          </p>

          {/* Action Buttons */}

          <div className="aaron-hero-actions">

            <Link
              to="/products"
              className="aaron-btn-primary"
            >
              Explore Solutions
              <FaArrowRight aria-hidden="true" />
            </Link>

            <a
              href="/videos/hero-elevator.mp4"
              target="_blank"
              rel="noopener noreferrer"
              className="aaron-btn-outline"
              aria-label="Watch the MNC ELEVATOR introduction video"
            >
              <span className="aaron-play-icon">
                <FaPlay aria-hidden="true" />
              </span>

              Watch Our Video
            </a>

          </div>

          {/* Feature Highlights */}

          <div className="aaron-hero-features">

            <div className="aaron-feature">
              <FaGem
                className="aaron-feature-icon"
                aria-hidden="true"
              />

              <span>
                Refined
                <br />
                Design
              </span>
            </div>

            <div className="aaron-feature">
              <FaMicrochip
                className="aaron-feature-icon"
                aria-hidden="true"
              />

              <span>
                Modern
                <br />
                Technology
              </span>
            </div>

            <div className="aaron-feature">
              <FaShieldAlt
                className="aaron-feature-icon"
                aria-hidden="true"
              />

              <span>
                Safety
                <br />
                Focused
              </span>
            </div>

          </div>

        </div>
      </div>

      {/* Orange Wave Decoration */}

      <div className="aaron-hero-wave" aria-hidden="true">
        <svg
          viewBox="0 0 1440 180"
          preserveAspectRatio="none"
        >
          <path
            d="M0 25 C180 135 300 115 450 120 S730 165 900 130 S1190 90 1440 35"
            className="wave-line wave-line-one"
          />

          <path
            d="M0 45 C180 155 300 135 450 140 S730 185 900 150 S1190 110 1440 55"
            className="wave-line wave-line-two"
          />

          <path
            d="M0 65 C180 175 300 155 450 160 S730 205 900 170 S1190 130 1440 75"
            className="wave-line wave-line-three"
          />

          <path
            d="M0 85 C180 195 300 175 450 180 S730 225 900 190 S1190 150 1440 95"
            className="wave-line wave-line-four"
          />
        </svg>
      </div>

      {/* Scroll Indicator */}

      <div className="aaron-scroll-indicator">
        <span className="aaron-scroll-mouse">
          <span />
        </span>

        <span className="aaron-scroll-text">
          SCROLL TO EXPLORE
        </span>

        <span className="aaron-scroll-arrows" aria-hidden="true">
          ⌄
        </span>
      </div>

    </section>
  );
};

export default Hero;
