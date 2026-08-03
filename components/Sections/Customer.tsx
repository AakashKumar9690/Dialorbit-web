import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import data from "@/data/common.json";


const Customer: React.FC<any> = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1500,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <>
      <section className="iq-fancy-box-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div
                className="text-center iq-title-box iq-title-default iq-title-box-2 wow fadeInUp"
                data-wow-duration="0.6s"
              >
                <div className="iq-title-icon"></div>
                <h2 className="iq-title">Our <span>Customers</span></h2>
                <span className="iq-subtitle">
                  300+ recurring businesses are using our product to make their
                  customers happy
                </span>
              </div>
            </div>
          </div>
          <div className="row">
            <Slider {...settings}>
              {data.clients.map((client, index) => (
                <div className="item" key={index}>
                  <img
                    className="img-fluid"
                    src={client.src}
                    alt={client.alt}
                  />
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </section>
    </>
  );
};

export default Customer;
