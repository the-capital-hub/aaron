
import { useEffect, useRef, useState } from "react";

import {
  Star,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Award,
  ShieldCheck,
  BadgeCheck,
  Wrench,
  Quote,
  MapPin,
  MoveRight,
} from "lucide-react";

import "./ClientTestimonials.css";
import Eyebrow from "../../components/Eyebrow/Eyebrow";

const reviews = [
  {
    name: "Rajeshwar V. Rao",
    date: "3 days ago",
    rating: 5,
    review:
      "Installed the home elevator in our 4-storey villa. The smooth operation, thoughtful design and overall finish exceeded our expectations.",
  },
  {
    name: "Anoop Nair",
    date: "5 months ago",
    rating: 5,
    review:
      "We had an excellent experience with the elevator installation. The lift quality, installation process and after-sales support were impressive.",
  },
  {
    name: "Vikram Merchant",
    date: "1 week ago",
    rating: 5,
    review:
      "Selected an MRL elevator for our residential project. The engineering precision, ride comfort and smooth operation are outstanding.",
  },
  {
    name: "Dr. K. S. Parthasarathy",
    date: "7 months ago",
    rating: 5,
    review:
      "Safety and smooth operation were my top concerns for my elderly parents. The elevator provides comfortable movement and peace of mind.",
  },
  {
    name: "Mathew Thomas",
    date: "2 days ago",
    rating: 5,
    review:
      "The combination of aesthetics and functionality is excellent. The glass elevator transformed our home and adds a beautiful architectural touch.",
  },
  {
    name: "Sneha Singhania",
    date: "4 months ago",
    rating: 5,
    review:
      "We needed dependable elevator maintenance for our residential community. The maintenance support and service experience have been excellent.",
  },
  {
    name: "Ananya Deshmukh",
    date: "2 weeks ago",
    rating: 5,
    review:
      "We had limited space in our stairwell, but the elevator design fitted our available space perfectly. The cabin is comfortable and practical.",
  },
  {
    name: "Col. H. S. Randhawa (Retd.)",
    date: "9 months ago",
    rating: 5,
    review:
      "The engineering quality and attention to safety are impressive. The elevator components and overall construction give us confidence.",
  },
  {
    name: "Priya Sundaram",
    date: "Yesterday",
    rating: 5,
    review:
      "The elevator operates smoothly and efficiently. Its thoughtful design and comfortable operation make everyday movement easier.",
  },
  {
    name: "K. V. Subba Rao",
    date: "3 months ago",
    rating: 5,
    review:
      "As a senior citizen, I wanted a home elevator that would improve mobility. The solution has made moving between floors much easier.",
  },
  {
    name: "Suresh Kumar Patel",
    date: "5 days ago",
    rating: 5,
    review:
      "We wanted a customized elevator cabin for our villa. The design process and finished installation met our expectations.",
  },
  {
    name: "Kavita Krishnamurthy",
    date: "8 months ago",
    rating: 5,
    review:
      "The glass elevator shaft adds a beautiful touch to our home. The smooth operation makes moving between floors comfortable.",
  },
  {
    name: "Tarun Agarwal",
    date: "3 weeks ago",
    rating: 5,
    review:
      "The elevator has been a great addition to our home. Its controls are intuitive and the everyday experience is comfortable.",
  },
  {
    name: "Dr. Radhika Nair",
    date: "2 months ago",
    rating: 5,
    review:
      "The elevator has improved accessibility for our senior family members. They can now move between floors more comfortably.",
  },
  {
    name: "Arvind Swaminathan",
    date: "4 days ago",
    rating: 5,
    review:
      "The engineering precision and material quality are impressive. The elevator provides smooth and comfortable floor-to-floor movement.",
  },
  {
    name: "Pooja Sharma",
    date: "11 months ago",
    rating: 5,
    review:
      "The modern cabin interior and elegant finish look beautiful. The controls and lighting enhance the overall experience.",
  },
  {
    name: "Rohan Mehra",
    date: "1 month ago",
    rating: 5,
    review:
      "We selected a customized glass panoramic elevator for our villa. The design and overall installation quality have been impressive.",
  },
  {
    name: "Bhavna Kulkarni",
    date: "6 months ago",
    rating: 5,
    review:
      "The compact elevator design fitted perfectly into our available space. The installation team was courteous and professional.",
  },
];

const trustItems = [
  {
    icon: Award,
    title: "Quality Focus",
    description: "Commitment to quality and workmanship",
  },
  {
    icon: ShieldCheck,
    title: "Safety First",
    description: "Safety focused elevator solutions",
  },
  {
    icon: BadgeCheck,
    title: "Modern Engineering",
    description: "Thoughtful design and engineering",
  },
  {
    icon: Wrench,
    title: "Service Support",
    description: "Maintenance and technical assistance",
  },
];

const metrics = [
  { value: "6,300+", label: "Elevators Installed" },
  { value: "85+", label: "Indian Cities" },
  { value: "18+", label: "Years of Experience" },
];

function StarRating({ rating = 5, size = 15 }) {
  return (
    <div
      className="aet-stars"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          size={size}
          fill={index < rating ? "currentColor" : "none"}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export default function ClientTestimonials() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);

  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  // Scroll reveal with fallback
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      reducedMotion ||
      !("IntersectionObserver" in window)
    ) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(section);
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  // Responsive carousel card count
  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth <= 600) {
        setVisibleCount(1);
      } else if (window.innerWidth <= 950) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };

    updateVisibleCount();

    window.addEventListener("resize", updateVisibleCount);

    return () => {
      window.removeEventListener("resize", updateVisibleCount);
    };
  }, []);

  const maxIndex = Math.max(
    0,
    reviews.length - visibleCount
  );

  // Keep active index within available range
  useEffect(() => {
    setActiveIndex((current) =>
      Math.min(current, maxIndex)
    );
  }, [maxIndex]);

  // Update carousel position
  useEffect(() => {
    const track = trackRef.current;
    const activeCard = cardRefs.current[activeIndex];

    if (track && activeCard) {
      track.style.transform = `translate3d(-${activeCard.offsetLeft}px, 0, 0)`;
    }
  }, [activeIndex, visibleCount]);

  const goTo = (index) => {
    setActiveIndex(
      Math.max(0, Math.min(index, maxIndex))
    );
  };

  return (
    <section
      className={`aet-section ${isVisible ? "aet-visible" : ""}`}
      id="reviews"
      ref={sectionRef}
      aria-labelledby="aet-main-title"
    >
      <div className="aet-container">

        {/* Main Heading */}
        <div className="aet-heading aet-reveal aet-delay-1">
          <Eyebrow>CUSTOMER EXPERIENCES</Eyebrow>

          <h2 id="aet-main-title">
            Trusted by <span>Our Customers</span>
            <br className="aet-desktop-break" />
            Across India
          </h2>

          <p>
            Discover customer experiences and learn how
            MNC ELEVATOR helps make everyday movement
            more comfortable.
          </p>
        </div>

        {/* Rating Panel */}
        <div
          className="aet-rating-panel aet-reveal aet-delay-2"
          aria-label="Customer rating summary"
        >
          <div className="aet-rating-brand">
            <div className="aet-google-icon" aria-hidden="true">
              G
            </div>

            <div>
              <div className="aet-rating-number">
                <strong>4.9</strong>
                <span>/ 5.0</span>
              </div>

              <StarRating />

              <small>Google Customer Rating</small>
            </div>
          </div>

          <div className="aet-rating-divider" />

          <div className="aet-rating-reviews">
            <strong>4,351+</strong>
            <span>Client Reviews</span>
          </div>

          <div className="aet-rating-verified">
            <CheckCircle2 size={19} />
            <span>Customer Feedback</span>
          </div>
        </div>

        {/* Review Heading */}
        <div className="aet-review-heading aet-reveal aet-delay-3">
          <div>
            <span className="aet-mini-label">
              CUSTOMER STORIES
            </span>

            <h3>Experiences That Speak For Us</h3>
          </div>

          <div className="aet-controls">
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous reviews"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              disabled={activeIndex >= maxIndex}
              aria-label="Next reviews"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Reviews Carousel */}
        <div
          className="aet-carousel-viewport aet-reveal aet-delay-4"
          role="region"
          aria-label="Customer testimonials"
          aria-roledescription="carousel"
        >
          <div
            className="aet-track"
            ref={trackRef}
            aria-live="polite"
          >
            {reviews.map((review, index) => (
              <article
                className="aet-review-card"
                key={`${review.name}-${index}`}
                ref={(element) => {
                  cardRefs.current[index] = element;
                }}
                aria-label={`Review ${index + 1} of ${reviews.length}`}
              >
                <div className="aet-card-top">
                  <div className="aet-customer">
                    <div
                      className="aet-avatar"
                      aria-hidden="true"
                    >
                      {review.name.charAt(0)}
                    </div>

                    <div className="aet-customer-info">
                      <h4>{review.name}</h4>
                      <span>{review.date}</span>
                    </div>
                  </div>

                  <div
                    className="aet-google-symbol"
                    aria-hidden="true"
                  >
                    G
                  </div>
                </div>

                <div className="aet-card-rating">
                  <StarRating rating={review.rating} />

                  <span className="aet-review-source">
                    Customer Feedback
                  </span>
                </div>

                <div className="aet-quote-icon" aria-hidden="true">
                  <Quote size={26} fill="currentColor" />
                </div>

                <p className="aet-review-text">
                  {review.review}
                </p>

                <div className="aet-card-footer">
                  <span>
                    <CheckCircle2 size={14} />
                    Customer Experience
                  </span>

                  <span className="aet-review-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Pagination */}
        <div className="aet-pagination aet-reveal aet-delay-5">
          <div className="aet-pagination-dots">
            {Array.from(
              { length: maxIndex + 1 },
              (_, index) => (
                <button
                  type="button"
                  key={index}
                  className={
                    activeIndex === index ? "active" : ""
                  }
                  onClick={() => goTo(index)}
                  aria-label={`Go to review group ${index + 1}`}
                  aria-current={
                    activeIndex === index ? "true" : undefined
                  }
                />
              )
            )}
          </div>

          <span aria-live="polite">
            {String(activeIndex + 1).padStart(2, "0")}
            {" / "}
            {String(maxIndex + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Trust Heading */}
        <div className="aet-trust-heading aet-reveal aet-delay-2">
          <span>THE MNC ELEVATOR ASSURANCE</span>
          <div />
        </div>

        {/* Trust Cards */}
        <div className="aet-trust-grid aet-reveal aet-delay-3">
          {trustItems.map((item) => {
            const Icon = item.icon;

            return (
              <div className="aet-trust-item" key={item.title}>
                <div className="aet-trust-icon">
                  <Icon size={24} strokeWidth={1.6} />
                </div>

                <div>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Company Metrics */}
        <div className="aet-metrics aet-reveal aet-delay-4">
          {metrics.map((metric) => (
            <div className="aet-metric" key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="aet-bottom-note aet-reveal aet-delay-5">
          <MapPin size={15} />
          <span>Elevator solutions across India</span>
          <MoveRight size={15} />
        </div>

      </div>
    </section>
  );
}
