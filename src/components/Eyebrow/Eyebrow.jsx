
import React from "react";
import "./Eyebrow.css";

const Eyebrow = ({ children }) => {
  return (
    <div className="eyebrow-creative">
      <span className="eyebrow-dot" aria-hidden="true"></span>

      <span className="eyebrow-text">
        {children}
      </span>

      <span className="eyebrow-shine" aria-hidden="true"></span>
    </div>
  );
};

export default Eyebrow;
