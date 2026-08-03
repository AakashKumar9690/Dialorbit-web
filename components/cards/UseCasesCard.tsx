import Link from "next/link";
import React, { useEffect } from "react";
import { AiOutlineRight } from "react-icons/ai";

interface UseCasesCardProps {
  imageSrc: string;
  title: string;
  description: string;
  linkHref: string;
  wowDelay?: string; // Optional, for data-wow-delay
}

const UseCasesCard: React.FC<UseCasesCardProps> = ({
  imageSrc,
  title,
  description,
  linkHref,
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
    <div
      className={`iq-fancy-box iq-fancy-box-style-1`}
      data-wow-delay={wowDelay}
    >
      <div className="iq-img-area">
        <img src={imageSrc} className="img-fluid" alt={title} />
      </div>
      <div className="iq-fancy-box-content">
        <h5 className="iq-fancy-title">{title}</h5>
        <p className="fancy-box-content">{description}</p>
        <div className="iq-btn-container">
          <Link
            className="iq-button iq-btn-link has-icon btn-icon-right d-inline"
            href={linkHref}
          >
            Read More
            <AiOutlineRight />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UseCasesCard;
