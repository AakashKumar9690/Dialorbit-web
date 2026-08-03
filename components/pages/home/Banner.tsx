
import React from "react";

const Banner = () => {
  return (
    <>
      <section className="banner">
        <div className="container banner_div">
          <div className="row">
            <div className="col-lg-5 banner_left">
              <h1>
                Manage Your Business With The Power of Artificial Intelligence
              </h1>
              <p>Experience the Power of Cloud</p>
              <a href="trial.php" className="btn_div">
                Instant Demo
              </a>
            </div>
            <div className="col-lg-7  banner_right">
              <img src="img/banner_img.png" alt="img" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Banner;
