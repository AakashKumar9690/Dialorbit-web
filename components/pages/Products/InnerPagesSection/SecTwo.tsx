import React, { useEffect } from "react";
import "animate.css";
import CustomHeading from "@/components/Elements/CustomHeading";

interface SecTwoProps {
  data: {
    titleone: string;
    titletwo: string;
    subtitle: string;
    srcimg: string;
    description: string;
  };
}

const SecTwo: React.FC<SecTwoProps> = ({ data }) => {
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
                <p>Image not available</p> // Optional fallback
              )}
            </div>
            <div className="col-lg-6 px-4">
              <div className="box">
                <CustomHeading
                  title={data.titleone}
                  titleSpan={data.titletwo}
                  subtitle={data.subtitle}
                  className="custom-heading text-start pb-0"
                  titleClassName="custom-title"
                  subtitleClassName="custom-subtitle"
                />
                {/* <CustomHeading
                  title="What is"
                  titleSpan="Cloud Talk?"
                  subtitle="Give your business a global voice without boundaries"
                  className="custom-heading pb-1 text-start pt-0"
                  titleClassName="custom-title"
                  subtitleClassName="custom-subtitle"
                /> */}
                <div className="iq-title-desc pb-5" data-wow-delay="1s">
                  {data.description ? (
                    <p>{data.description}</p>
                  ) : (
                    <p>No description available</p> // Optional fallback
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

export default SecTwo;
