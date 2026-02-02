import React from "react";

export const RedGlobe = ({ className }) => {
  return (
    <div className={`opacity-80 mix-blend-multiply ${className}`}>
      <svg
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Main Sphere Outline */}
        <circle cx="280" cy="280" r="200" stroke="#EF4444" strokeWidth="3" />

        {/* Latitudes */}
        <ellipse
          cx="280"
          cy="280"
          rx="200"
          ry="80"
          transform="rotate(-45 280 280)"
          stroke="#EF4444"
          strokeWidth="3"
        />
        <ellipse
          cx="280"
          cy="280"
          rx="200"
          ry="140"
          transform="rotate(-45 280 280)"
          stroke="#EF4444"
          strokeWidth="3"
        />

        {/* Longitudes */}
        <ellipse
          cx="280"
          cy="280"
          rx="80"
          ry="200"
          transform="rotate(-45 280 280)"
          stroke="#EF4444"
          strokeWidth="3"
        />
        <ellipse
          cx="280"
          cy="280"
          rx="140"
          ry="200"
          transform="rotate(-45 280 280)"
          stroke="#EF4444"
          strokeWidth="3"
        />

        {/* Extra intersecting arcs for complexity */}
        <path
          d="M80 280 C80 180 180 80 280 80"
          stroke="#EF4444"
          strokeWidth="3"
          fill="none"
        />
      </svg>
    </div>
  );
};
