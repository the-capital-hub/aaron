
import React, { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  FaSearch,
  FaArrowRight,
  FaBox,
  FaTools,
  FaBookOpen,
} from "react-icons/fa";

import "./Search.css";

const searchData = [
  // Products
  { name: "Home Elevators", category: "Products", path: "/products/home-elevators" },
  { name: "Passenger Elevators", category: "Products", path: "/products/passenger-elevators" },
  { name: "Glass Elevators", category: "Products", path: "/products/glass-elevators" },
  { name: "Capsule Elevators", category: "Products", path: "/products/capsule-elevators" },
  { name: "Hospital Elevators", category: "Products", path: "/products/hospital-elevators" },
  { name: "Goods Elevators", category: "Products", path: "/products/goods-elevators" },
  { name: "Car Elevators", category: "Products", path: "/products/car-elevators" },
  { name: "MRL Elevators", category: "Products", path: "/products/mrl-elevators" },

  // Services
  { name: "Elevator Installation", category: "Services", path: "/services/installation" },
  { name: "Elevator Maintenance", category: "Services", path: "/services/maintenance" },
  { name: "Annual Maintenance Contract", category: "Services", path: "/maintenance-amc" },
  { name: "Elevator Modernization", category: "Services", path: "/elevator-modernization" },
  { name: "Elevator Repair", category: "Services", path: "/services/repair" },
  { name: "Technical Support", category: "Services", path: "/services/technical-support" },

  // Resources
  { name: "EMI & Installation", category: "Resources", path: "/emi-installation" },
  { name: "Our Working Process", category: "Resources", path: "/working-process" },
  { name: "Frequently Asked Questions", category: "Resources", path: "/faqs" },

  // Main pages
  { name: "About Us", category: "Pages", path: "/about" },
  { name: "Projects", category: "Pages", path: "/projects" },
  { name: "Contact", category: "Pages", path: "/contact" },
  { name: "Book an Appointment", category: "Pages", path: "/appointment" },
  { name: "Get a Quote", category: "Pages", path: "/get-quote" },
];

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) return [];

    return searchData.filter((item) =>
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery)
    );
  }, [query]);

  const getIcon = (category) => {
    if (category === "Products") return <FaBox />;
    if (category === "Services") return <FaTools />;
    return <FaBookOpen />;
  };

  const handleSearchChange = (event) => {
    const value = event.target.value;

    if (value.trim()) {
      setSearchParams({ q: value });
    } else {
      setSearchParams({});
    }
  };

  return (
    <section className="mnc-search-page">
      <div className="mnc-search-container">

        <div className="mnc-search-heading">
          <span className="mnc-search-eyebrow">
            MNC ELEVATOR
          </span>

          <h1>Search Our Website</h1>

          <p>
            Find elevator products, services and helpful information.
          </p>
        </div>

        <div className="mnc-search-box">
          <FaSearch />

          <input
            type="search"
            placeholder="Search products, services or resources..."
            value={query}
            onChange={handleSearchChange}
            aria-label="Search website"
          />
        </div>

        <div className="mnc-search-results-heading">
          <h2>
            {query.trim()
              ? `Search Results (${results.length})`
              : "Explore Our Website"}
          </h2>

          {query.trim() && (
            <span>
              Results for "{query}"
            </span>
          )}
        </div>

        {!query.trim() ? (
          <div className="mnc-search-empty">
            <FaSearch />
            <h3>What are you looking for?</h3>
            <p>
              Enter a product, service or page name to find relevant information.
            </p>
          </div>
        ) : results.length > 0 ? (
          <div className="mnc-search-grid">
            {results.map((item) => (
              <Link
                to={item.path}
                className="mnc-search-result-card"
                key={item.path}
              >
                <span className="mnc-search-result-icon">
                  {getIcon(item.category)}
                </span>

                <div className="mnc-search-result-content">
                  <span>{item.category}</span>
                  <h3>{item.name}</h3>
                </div>

                <FaArrowRight className="mnc-search-result-arrow" />
              </Link>
            ))}
          </div>
        ) : (
          <div className="mnc-search-empty">
            <FaSearch />
            <h3>No results found</h3>
            <p>
              Try another keyword or check the spelling of your search.
            </p>
          </div>
        )}

        <div className="mnc-search-help">
          <div>
            <h3>Need assistance with your elevator project?</h3>
            <p>Our team can help you with your enquiry.</p>
          </div>

          <Link to="/contact">
            Contact Our Team <FaArrowRight />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Search;
