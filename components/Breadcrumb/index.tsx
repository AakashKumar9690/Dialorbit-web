import React, { useEffect } from "react";
import { Form, Button } from "react-bootstrap";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { FaArrowRightLong } from "react-icons/fa6";
import "animate.css";

interface BreadcrumbProps {
  data: {
    titlepart1: string;
    titlepart2: string;
    subtitle: string;
    imgsrc: string;
    showFreeTrial: boolean;
  };
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ data }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Form submitted!");
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      import("wowjs").then(({ WOW }) => {
        new WOW().init();
      });
    }
  }, []);

  return (
    <div className="breadcrumb-banner">
      <div className="container-fluid p-0">
        <div className="iq-breadcrumb-one layer">
          <div className="container">
            <div className="layer-sec">
              <div className="content slideInLeft" data-wow-delay=".2s">
                <h2 className="title">
                  {data.titlepart1} <span>{data.titlepart2}</span>
                </h2>
                <span className="subtitle">{data.subtitle}</span>

                {data.showFreeTrial && (
                  <div className="free-trial mt-3">
                    <h6 className="text-white">Start Your Free Trial</h6>
                    <Form onSubmit={handleSubmit}>
                      <div className="input-wrapper">
                        <PhoneInput
                          placeholder="Enter Mobile Number"
                          value={""} 
                          onChange={() => {}}
                          defaultCountry="IN"
                          international
                          className="phone-input form-control"
                           countries={["IN"]}
                        />
                        <Button type="submit" className="submit-icon">
                          <FaArrowRightLong />
                        </Button>
                      </div>
                    </Form>
                  </div>
                )}
              </div>
              <div className="image bounceInUp" data-wow-delay=".7s">
                <div className="banner-image">
                <img src={data.imgsrc} alt="Breadcrumb" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Breadcrumb;
