import React, { useEffect } from "react";
import "animate.css";

interface CustomHeadingTwoProps {
  title: string;
  subtitle: string;
  titleSpan?: string;
  className?: string;
  titleClassName?: string;
  subtitleClassName?: string;
}

const CustomHeadingTwo: React.FC<CustomHeadingTwoProps> = ({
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
        <span className={`iq-subtitle mb-0 ${subtitleClassName}`}>{subtitle}</span>
        <h2 className={`iq-title mb-1 ${titleClassName}`}>
          {title} {titleSpan && <span>{titleSpan}</span>}
        </h2>
      </div>
    </>
  );
};
export default CustomHeadingTwo;
