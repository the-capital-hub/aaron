
import React, { useEffect, useRef, useState } from "react";
import "./ElevatorShowcase.css";
import Eyebrow from "../../components/Eyebrow/Eyebrow";

const VIDEO_URL = "/videos/mnc-elevator-showcase.mp4";
const POSTER_URL = "/images/elevator-video-poster.webp";

const ElevatorShowcase = () => {
  const sectionRef = useRef(null);
  const modalVideoRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(section);
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!videoOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setVideoOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [videoOpen]);

  useEffect(() => {
    if (videoOpen && modalVideoRef.current) {
      modalVideoRef.current.play().catch(() => {});
    }
  }, [videoOpen]);

  const openVideo = () => setVideoOpen(true);
  const closeVideo = () => setVideoOpen(false);

  return (
    <>
      <section
        ref={sectionRef}
        className={`elevator-showcase ${visible ? "showcase-visible" : ""}`}
      >
        <div className="showcase-background-glow"></div>

        <div className="showcase-container">

          {/* LEFT CONTENT */}
          <div className="showcase-content">
            <Eyebrow>OUR STORY IN MOTION</Eyebrow>

            

            <div className="showcase-heading-wrap">
              <h2>
                <span className="heading-line">
                  Experience the
                </span>
                <span className="heading-line">
                  Future of
                </span>
                <span className="heading-line heading-highlight">
                  Vertical Mobility.
                </span>
              </h2>
            </div>

            <p className="showcase-description">
              Discover a new perspective on vertical mobility.
              MNC ELEVATOR brings together thoughtful design,
              modern engineering and refined craftsmanship
              to elevate everyday experiences.
            </p>

            <div className="showcase-actions">
              <button
                type="button"
                className="showcase-button"
                onClick={openVideo}
              >
                <span className="button-play">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 5.5v13l10-6.5z" fill="currentColor" />
                  </svg>
                </span>
                Watch Full Film
                <span className="button-arrow">↗</span>
              </button>
            </div>

            <div className="showcase-bottom-note">
              <span className="note-line"></span>
              <span>ENGINEERED TO ELEVATE</span>
            </div>

          </div>

          {/* RIGHT VIDEO */}
          <div className="showcase-visual">

            <div className="showcase-video-decoration">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div className="showcase-video-frame">

              <video
                className="showcase-video"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster={POSTER_URL}
                aria-label="MNC ELEVATOR cinematic showcase"
              >
                <source src={VIDEO_URL} type="video/mp4" />
                Your browser does not support HTML video.
              </video>

              <div className="showcase-video-overlay"></div>

              <div className="showcase-video-top">
                <span className="video-brand-mark">
                  <span></span>
                  MNC ELEVATOR
                </span>
                <span className="video-quality">CINEMATIC FILM</span>
              </div>

              <button
                type="button"
                className="video-center-play"
                onClick={openVideo}
                aria-label="Play full MNC ELEVATOR film"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8 5.5v13l10-6.5z" fill="currentColor" />
                </svg>
              </button>

              <div className="showcase-video-bottom">
                <span>PRECISION</span>
                <span className="video-bottom-divider"></span>
                <span>PERFORMANCE</span>
                <span className="video-bottom-divider"></span>
                <span>INNOVATION</span>
              </div>

            </div>

            <div className="showcase-corner-accent"></div>

            <div className="showcase-visual-caption">
              <span>01 / 01</span>
              <span>THE MNC EXPERIENCE</span>
            </div>

          </div>

        </div>
      </section>

      {/* FULL VIDEO MODAL */}
      {videoOpen && (
        <div
          className="showcase-modal"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeVideo();
          }}
        >
          <div className="showcase-modal-content">
            <button
              type="button"
              className="showcase-modal-close"
              onClick={closeVideo}
              aria-label="Close video"
            >
              ×
            </button>

            <video
              ref={modalVideoRef}
              className="showcase-modal-video"
              controls
              autoPlay
              playsInline
              poster={POSTER_URL}
            >
              <source src={VIDEO_URL} type="video/mp4" />
              Your browser does not support HTML video.
            </video>

            
          </div>
        </div>
      )}
    </>
  );
};

export default ElevatorShowcase;
