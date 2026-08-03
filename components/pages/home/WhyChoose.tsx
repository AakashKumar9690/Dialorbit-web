import React from "react";
import WhyChooseCard from "@/components/cards/WhyChooseCard";
import CustomHeading from "@/components/Elements/CustomHeading";

interface WhyChooseProps {
  data: {
    whychoose: {
      one: {
        imageSrc: string;
        title: string;
        description: string;
        wowClass: string;
      }[];
      two: {
        imageSrc: string;
        title: string;
        description: string;
        wowClass: string;
      }[];
    };
  };
}

const WhyChoose: React.FC<WhyChooseProps> = ({ data }) => {
  const { one, two } = data.whychoose;

  return (
    <>
      <section className="whychoose bg bg-blue-dark">
        <div className="container-fluid">
          <CustomHeading
            title="Why Choose"
            titleSpan="DialOrbit"
            subtitle="DialOrbit offers a powerful, customizable solution that enhances customer experience, reduces operational costs, and streamlines business processes. With 24/7 availability and advanced features, it ensures seamless communication for businesses across industries."
            className="custom-heading"
            titleClassName="custom-title"
            subtitleClassName="custom-subtitle"
          />
          <div className="row pt-2">
            <div className="col-lg-4 d-flex">
              <div className="whyCard_div">
                {one.map((card, index) => (
                  <WhyChooseCard
                    key={index}
                    imageSrc={card.imageSrc}
                    title={card.title}
                    description={card.description}
                    wowClass={card.wowClass}
                  />
                ))}
              </div>
            </div>
            <div className="col-lg-4 d-flex">
              <img
                className="my-auto"
                src="/assets/images/why-choose.png"
                alt=""
              />
            </div>

            <div className="col-lg-4 d-flex">
              <div className="whyCard_div">
                {two.map((card, index) => (
                  <WhyChooseCard
                    key={index}
                    imageSrc={card.imageSrc}
                    title={card.title}
                    description={card.description}
                    wowClass={card.wowClass}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default WhyChoose;
