
import React from "react";
import "./Eyebrow.css";

const Eyebrow = ({ children }) => {
  return (
    <div className="eyebrow-creative">
      <span className="eyebrow-dot"></span>

      <span className="eyebrow-text">
        {children}
      </span>

      <span className="eyebrow-shine"></span>
    </div>
  );
};

export default Eyebrow;
