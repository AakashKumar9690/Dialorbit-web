import React from "react";
import CustomHeading from "@/components/Elements/CustomHeading";

interface AboutSecOneProps {
  data: {
    heading: {
      title: string;
      titleSpan: string;
      subtitle: string;
    };
    contents: Array<{
      title: string;
      description: string;
    }>;
  };
}

const AboutSecOne: React.FC<AboutSecOneProps> = ({ data }) => {
  const {
    heading = { title: "", titleSpan: "", subtitle: "" },
    contents = [],
  } = data || {};

  return (
    <section className="iq-fancy-box-section bg bg-blue-dark-gradient">
      <div className="container">
        <CustomHeading
          title={heading.title}
          titleSpan={heading.titleSpan}
          subtitle={heading.subtitle}
          className="custom-heading"
          titleClassName="custom-title"
          subtitleClassName="custom-subtitle"
        />
        <div className="row">
          <div className="col-lg-6">
            {contents.slice(0, 2).map((content, index) => (
              <div key={index} className="content">
                <h5>{content.title}</h5>
                <p>{content.description}</p>
              </div>
            ))}
          </div>
          <div className="col-lg-6">
            {contents.slice(2, 3).map((content, index) => (
              <div key={index} className="content">
                <h5>{content.title}</h5>
                <p>{content.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSecOne;
