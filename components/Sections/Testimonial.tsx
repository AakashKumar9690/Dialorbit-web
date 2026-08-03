import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import data from "@/data/common.json";
import CustomHeading from "../Elements/CustomHeading";
import TestimonialCard from "../cards/TestimonialCard";

const Testimonial: React.FC<any> = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: true,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <>
      <section className="iq-testimonial-section bg bg-blue-light-gradient">
        <div className="container">
          <CustomHeading
            title="Our Customers"
            titleSpan="Speck"
            subtitle="It is a long established fact that a reader will be distracted
                  by the readable content of a page when looking at its layout."
            className="custom-heading"
            titleClassName="custom-title"
            subtitleClassName="custom-subtitle"
          />
        </div>
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-12 col-md-12 col-sm-12 align-self-center">
              <div className="iq-testimonial text-left iq-testimonial-1">
                <Slider {...settings}>
                  {data.testimonial.map((testimonial) => (
                    <div key={testimonial.id} className="item">
                      <TestimonialCard
                        quote={testimonial.quote}
                        imageSrc={testimonial.image}
                        memberName={testimonial.name}
                        memberRole={testimonial.position}
                        wowDelay={testimonial.wowDelay}
                      />
                    </div>
                  ))}
                </Slider>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Testimonial;
