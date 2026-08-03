import React, { useEffect } from "react";
import { WOW } from "wowjs";
import "animate.css";

const UpdateSection: React.FC<any> = () => {
  useEffect(() => {
    if (typeof window !== "undefined") {
      import("wowjs").then(({ WOW }) => {
        new WOW().init();
      });
    }
  }, []);
  return (
    <>
      <section
        className="wow fadeInUp iq-application"
        style={{
          background: "url(assets/images/others/07.jpg) no-repeat 0 0",
          backgroundAttachment: "fixed",
          backgroundSize: "cover",
        }}
      >
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <div className="text-center iq-title-box iq-title-default iq-title-box-1">
                <h2 className="iq-title">RECENT <span>UPDATES</span></h2>

                <p className="iq-title-desc">
                  Get insight with our latest posts and updates wherever you are
                  and be efficient to implement it in your business
                </p>
              </div>
              <div className="iq-btn-container">
                <a
                  className="iq-button iq-btn-round iq-btn-outline d-inline"
                  href="about-us-2.html"
                >
                  View More
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default UpdateSection;
