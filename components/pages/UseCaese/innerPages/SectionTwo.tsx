import React from "react";
import CustomHeading from "@/components/Elements/CustomHeading";

interface SectionTwoProps {
  data: {
    heading: {
      title: string;
      titleSpan: string;
      subtitle: string;
    };
    contents: Array<{
      title: string;
      listItems: string[];
      className?: string;
    }>;
  };
}

const SectionTwo: React.FC<SectionTwoProps> = ({ data }) => {
  const {
    heading: { title, titleSpan, subtitle } = {
      title: "",
      titleSpan: "",
      subtitle: "",
    },
    contents = [],
  } = data;

  return (
    <section className="iq-fancy-box-section bg bg-blue-dark-gradient">
      <div className="container">
        <CustomHeading
          title={title}
          titleSpan={titleSpan}
          subtitle={subtitle}
          className="custom-heading"
          titleClassName="custom-title"
          subtitleClassName="custom-subtitle"
        />
        <div className="row">
          {contents.map((content, index) => (
            <div key={index} className="col-lg-6 mb-3">
              <div className={`content ${content.className || ""}`}>
                <h5 className="mb-1">{content.title}</h5>
                <ul>
                  {content.listItems.map((item, liIndex) => (
                    <li key={liIndex}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SectionTwo;

