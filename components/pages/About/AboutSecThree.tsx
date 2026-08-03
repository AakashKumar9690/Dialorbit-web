import CustomHeading from "@/components/Elements/CustomHeading";
import React from "react";

interface Icon {
  image: string;
  title: string;
  link: string;
}

interface AboutSecThreeProps {
  data: {
    title: string;
    titlespan: string;
    content: {
      main: {
        title: string;
        titlespan: string;
        image: string;
        description: string;
      };
      icons: Icon[];
    };
  };
}

const AboutSecThree: React.FC<AboutSecThreeProps> = ({ data }) => {
  return (
    <section className="">
      <div className="container">
        <CustomHeading
          title={data.title}
          titleSpan={data.titlespan}
          subtitle={data.content.main.title}
          className="custom-heading pb-1"
          titleClassName="custom-title"
          subtitleClassName="custom-subtitle"
        />
        <div className="row">
          <div className="col-12">
            <p className="mb-0">{data.content.main.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSecThree;
