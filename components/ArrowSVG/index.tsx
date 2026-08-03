import React from "react";

interface ArrowSVGProps {
  strokeColor: string;
  markerColor: string;
  strokeWidth?: number;
  dashArray?: string;
  animationDuration?: string;
  markerId: string; // Unique ID for the marker
}

const ArrowSVG: React.FC<ArrowSVGProps> = ({
  strokeColor,
  markerColor,
  strokeWidth = 3,
  dashArray = "5,8",
  animationDuration = "5s",
  markerId, // Unique ID
}) => {
  return (
    <svg width="400" height="150">
      <defs>
        <marker
          id={markerId}
          markerWidth="10"
          markerHeight="7"
          refX="0"
          refY="3.5"
          orient="auto"
        >
          <polygon points="0 0, 10 3.5, 0 7" fill={markerColor} />
        </marker>
      </defs>
      <path
        d="M 50,300 A 200,200 0 0,1 350,100"
        fill="transparent"
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        strokeDasharray={dashArray}
        markerEnd={`url(#${markerId})`}
      >
        <animate
          attributeName="stroke-dashoffset"
          from="100"
          to="0"
          dur={animationDuration}
          repeatCount="indefinite"
        />
        <animate
          attributeName="stroke"
          values={`${strokeColor};${markerColor};${strokeColor};${markerColor}`}
          dur="10s"
          repeatCount="indefinite"
        />
      </path>
    </svg>
  );
};

export default ArrowSVG;
