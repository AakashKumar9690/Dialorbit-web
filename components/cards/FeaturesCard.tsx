import React, { useEffect } from "react";

interface FeaturesCardProps {
  imageSrc: string;
  title: string;
  description: string;
  wowDelay:string;
}

const FeaturesCard: React.FC<FeaturesCardProps> = ({ imageSrc, title, description, wowDelay }) => {

  useEffect(() => {
    if (typeof window !== "undefined") {
      import("wowjs").then(({ WOW }) => {
        new WOW().init();
      });
    }
  }, []);

  return (
    <div className="iq-icon-box iq-icon-box-style-1" data-wow-delay={wowDelay}>
      <div className="icon-box-img">
        <img src={imageSrc} className="img-fluid" alt={title} />
      </div>
      <div className="icon-box-content">
        <h5 className="icon-box-title">{title}</h5>
        <p className="icon-box-desc">{description}</p>
      </div>
    </div>
  );
};

export default FeaturesCard;
