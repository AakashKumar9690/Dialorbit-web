import React from "react";
import { AiOutlineBlock } from "react-icons/ai";
import CustomHeading from "@/components/Elements/CustomHeading";

interface SectionThreeProps {
  data: {
    titleone: string;
    titletwo: string;
    subtitle: string;
    benefits: { title: string; description: string }[];
  };
}

const SectionThree: React.FC<SectionThreeProps> = ({ data }) => {
  return (
    <>
      <section className="bg bg-blue-dark">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 mb-lg-0">
              <CustomHeading
                title={data.titleone}
                titleSpan={data.titletwo}
                subtitle={data.subtitle}
                className="custom-heading text-center pb-3"
                titleClassName="custom-title"
                subtitleClassName="custom-subtitle"
              />

              <div className="iq-list">
                <ul className="iq-list-with-icon text-center features">
                  {data.benefits.map((benefit, index) => (
                    <li key={index} className="">
                      {/* <AiOutlineBlock /> */}
                      <span>{benefit.title} </span> {benefit.description}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SectionThree;
