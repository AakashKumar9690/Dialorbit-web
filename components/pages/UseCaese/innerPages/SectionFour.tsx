import React from "react";
import { AiOutlineBlock } from "react-icons/ai";
import CustomHeadingThree from "@/components/Elements/CustomHeadingThree";

interface SectionFourProps {
  data: Array<{
    titleone: string;
    titletwo: string;
    subtitle: string;
    benefits: Array<{
      item: string;
      itemhead: string;
      submenu?: string[];
    }>;
  }>;
}

const SectionFour: React.FC<SectionFourProps> = ({ data }) => {

  return (
    <>
      <section className="iq-pricing-section bg bg-blue-light">
        <div className="container">
          {data.map((section, sectionIndex) => (
            <div className="row" key={sectionIndex}>
              {/* Heading Section */}
              <div className="col-lg-12 mb-lg-3">
                <CustomHeadingThree
                  title={section.titleone}
                  titleSpan={section.titletwo}
                  subtitle={section.subtitle}
                  className="custom-heading text-start pb-0"
                  titleClassName="custom-title"
                  subtitleClassName="custom-subtitle"
                />
              </div>

              {/* Benefits List */}
              <div className="col-lg-12">
                <div className="iq-list">
                  <ul className="iq-list-with-icon text-center features">
                    {section.benefits.map((benefit, index) => (
                      <li key={index} className="">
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
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default SectionFour;
