import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

interface BlogProps {
  data: {
    id: number;
    imgSrc: string;
    category: string;
    date: string;
    title: string;
    excerpt: string;
  }[];
}

const Blog: React.FC<BlogProps> = ({ data }) => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <>
      <section className="">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-md-12">
              <div className="text-center iq-title-box iq-title-default iq-title-box-2">
                <h2 className="iq-title">Our <span>Blog</span></h2>
                <span className="iq-subtitle">Recent  Blog</span>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-12 col-md-12">
              <Slider {...settings}>
                {data.map((blog) => (
                  <div key={blog.id} className="item">
                    <div className="iq-blog-box">
                      <div className="iq-blog-image clearfix">
                        <img
                          src={blog.imgSrc}
                          className="img-fluid"
                          alt={blog.title}
                        />
                        <ul className="iq-blogtag">
                          <li>
                            <a href="javascript:void(0)">{blog.category}</a>
                          </li>
                        </ul>
                      </div>
                      <div className="iq-blog-detail bg-light">
                        <div className="iq-blog-meta">
                          <ul className="iq-postdate">
                            <li className="list-inline-item">
                              <i
                                className="fa fa-calendar mr-2"
                                aria-hidden="true"
                              ></i>
                              <span className="screen-reader-text">
                                Posted on
                              </span>
                              <a href="javascript:void(0)" rel="bookmark">
                                <time
                                  className="entry-date published updated"
                                  dateTime={new Date(blog.date).toISOString()}
                                >
                                  {blog.date}
                                </time>
                              </a>
                            </li>
                          </ul>
                        </div>
                        <div className="blog-title">
                          <a href="blog-details.html">
                            <h5 className="mb-3">{blog.title}</h5>
                          </a>
                        </div>
                        <p>{blog.excerpt}</p>
                        <div className="blog-button">
                          <a className="iq-btn-link" href="blog-details.html">
                            Read More
                            <i className="ml-2 ion-ios-arrow-right"></i>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;
