import React, { useEffect } from "react";
import { BiSolidQuoteAltLeft, BiSolidQuoteAltRight } from "react-icons/bi";

interface TestimonialCardProps {
  quote: string;
  imageSrc: string;
  memberName: string;
  memberRole: string;
  wowDelay: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  quote,
  imageSrc,
  memberName,
  memberRole,
  wowDelay,
}) => {
  useEffect(() => {
    if (typeof window !== "undefined") {
      import("wowjs").then(({ WOW }) => {
        new WOW().init();
      });
    }
  }, []);

  return (
    <>
      <figure className="snip1157 wow " data-wow-delay={wowDelay}>
        <blockquote>
          {quote}
          <div className="arrow"></div>
        </blockquote>
        <div className="author">
        <img src={imageSrc} alt="sq-sample3" />
        <div className="text">
          <h5>
            {memberName}
          </h5>
          <p>{memberRole}</p>
          </div>
        </div>
      </figure>
      {/* <div
        className="iq-testimonial-info wow fadeInRight"
        data-wow-delay={wowDelay}
      >
        <div className="iq-testimonial-content">
          <div className="iq-testimonial-quote-top">
            <img src="/assets/images/testimonial/quote.png" alt="" />
          </div>
          <p>{quote}</p>
          <div className="iq-testimonial-member">
            <div className="iq-testimonial-avtar">
              <img
                alt="testimonial"
                className="img-fluid center-block"
                src={imageSrc}
              />
            </div>
            <div className="avtar-name">
              <div className="iq-lead">{memberName}</div>
              <span className="iq-post-meta">{memberRole}</span>
            </div>
          </div>
        </div>
      </div> */}
    </>
  );
};

export default TestimonialCard;
