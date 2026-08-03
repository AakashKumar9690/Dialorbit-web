import React from "react";
import Slider from "react-slick";
import "animate.css";
import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Product: React.FC = ({ }) => {

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    autoplay:false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ]
  };

  return (
    <>
     <section className="blank-sec bg-blue-light"></section>
    <section className="overlay-section">
    <div className="container">
          <Slider {...sliderSettings}>
              <div className="item">
                <div className="icon">
                  <img src="/assets/images/work/1.png" alt="Cloud Talk" />
                </div>
                <div className="content">
                  <h3>Cloud Talk</h3>
                  <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>
                  <Link className="btn" href="">
                    Read More <BsArrowRight />
                  </Link>
                </div>
              </div>
              <div className="item">
                <div className="icon">
                  <img src="/assets/images/work/2.png" alt="Cloud Talk" />
                </div>
                <div className="content">
                  <h3>Cloud Talk</h3>
                  <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>
                  <Link className="btn" href="">
                    Read More <BsArrowRight />
                  </Link>
                </div>
              </div>
              <div className="item">
                <div className="icon">
                  <img src="/assets/images/work/03.png" alt="Cloud Talk" />
                </div>
                <div className="content">
                  <h3>Cloud Talk</h3>
                  <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>
                  <Link className="btn" href="">
                    Read More <BsArrowRight />
                  </Link>
                </div>
              </div>
              <div className="item">
                <div className="icon">
                  <img src="/assets/images/work/1.png" alt="Cloud Talk" />
                </div>
                <div className="content">
                  <h3>Cloud Talk</h3>
                  <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>
                  <Link className="btn" href="">
                    Read More <BsArrowRight />
                  </Link>
                </div>
              </div>
              <div className="item">
                <div className="icon">
                  <img src="/assets/images/work/2.png" alt="Cloud Talk" />
                </div>
                <div className="content">
                  <h3>Cloud Talk</h3>
                  <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>
                  <Link className="btn" href="">
                    Read More <BsArrowRight />
                  </Link>
                </div>
              </div>
              <div className="item">
                <div className="icon">
                  <img src="/assets/images/work/03.png" alt="Cloud Talk" />
                </div>
                <div className="content">
                  <h3>Cloud Talk</h3>
                  <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>
                  <Link className="btn" href="">
                    Read More <BsArrowRight />
                  </Link>
                </div>
              </div>
            </Slider>
        </div>
    </section>
    </>
  );
};

export default Product;
