import React, { useEffect } from "react";
import "animate.css";

interface BreadcrumbSecondProps {
  data: {
    titlepart1: string;
    titlepart2: string;
    subtitle: string;
  };
}

const BreadcrumbSecond: React.FC<BreadcrumbSecondProps> = ({ data }) => {

  useEffect(() => {
    if (typeof window !== "undefined") {
      import("wowjs").then(({ WOW }) => {
        new WOW().init();
      });
    }
  }, []);

  return (
    <div className="privacy-breadcrumb">
      <div className="container-fluid p-0">
        <div className="iq-breadcrumb-one layer">
            <div className="layer-sec second">
              <div className="content slideInLeft text-center w-100" data-wow-delay=".2s">
                <h2 className="title">
                  {data.titlepart1} <span>{data.titlepart2}</span>
                </h2>
                <span className="subtitle">{data.subtitle}</span>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default BreadcrumbSecond;
