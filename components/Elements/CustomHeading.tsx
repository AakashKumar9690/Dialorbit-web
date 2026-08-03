import React, { useEffect } from "react";
import "animate.css";

interface CustomHeadingProps {
  title: string;
  subtitle: string;
  titleSpan?: string;
  className?: string;
  titleClassName?: string;
  subtitleClassName?: string;
}

const CustomHeading: React.FC<CustomHeadingProps> = ({
  title,
  subtitle,
  titleSpan,
  className = "",
  titleClassName = "",
  subtitleClassName = "",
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
      <div
        className={`text-center iq-title-box iq-title-default iq-title-box-2 fadeInUp ${className}`}
        data-wow-duration="0.9s"
      >
        <h2 className={`iq-title ${titleClassName}`}>
          {title} {titleSpan && <span>{titleSpan}</span>}
        </h2>
        <span className={`iq-subtitle ${subtitleClassName}`}>{subtitle}</span>
      </div>
    </>
  );
};
export default CustomHeading;
