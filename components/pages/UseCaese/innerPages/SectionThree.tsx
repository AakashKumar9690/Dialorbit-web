import React from "react";
import { AiOutlineBlock } from "react-icons/ai";
import CustomHeadingThree from "@/components/Elements/CustomHeadingThree";

interface SectionThreeProps {
  data: {
    titleone: string;
    titletwo: string;
    subtitle: string;
    srcimg: string;
    benefits: Array<{
      item: string;
      itemhead: string;
      submenu?: string[];
    }>;
  };
}

const SectionThree: React.FC<SectionThreeProps> = ({ data }) => {

  return (
    <>
      <section className="bg bg-blue-dark">
        <div className="container">
            <div className="row">
              <div className="col-lg-12 mb-lg-3">
                <CustomHeadingThree
                  title={data.titleone}
                  titleSpan={data.titletwo}
                  subtitle={data.subtitle}
                  className="custom-heading text-start pb-0"
                  titleClassName="custom-title"
                  subtitleClassName="custom-subtitle"
                />
              </div>

              {/* Benefits List */}
              <div className="col-lg-6">
                <div className="iq-list">
                  <ul className="iq-list-with-icon text-center features">
                    {data.benefits.map((benefit, index) => (
                      <li key={index}>
                        {/* <AiOutlineBlock /> */}
                        <span>{benefit.itemhead}</span> {benefit.item}
                        {benefit.submenu && (
                          <ul>
                            {benefit.submenu.map((subItem, subIndex) => (
                              <li key={subIndex}>{subItem}</li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))} 
                  </ul>
                </div>
              </div>
              <div className="col-lg-6 px-4">
              {data.srcimg ? (
                <img src={data.srcimg} alt="Section image" />
              ) : (
                <p>Image not available</p>
              )}
            </div>
            </div>
        </div>
      </section>
    </>
  );
};

export default SectionThree;
