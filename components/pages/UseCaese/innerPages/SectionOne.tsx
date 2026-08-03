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
    useCaseId: string;
    useCaseTitle: string;
    primaryActor: string;
    stakeholders: { head: string; item: string }[];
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
                  className="custom-heading text-start pb-0 pt-1"
                  titleClassName="custom-title"
                  subtitleClassName="custom-subtitle"
                />
                <div className="iq-title-desc pb-5" data-wow-delay="1s">
                  {data.description ? (
                    <p className="mb-1">{data.description}</p>
                  ) : (
                    <p>No description available</p>
                  )}
                  <div className="contents">
                  <ul>
                    <li><span>Use Case ID:</span> {data.useCaseId}</li>
                    <li><span>Title:</span> {data.useCaseTitle}</li>
                    <li><span>Primary Actor:</span> {data.primaryActor}</li>
                    <li>
                      <span>Stakeholders:</span>
                      <ul>
                        {data.stakeholders.map((stakeholder, index) => (
                          <li key={index}>
                            <b>{stakeholder.head}</b> {stakeholder.item}
                            </li>
                        ))}
                      </ul>
                    </li>
                  </ul>
                  </div>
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
