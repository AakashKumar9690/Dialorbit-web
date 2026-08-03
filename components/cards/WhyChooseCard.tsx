import React, { useEffect } from "react";

interface WhyChooseCardProps {
  imageSrc: string;
  title: string;
  description: string;
  wowClass?: string;
}

const WhyChooseCard: React.FC<WhyChooseCardProps> = ({
  imageSrc,
  title,
  description,
  wowClass,
}) => {
  useEffect(() => {
    if (typeof window !== "undefined") {
      import("wowjs").then(({ WOW }) => {
        new WOW().init();
      });
    }
  }, []);

  return (
    <div className={`whyCard ${wowClass || ""}`}>
      <div className="image">
        <img src={imageSrc} alt={title} />
        <h6>{title}</h6>
      </div>
      <p>{description}</p>
    </div>
  );
};

export default WhyChooseCard;
