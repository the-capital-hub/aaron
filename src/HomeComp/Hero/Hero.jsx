
import React, { useEffect, useState } from "react";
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
  "Luxury & Innovation",
  "Elegance & Comfort",
  "Technology & Safety",
  "Style & Performance",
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

      {/* Full cinematic video background */}
      <div className="aaron-hero-media">
        <video
          className="aaron-hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/home/elevator-poster.png"
        >
          <source
            src="/video/video.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      {/* Video blending and navy overlays */}
      <div className="aaron-hero-overlay"></div>
      <div className="aaron-hero-vignette"></div>

      {/* Background details */}
      <div className="aaron-hero-glow"></div>
      <div className="aaron-hero-grid"></div>

      <div className="aaron-hero-inner">

        {/* LEFT CONTENT */}
        <div className="aaron-hero-content">

            <Eyebrow>LUXURY VERTICAL MOBILITY</Eyebrow>

          {/* <div className="aaron-eyebrow">
            <span className="aaron-eyebrow-line"></span>
            <span>LUXURY VERTICAL MOBILITY</span>
          </div> */}

          <h1 className="aaron-hero-heading">
            <span className="heading-line">Elevate Your Lifestyle</span>

            <span className="heading-second-line">
              with{" "}
              <span
                className="heading-changing-word"
                key={wordIndex}
              >
                {rotatingWords[wordIndex]}
              </span>
            </span>
          </h1>

          <p className="aaron-hero-description">
            Experience the perfect combination of advanced technology,
            elegant design and reliable performance with Aaron Elevators.
          </p>

          {/* ACTION BUTTONS */}
          <div className="aaron-hero-actions">

            <a
              href="/products"
              className="aaron-btn-primary"
            >
              Explore Solutions
              <FaArrowRight />
            </a>

            <a
              href="/videos/hero-elevator.mp4"
              target="_blank"
              rel="noreferrer"
              className="aaron-btn-outline"
            >
              <span className="aaron-play-icon">
                <FaPlay />
              </span>
              Watch Our Video
            </a>

          </div>

          {/* FEATURE HIGHLIGHTS */}
          <div className="aaron-hero-features">

            <div className="aaron-feature">
              <FaGem className="aaron-feature-icon" />
              <span>
                Luxury
                <br />
                Engineering
              </span>
            </div>

            <div className="aaron-feature">
              <FaMicrochip className="aaron-feature-icon" />
              <span>
                Advanced
                <br />
                Technology
              </span>
            </div>

            <div className="aaron-feature">
              <FaShieldAlt className="aaron-feature-icon" />
              <span>
                Reliable
                <br />
                Performance
              </span>
            </div>

          </div>
        </div>

      </div>

      {/* GOLD WAVE DECORATION */}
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

      {/* SCROLL INDICATOR */}
      <div className="aaron-scroll-indicator">
        <span className="aaron-scroll-mouse">
          <span></span>
        </span>
        <span className="aaron-scroll-text">SCROLL TO EXPLORE</span>
        <span className="aaron-scroll-arrows">⌄</span>
      </div>

    </section>
  );
};

export default Hero;
