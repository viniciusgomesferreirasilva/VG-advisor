import React from "react";

interface VGLogoProps {
  size?: number;
  className?: string;
}

export const VGLogo: React.FC<VGLogoProps> = ({ size = 24, className = "" }) => {
  return (
    <div
      className={`relative flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-300 group-hover:scale-105"
      >
        {/* Outer geometric shield/prism */}
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="7"
          fill="#111111"
          stroke="rgba(255, 255, 255, 0.12)"
          strokeWidth="1.2"
        />

        {/* Diagonal architectural facet */}
        <path
          d="M6 16L16 6L26 16L16 26L6 16Z"
          stroke="rgba(255, 255, 255, 0.16)"
          strokeWidth="1"
          strokeDasharray="2 2"
        />

        {/* The 'V' chevron facet */}
        <path
          d="M8.5 10.5L16 21.5L23.5 10.5"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* The 'G' geometric cross-bar & hook */}
        <path
          d="M19 16H23.5V21.5C23.5 22.5 22 23.5 20.5 23.5"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Central precision point */}
        <circle cx="16" cy="16" r="1.5" fill="#FFFFFF" />
      </svg>
    </div>
  );
};
