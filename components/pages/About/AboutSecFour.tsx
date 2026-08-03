import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

interface AboutSecFourProps {
  data: {
    id: number;
    quote: string;
    image: string;
    company: string;
  }[];
}

const AboutSecFour: React.FC<AboutSecFourProps> = ({ data }) => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
  };

  return (
    <>
      <section className="iq-testimonial-section bg-light">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-md-12 col-sm-12 align-self-center">
              <div className="iq-title-box iq-title-default iq-title-box-2">
                {/* <span className="iq-subtitle">Testimonial</span> */}
                <h2 className="iq-title">Hard Facts-Clear Solutions</h2>
                <p className="iq-title-desc">
                  We empower brands to use telephony communication to transform
                  their business at all stages of the lifecycle, from
                  acquisition to retention. Our secure and scalable platform
                  allows marketers and customer service teams to execute highly
                  personalized, engaging unified communication and customer care
                  programs across multiple channels. Our offerings include cloud
                  community building to grow a brand’s cloud contact database,
                  voice alerts for optimal customer care, robust system for
                  communication over the cloud to increase engagement and
                  advanced analytics to optimize spend and retarget.
                </p>
              </div>
            </div>
            <div className="col-lg-8 col-md-12 col-sm-12 align-self-center">
              <div className="iq-testimonial text-left iq-testimonial-1">
                <Slider {...settings}>
                  {data.map((testimonial) => (
                    <div key={testimonial.id} className="item">
                      <div className="iq-testimonial-info">
                        <div className="iq-testimonial-content">
                          <div className="iq-testimonial-quote">
                            <i
                              aria-hidden="true"
                              className="fa fa-quote-right"
                            ></i>
                          </div>
                          <p>{testimonial.quote}</p>
                          <div className="iq-testimonial-member">
                            <div className="iq-testimonial-avtar">
                              <img
                                alt="image-testimonial"
                                className="img-fluid center-block"
                                src={testimonial.image}
                              />
                            </div>
                            <div className="avtar-name">
                              <div className="iq-lead">
                                {testimonial.company}
                              </div>
                              <span className="iq-post-meta">
                                {/* {testimonial.name}, {testimonial.position} */}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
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

export default AboutSecFour;
