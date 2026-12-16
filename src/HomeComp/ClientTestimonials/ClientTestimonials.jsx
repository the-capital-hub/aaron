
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
  MoveRight
} from "lucide-react";

import "./ClientTestimonials.css";
import Eyebrow from "../../components/Eyebrow/Eyebrow";

const reviews = [
  {
    name: "Rajeshwar V. Rao",
    date: "3 days ago",
    rating: 5,
    review:
      "Installed the Aaron Golden Home Elevator in our 4-storey villa with zero civil pit damage to our marble flooring. The whisper-quiet gearless motor and gold embossed finishes exceeded all our expectations."
  },
  {
    name: "Anoop Nair",
    date: "5 months ago",
    rating: 5,
    review:
      "We had an excellent experience with Aaron Lift Company in Ernakulam. The lift quality, prompt installation in 8 days, and after-sales service support have been top-notch from start to finish."
  },
  {
    name: "Vikram Merchant",
    date: "1 week ago",
    rating: 5,
    review:
      "Selected Aaron MRL elevators for our premium residential project in Koramangala. The engineering precision, ride comfort, and smooth gearless operation are outstanding."
  },
  {
    name: "Dr. K. S. Parthasarathy",
    date: "7 months ago",
    rating: 5,
    review:
      "Safety and smooth operation were my top concerns for my elderly parents. The gearless technology provides gentle movement, and the automatic battery rescue gives total peace of mind during power cuts."
  },
  {
    name: "Mathew Thomas",
    date: "2 days ago",
    rating: 5,
    review:
      "The best combination of aesthetics and functionality. The curved panoramic glass elevator transformed our duplex villa into an architectural masterpiece with whisper-quiet movement."
  },
  {
    name: "Sneha Singhania",
    date: "4 months ago",
    rating: 5,
    review:
      "Managing elevators for a 120-unit housing society requires a reliable AMC partner. Aaron’s preventive maintenance and 24/7 rapid emergency response team have kept our fleet running with zero downtime."
  },
  {
    name: "Ananya Deshmukh",
    date: "2 weeks ago",
    rating: 5,
    review:
      "We had limited space in our stairwell, but Aaron’s pitless design fitted into the exact available dimensions without structural changes. The compact footprint with a spacious cabin is perfect for our home."
  },
  {
    name: "Col. H. S. Randhawa (Retd.)",
    date: "9 months ago",
    rating: 5,
    review:
      "Precision engineering and uncompromised safety are evident in every component. The emergency rescue device and sturdy stainless-steel construction give us complete confidence with zero hidden costs."
  },
  {
    name: "Priya Sundaram",
    date: "Yesterday",
    rating: 5,
    review:
      "Aaron’s energy-efficient gearless traction drive operates on standard domestic power with minimal energy draw. The soft LED lighting and standby power-saving modes keep electricity bills virtually unaffected."
  },
  {
    name: "K. V. Subba Rao",
    date: "3 months ago",
    rating: 5,
    review:
      "As a senior citizen, I was looking for a home elevator that would improve mobility. Aaron Elevators provided the perfect wheelchair-friendly solution with smooth door sensors and easy operation."
  },
  {
    name: "Suresh Kumar Patel",
    date: "5 days ago",
    rating: 5,
    review:
      "Our villa required a customized elevator cabin with natural teak wood trims. Aaron’s design team created exact 3D renders before fabrication, and the finished ride is remarkably smooth and silent."
  },
  {
    name: "Kavita Krishnamurthy",
    date: "8 months ago",
    rating: 5,
    review:
      "The glass structural shaft allows natural sunlight to filter through into our hallway. Operation is whisper-silent with zero vibration, making every floor easily accessible for all family members."
  },
  {
    name: "Tarun Agarwal",
    date: "3 weeks ago",
    rating: 5,
    review:
      "Installing an Aaron home lift has been one of our best investments. The intuitive touch controls, full-height light curtains for door safety, and quick response time make it a pleasure to use daily."
  },
  {
    name: "Dr. Radhika Nair",
    date: "2 months ago",
    rating: 5,
    review:
      "The pitless hydraulic system was installed without cutting into our ground floor tiles. My senior family members can now move between floors independently and safely without climbing steep stairs."
  },
  {
    name: "Arvind Swaminathan",
    date: "4 days ago",
    rating: 5,
    review:
      "The engineering precision and material quality of Aaron elevators are top class. The automatic floor leveling aligns flush with every landing, eliminating trip hazards completely."
  },
  {
    name: "Pooja Sharma",
    date: "11 months ago",
    rating: 5,
    review:
      "The modern interior design with brushed rose gold stainless steel and smart digital indicator looks luxurious. The responsive touch screen and ambient floor lights significantly enhance our property value."
  },
  {
    name: "Rohan Mehra",
    date: "1 month ago",
    rating: 5,
    review:
      "Aaron Elevators built a bespoke outdoor glass panoramic capsule for our beachside villa in Alibaug. Weatherproof IP-rated components and salt-resistant stainless steel construction have held up flawlessly."
  },
  {
    name: "Bhavna Kulkarni",
    date: "6 months ago",
    rating: 5,
    review:
      "The compact 2-passenger lift fit perfectly inside the spiral staircase cavity. The installation team was courteous, clean, and completed the commissioning 2 days ahead of schedule."
  }
];

const trustItems = [
  {
    icon: Award,
    title: "ISO 9001:2015",
    description: "Quality Management System Certified"
  },
  {
    icon: ShieldCheck,
    title: "BIS Standards",
    description: "IS 14665 Indian Lift Safety Compliant"
  },
  {
    icon: BadgeCheck,
    title: "European CE Norms",
    description: "EN81 Machine Room Less Safety Standard"
  },
  {
    icon: Wrench,
    title: "Lifelong Warranty",
    description: "Comprehensive Equipment Coverage"
  }
];

const metrics = [
  { value: "6,300+", label: "Elevators Installed" },
  { value: "85+", label: "Indian Cities" },
  { value: "18+", label: "Years of Excellence" }
];

function StarRating({ rating = 5 }) {
  return (
    <div className="aet-stars" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          size={15}
          fill={index < rating ? "currentColor" : "none"}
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

  // Scroll reveal
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(section);
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  // Responsive cards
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

  const maxIndex = Math.max(0, reviews.length - visibleCount);

  useEffect(() => {
    setActiveIndex((current) => Math.min(current, maxIndex));
  }, [maxIndex]);

  // Carousel positioning
  useEffect(() => {
    const track = trackRef.current;
    const card = cardRefs.current[activeIndex];

    if (track && card) {
      track.style.transform = `translateX(-${card.offsetLeft}px)`;
    }
  }, [activeIndex, visibleCount]);

  const goTo = (index) => {
    setActiveIndex(Math.max(0, Math.min(index, maxIndex)));
  };

  return (
    <section
      className={`aet-section ${isVisible ? "aet-visible" : ""}`}
      id="reviews"
      ref={sectionRef}
    >
      <div className="aet-container">

        {/* Heading */}
        <div className="aet-heading aet-reveal aet-delay-1">
            <Eyebrow>
                Client Testimonials

            </Eyebrow>
          

          <h2>
            Trusted by <span>Leading Businesses</span>
            <br className="aet-desktop-break" />
            Across India
          </h2>

          <p>
            Discover what our customers say about their
            experience with Aaron Elevators.
          </p>
        </div>

        {/* Google Rating */}
        <div className="aet-rating-panel aet-reveal aet-delay-2">

          <div className="aet-rating-brand">
            <div className="aet-google-icon">G</div>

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
            <span>Verified Buyer Feedback</span>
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
              aria-label="Previous review"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              disabled={activeIndex >= maxIndex}
              aria-label="Next review"
            >
              <ChevronRight size={20} />
            </button>

          </div>
        </div>

        {/* Carousel */}
        <div className="aet-carousel-viewport aet-reveal aet-delay-4">

          <div className="aet-track" ref={trackRef}>

            {reviews.map((review, index) => (
              <article
                className="aet-review-card"
                key={review.name}
                ref={(element) => {
                  cardRefs.current[index] = element;
                }}
              >

                <div className="aet-card-top">

                  <div className="aet-customer">

                    <div className="aet-avatar">
                      {review.name.charAt(0)}
                    </div>

                    <div className="aet-customer-info">
                      <h4>{review.name}</h4>
                      <span>{review.date}</span>
                    </div>

                  </div>

                  <div className="aet-google-symbol">G</div>

                </div>

                <div className="aet-card-rating">
                  <StarRating rating={review.rating} />

                  <span className="aet-review-source">
                    Google Review
                  </span>
                </div>

                <div className="aet-quote-icon">
                  <Quote size={26} fill="currentColor" />
                </div>

                <p className="aet-review-text">
                  {review.review}
                </p>

                <div className="aet-card-footer">

                  <span>
                    <CheckCircle2 size={14} />
                    Customer Review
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

            {Array.from({ length: maxIndex + 1 }, (_, index) => (
              <button
                type="button"
                key={index}
                className={activeIndex === index ? "active" : ""}
                onClick={() => goTo(index)}
                aria-label={`Go to review group ${index + 1}`}
                aria-current={activeIndex === index ? "true" : undefined}
              />
            ))}

          </div>

          <span>
            {String(activeIndex + 1).padStart(2, "0")}
            {" / "}
            {String(maxIndex + 1).padStart(2, "0")}
          </span>

        </div>

        {/* Trust Heading */}
        <div className="aet-trust-heading aet-reveal aet-delay-2">
          <span>THE AARON ASSURANCE</span>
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

        {/* Metrics */}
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
          <span>Engineering excellence across India</span>
          <MoveRight size={15} />
        </div>

      </div>
    </section>
  );
}
