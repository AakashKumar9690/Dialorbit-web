import React, { useEffect } from "react";
import "animate.css";
import CustomHeading from "@/components/Elements/CustomHeading";

interface SectionFiveProps {
  data: {
    titleone: string;
    titletwo: string;
    subtitle: string;
    content: string;
  };
}

const SectionFive: React.FC<SectionFiveProps> = ({ data }) => {
  useEffect(() => {
    if (typeof window !== "undefined") {
      import("wowjs").then(({ WOW }) => {
        new WOW().init();
      });
    }
  }, []);

  return (
    <>
      <section className="iq-pricing-section bg bg-blue-light result-section">
        <div className="container">
          <div className="box">
            <CustomHeading
              title={data.titleone}
              titleSpan={data.titletwo}
              subtitle={data.subtitle}
              className="custom-heading text-center pb-0"
              titleClassName="custom-title"
              subtitleClassName="custom-subtitle"
            />
          </div>
          <div className="content">
            <p>{data.content}</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default SectionFive;
