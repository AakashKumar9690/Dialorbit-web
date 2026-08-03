import React from "react";
import ArrowSVG from "../ArrowSVG"; // Adjust the path as needed

interface BuyItemProps {
  imageSrc: string;
  altText: string;
  stepNumber: string;
  description: string;
  arrowColor: string;
  markerColors: string; // Single color for marker
}

const BuyItem: React.FC<BuyItemProps> = ({
  imageSrc,
  altText,
  stepNumber,
  description,
  arrowColor,
  markerColors,
}) => {
  const uniqueId = `marker-${stepNumber}`; // Unique ID for each marker

  return (
    <div className="item">
      <div className="box">
        <div className="inner-box-one shadow-sm"></div>
        <div className="inner-box-two shadow-sm">
          <img src={imageSrc} alt={altText} />
        </div>
        <div className="test">
          <h4>Step {stepNumber}</h4>
          <p>{description}</p>
        </div>
        <div className="arrow">
          <ArrowSVG
            strokeColor={arrowColor}
            markerColor={markerColors} // Pass single color for the marker
            strokeWidth={3}
            dashArray="5,8"
            animationDuration="5s"
            markerId={uniqueId} // Provide unique ID
          />
        </div>
      </div>
    </div>
  );
};

export default BuyItem;
