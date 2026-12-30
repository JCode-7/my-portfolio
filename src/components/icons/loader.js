import React from 'react';

const IconLoader = () => (
  <svg id="loader-logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <title>J.J. logo</title>
    <path
      className="logo-frame"
      d="M32 10H17a7 7 0 0 0-7 7v15 M68 10h15a7 7 0 0 1 7 7v15 M90 68v15a7 7 0 0 1-7 7H68 M32 90H17a7 7 0 0 1-7-7V68"
      fill="none"
      stroke="var(--teal)"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <text
      className="logo-monogram"
      x="50"
      y="59"
      textAnchor="middle"
      fill="var(--ice-blue)"
      fontFamily="'SF Mono', monospace"
      fontSize="27"
      letterSpacing="-3">
      J.J.
    </text>
  </svg>
);

export default IconLoader;
