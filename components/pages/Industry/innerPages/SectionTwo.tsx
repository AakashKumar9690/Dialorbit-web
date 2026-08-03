import React, { useEffect } from "react";
import "animate.css";
import FeaturesCard from "@/components/cards/FeaturesCard";
import CustomHeading from "@/components/Elements/CustomHeading";

interface Feature {
  id: number;
  title: string;
  description: string;
  wowDelay: string;
  image: string;
}

interface SectionTwoProps {
  data: {
    titleone: string;
    titletwo: string;
    subtitle: string;
    features: Feature[];
  };
}

const SectionTwo: React.FC<SectionTwoProps> = ({ data }) => {
  useEffect(() => {
    if (typeof window !== "undefined") {
      import("wowjs").then(({ WOW }) => {
        new WOW().init();
      });
    }
  }, []);

  return (
    <section className="bg bg-blue-dark-gradient" data-wow-duration="0.6s">
      <div className="container">
        <CustomHeading
          title={data.titleone}
          titleSpan={data.titletwo}
          subtitle={data.subtitle}
          className="custom-heading"
          titleClassName="custom-title"
          subtitleClassName="custom-subtitle"
        />
        
        <div className="box-grid">
          {data.features.map((product) => (
            <FeaturesCard
              key={product.id}
              imageSrc={product.image}
              title={product.title}
              description={product.description}
              wowDelay={product.wowDelay}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SectionTwo;