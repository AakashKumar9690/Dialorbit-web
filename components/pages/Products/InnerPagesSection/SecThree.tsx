import React from "react";
import { AiOutlineBlock } from "react-icons/ai";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import CustomHeading from "@/components/Elements/CustomHeading";

interface SecThreeProps {
  data: {
    titleone: string;
    titletwo: string;
    subtitle: string;
    benefits: { text: string; wowDelay: string }[];
  };
}

const SecThree: React.FC<SecThreeProps> = ({ data }) => {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <>
      <section className="bg bg-blue-dark">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 mb-lg-0 slide">
              <Slider {...settings} className="mt-5">
                <img
                  className="img-fluid"
                  src="/assets/images/main/about_us.png"
                  alt=""
                />
                <img
                  className="img-fluid"
                  src="/assets/images/main/usecase.png"
                  alt=""
                />
              </Slider>
            </div>
            <div className="col-lg-6 mb-lg-0">
              <CustomHeading
                title={data.titleone}
                titleSpan={data.titletwo}
                subtitle={data.subtitle}
                className="custom-heading text-start pb-4"
                titleClassName="custom-title"
                subtitleClassName="custom-subtitle"
              />

              <div className="iq-list">
                <ul className="iq-list-with-icon text-center">
                  {data.benefits.map((benefit, index) => (
                    <li key={index} className=""  data-wow-delay={benefit.wowDelay}>
                      <AiOutlineBlock /> {benefit.text}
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

export default SecThree;
