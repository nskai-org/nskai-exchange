import React from "react";

export const GoldSeal = ({ className }) => {
  return (
    <div className={`relative ${className}`}>
      <svg
        viewBox="0 0 200 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        style={{ filter: "drop-shadow(0 20px 13px rgba(0, 0, 0, 0.1))" }}
      >
        <defs>
          <linearGradient
            id="gold-gradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="20%" stopColor="#D97706" />
            <stop offset="40%" stopColor="#FCD34D" />
            <stop offset="60%" stopColor="#B45309" />
            <stop offset="80%" stopColor="#FDE68A" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
          <radialGradient id="center-shine" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FEF3C7" />
            <stop offset="100%" stopColor="#D97706" />
          </radialGradient>
        </defs>

        {/* Ribbons */}
        <path
          d="M60 160 L40 230 L70 210 L100 230 L80 160"
          fill="url(#gold-gradient)"
          stroke="#B45309"
          strokeWidth="1"
        />
        <path
          d="M140 160 L160 230 L130 210 L100 230 L120 160"
          fill="url(#gold-gradient)"
          stroke="#B45309"
          strokeWidth="1"
        />

        {/* Seal Body (Rosette) */}
        <path
          d="M100 10 
             L112 30 L135 30 L138 52 L160 60 L155 82 L170 100 L155 118 L160 140 L138 148 L135 170 L112 170 
             L100 190 
             L88 170 L65 170 L62 148 L40 140 L45 118 L30 100 L45 82 L40 60 L62 52 L65 30 L88 30 Z"
          fill="url(#gold-gradient)"
          stroke="#B45309"
          strokeWidth="2"
        />

        {/* Inner Circle */}
        <circle
          cx="100"
          cy="100"
          r="55"
          fill="url(#center-shine)"
          stroke="#B45309"
          strokeWidth="2"
        />

        {/* Inner Star Pattern Details - Abstract cuts for shine */}
        <path
          d="M100 45 L100 155 M45 100 L155 100 M60 60 L140 140 M140 60 L60 140"
          stroke="#FDE68A"
          strokeWidth="1"
          opacity="0.6"
        />
      </svg>
    </div>
  );
};
