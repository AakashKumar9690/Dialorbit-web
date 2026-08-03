import React, { useEffect } from "react";
import "animate.css";
import CustomHeading from "@/components/Elements/CustomHeading";

interface SectionFour {
  id: number;
  title: string;
  description: string;
  image: string;
}

interface SectionFourProps {
  data: SectionFour[];
}

const SectionFour: React.FC<SectionFourProps> = ({ data }) => {
  useEffect(() => {
    if (typeof window !== "undefined") {
      import("wowjs").then(({ WOW }) => {
        new WOW().init();
      });
    }
  }, []);

  return (
    <>
      <section className="wow fadeInUp" data-wow-duration="0.6s">
        <div className="container">
        <CustomHeading
            title="These Industry"
            titleSpan="Sectors"
            subtitle="The complete toolbox for Industry Sector Engagement"
            className="custom-heading pb-3"
            titleClassName="custom-title"
            subtitleClassName="custom-subtitle"
          />
          <div className="grid-box">
            {data.map((product) => (
              <div key={product.id} className="product-new">
                <div className="icon-box-img">
                  <img
                    src={product.image}
                    className="img-fluid"
                    alt={product.title}
                  />
                </div>
                <div className="icon-box-content">
                  <h5 className="icon-box-title">{product.title}</h5>
                  <p className="icon-box-desc">{product.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default SectionFour;
