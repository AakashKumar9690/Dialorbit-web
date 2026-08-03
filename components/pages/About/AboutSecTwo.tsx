import React from "react";
import { FaPlay } from "react-icons/fa";
import { BsCheck2All } from "react-icons/bs";
import CustomHeading from "@/components/Elements/CustomHeading";
import { AiOutlineBlock } from "react-icons/ai";

interface AboutSecTwoProps {
  data: {
    title: string;
    description: string;
    items: string[];
    videoUrl: string;
  };
}

const AboutSecTwo: React.FC<AboutSecTwoProps> = ({ data }) => {
  return (
    <>
      <section className="bg bg-blue-light-gradient">
        <div className="container">
          <CustomHeading
            title="What's"
            titleSpan="New?"
            subtitle={data.title}
            className="custom-heading"
            titleClassName="custom-title"
            subtitleClassName="custom-subtitle"
          />
          <div className="row">
            <div className="col-lg-6 mb-lg-0 mb-5">
              <div className="iq-title-default iq-title-box-2">
                <p className="iq-title-desc text-white">{data.description}</p>
              </div>
              <ul className="iq-list-with-icon mt-2">
                {data.items.map((item, index) => (
                  <li key={index} className="text-white">
                    <AiOutlineBlock /> {item}
                  </li>
                ))}
              </ul>
              <div className="iq-btn-container mt-4">
                <a
                  className="iq-button iq-btn-medium iq-btn-round iq-btn-flat d-inline"
                  href="javascript:void(0)"
                >
                  Read More
                </a>
              </div>
            </div>
            <div className="col-lg-6">
              <iframe
                width="500"
                height="400"
                src="https://www.youtube.com/embed/"
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutSecTwo;
