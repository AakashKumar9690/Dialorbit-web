import React, { useEffect } from "react";
import "animate.css";
import CustomHeading from "../../Elements/CustomHeading";

interface ApiReferenceData {
  sectionStyle: string;
  images: {
    shapeRight: string;
    mainImage: string;
  };
  altTexts: {
    shapeRight: string;
    mainImage: string;
  };
  content: {
    subtitle: string;
    title: string;
    titlespan: string;
    description: string;
  };
  button: {
    text: string;
    href: string;
  };
}

interface ApiReferencePageProps {
  data: ApiReferenceData[];
}

const ApiReferencePage: React.FC<ApiReferencePageProps> = ({ data }) => {
  useEffect(() => {
    if (typeof window !== "undefined") {
      import("wowjs").then(({ WOW }) => {
        new WOW().init();
      });
    }
  }, []);

  return (
    <>
      {data.map((item, index) => (
        <section className="bg bg-blue-dark-gradient" key={index}>
          <CustomHeading
            title={item.content.title}
            titleSpan={item.content.titlespan}
            subtitle={item.content.subtitle}
            className="custom-heading"
            titleClassName="custom-title"
            subtitleClassName="custom-subtitle"
          />
          <img
            src={item.images.shapeRight}
            className="img-fluid shape-right"
            alt={item.altTexts.shapeRight}
          />
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-sm-12 mb-lg-0 mb-4 wow fadeInLeft">
                <img
                  src={item.images.mainImage}
                  className="img-fluid"
                  alt={item.altTexts.mainImage}
                />
              </div>
              <div className="col-lg-6 col-sm-12 wow fadeInRight">
                <p className="iq-title-desc pr-lg-5 text-white mb-5">
                  {item.content.description}
                </p>
                <div className="iq-btn-container">
                  <a
                    className="iq-button iq-btn-round has-icon btn-icon-right d-inline"
                    href={item.button.href}
                  >
                    {item.button.text}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}
    </>
  );
};

export default ApiReferencePage;
