import React, { useEffect } from "react";
import "animate.css";
import CustomHeadingTwo from "@/components/Elements/CustomHeadingTwo";

interface SectionOneProps {
  data: {
    titleone: string;
    titletwo: string;
    subtitle: string;
    srcimg: string;
    description: string;
  };
}

const SectionOne: React.FC<SectionOneProps> = ({ data }) => {
  useEffect(() => {
    if (typeof window !== "undefined") {
      import("wowjs").then(({ WOW }) => {
        new WOW().init();
      });
    }
  }, []);

  return (
    <>
      <section className="first-section pt-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 px-4">
              {data.srcimg ? (
                <img src={data.srcimg} alt="Section image" />
              ) : (
                <p>Image not available</p>
              )}
            </div>
            <div className="col-lg-6 px-4">
              <div className="box">
                <CustomHeadingTwo
                  title={data.titleone}
                  titleSpan={data.titletwo}
                  subtitle={data.subtitle}
                  className="custom-heading text-start pb-0"
                  titleClassName="custom-title"
                  subtitleClassName="custom-subtitle"
                />
                <div className="iq-title-desc pb-5" data-wow-delay="1s">
                  {data.description ? (
                    <p>{data.description}</p>
                  ) : (
                    <p>No description available</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SectionOne;
