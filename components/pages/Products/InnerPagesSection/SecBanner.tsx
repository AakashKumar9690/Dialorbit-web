import React, { useEffect } from "react";
import "animate.css";

interface SecBannerProps {
  data: {
    titlePart1: string;
    titlePart2: string;
    subtitle: string;
    image: string;
  };
}

const SecBanner: React.FC<SecBannerProps> = ({ data }) => {
  useEffect(() => {
    if (typeof window !== "undefined") {
      import("wowjs").then(({ WOW }) => {
        new WOW().init();
      });
    }
  }, []);

  return (
    <section className="bg bg-blue-dark">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center iq-title-box iq-title-default iq-title-box-2 fadeInUp">
              <div className="iq-title-icon"></div>
              <h2 className="iq-title">
              {data.titlePart1} <span>{data.titlePart2}</span>
              </h2>
              <span className="iq-subtitle">{data.subtitle}</span>
            </div>
          </div>
        </div>
        <div className="iq-fancy-box wow fadeInUp">
          <div className="iq-fancy-box-content">
            <div className="iq-img-area">
              <img
                src={data.image}
                className="img-fluid"
                title="img1"
                alt="talk-word-image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecBanner;
