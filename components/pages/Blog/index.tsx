import React, { useEffect } from "react";
import { FaCalendarAlt, FaArrowRight } from "react-icons/fa";
import "animate.css";
import Link from "next/link";

interface BlogEntry {
  image: string;
  category: string;
  date: string;
  title: string;
  description: string;
  link: string;
}

interface BlogProps {
  data: BlogEntry[];
}

const Blog: React.FC<BlogProps> = ({ data }) => {
  useEffect(() => {
    if (typeof window !== "undefined") {
      import("wowjs").then(({ WOW }) => {
        new WOW().init();
      });
    }
  }, []);

  return (
    <>
      <section className="iq-blog-section bg bg-blue-dark-gradient pt-6">
        <div className="container">
          <div className="row">
            <div className="iq-blog text-left">
              <div className="row">
                {data.map((blog: BlogEntry, index: number) => (
                  <div className="col-lg-4 col-md-6 qloud-space-bottom" key={index}>
                    <div className="iq-blog-box">
                      <div className="iq-blog-image clearfix">
                        <img
                          src={blog.image}
                          className="img-fluid"
                          alt="blog"
                        />
                        <ul className="iq-blogtag">
                          <li>
                            <Link href="/">{blog.category}</Link>
                          </li>
                        </ul>
                      </div>
                      <div className="iq-blog-detail">
                        <div className="iq-blog-meta">
                          <ul className="iq-postdate">
                            <li className="list-inline-item">
                              <FaCalendarAlt className="mr-2" />
                              <span className="screen-reader-text">Posted on</span>
                              <Link href="/" rel="bookmark">
                                <time
                                  className="entry-date published updated"
                                  dateTime={new Date(blog.date).toISOString()}
                                >
                                  {blog.date}
                                </time>
                              </Link>
                            </li>
                          </ul>
                        </div>

                        <div className="blog-title">
                          <Link href={blog.link}>
                            <h5 className="mb-3">{blog.title}</h5>
                          </Link>
                        </div>
                        <p>{blog.description}</p>
                        <div className="blog-button">
                          <Link className="iq-btn-link" href={blog.link}>
                            Read More
                            <FaArrowRight className="ml-2" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;
