import React from "react";

const Card = ({ children, className = "", hover = true }) => (
  <div
    className={`bg-white rounded-xl shadow-lg overflow-hidden ${
      hover ? "hover:shadow-2xl transition-shadow duration-300" : ""
    } ${className}`}
  >
    {children}
  </div>
);

export default Card;
