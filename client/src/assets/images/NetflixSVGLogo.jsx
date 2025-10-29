// NetflixSVGLogo.jsx
import React from "react";

const NetflixSVGLogo = ({ width = 90, height = 28, className = "" }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 90 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Netflix logo"
  >
    <defs>
      <linearGradient id="netflixRed" x1="0" y1="0" x2="0" y2="1" gradientTransform="rotate(90)">
        <stop offset="0%" stopColor="#e50914" />
        <stop offset="100%" stopColor="#b81d24" />
      </linearGradient>
    </defs>
    <text
      x="0"
      y="22"
      fontFamily="Arial Black, Arial, sans-serif"
      fontWeight="bold"
      fontSize="28"
      fill="url(#netflixRed)"
      letterSpacing="2"
    >
      NETFLIX
    </text>
  </svg>
);

export default NetflixSVGLogo;
