import React from "react";
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from "react-icons/fa";
const ContactUs: React.FC = () => {
  return (
    <>
      <section className="pt-6">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-md-6">
              <div className="iq-icon-box iq-icon-box-style-2 text-left">
                <div className="icon-box-img">
                  <FaMapMarkerAlt className="ion ion-ios-location" />
                </div>
                <div className="icon-box-content">
                  <h5 className="icon-box-title">
                    <a href="https://maps.app.goo.gl/AMbyRrpAppmgp2xP9">Location</a>
                  </h5>
                  <p className="icon-box-desc">
                  Office No - OC1031, 10th Floor, Gaur City Center, Sector-4, Greater Noida West UP 201305
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="iq-icon-box iq-icon-box-style-2 text-left">
                <div className="icon-box-img">
                  <FaEnvelope className="ion ion-ios-email" />
                </div>
                <div className="icon-box-content">
                  <h5 className="icon-box-title">
                    <a href="mailto:info@dialorbit.com">Email</a>
                  </h5>
                  <p className="icon-box-desc">info@dialorbit.com</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="iq-icon-box iq-icon-box-style-2 text-left">
                <div className="icon-box-img">
                  <FaPhoneAlt className="ion ion-ios-telephone" />
                </div>
                <div className="icon-box-content">
                  <h5 className="icon-box-title">
                    <a href="tel:+91-8587803156">Phone</a>
                  </h5>
                  <p className="icon-box-desc">+91-8587803156</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="iq-Page-frame bg-light  pb-14">
        <div className="container py-6">
          <div className="row">
            <div className="col-lg-6 col-md-12">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.811788861935!2d77.42535837528804!3d28.605422575679576!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cef1341438e9d%3A0x5f7dd3497a8f0d0a!2sGaur%20City%20Center!5e0!3m2!1sen!2sin!4v1739187158642!5m2!1sen!2sin"
                style={{ border: 0, width: "100%", height: "400px" }}
              ></iframe>
            </div>
            <div className="col-lg-6 col-md-12 px-4">
              <div className="text-left iq-title-default iq-title-box-2">
                <div className="iq-title-icon"></div>
                <span className="iq-subtitle">Get In Touch</span>
                <h2 className="iq-title">Contact With Us</h2>
                <p className="iq-title-desc mb-1">
                  It is a long established fact that a reader will be distracted
                </p>
              </div>
              <div
                role="form"
                className="wpcf7"
                id="wpcf7-f790-p785-o1"
                lang="en-US"
                dir="ltr"
              >
                <div className="screen-reader-response"></div>
                <form
                  action="https://templates.iqonic.design/qloud/contact-us-1/contact.php"
                  method="post"
                  className="wpcf7-form"
                  id="contact-form"
                  noValidate
                >
                  <div style={{ display: "none" }}>
                    <input type="hidden" name="_wpcf7" value="790" />
                    <input type="hidden" name="_wpcf7_version" value="5.1.6" />
                    <input type="hidden" name="_wpcf7_locale" value="en_US" />
                    <input
                      type="hidden"
                      name="_wpcf7_unit_tag"
                      value="wpcf7-f790-p785-o1"
                    />
                    <input
                      type="hidden"
                      name="_wpcf7_container_post"
                      value="785"
                    />
                  </div>
                  <div className="row">
                    <div className="col-lg-6">
                      <span className="wpcf7-form-control-wrap first-name">
                        <input
                          type="text"
                          name="first-name"
                          size={40}
                          className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required"
                          aria-required="true"
                          placeholder="First Name"
                        />
                      </span>
                    </div>
                    <div className="col-lg-6">
                      <span className="wpcf7-form-control-wrap last-name">
                        <input
                          type="text"
                          name="last-name"
                          size={40}
                          className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required"
                          aria-required="true"
                          placeholder="Last Name"
                        />
                      </span>
                    </div>
                    <div className="col-lg-6">
                      <span className="wpcf7-form-control-wrap your-email">
                        <input
                          type="email"
                          name="your-email"
                          size={40}
                          className="wpcf7-form-control wpcf7-text wpcf7-email wpcf7-validates-as-required wpcf7-validates-as-email"
                          aria-required="true"
                          placeholder="Email Address"
                        />
                      </span>
                    </div>
                    <div className="col-lg-6">
                      <span className="wpcf7-form-control-wrap tel-554">
                        <input
                          type="tel"
                          name="tel-554"
                          size={40}
                          className="wpcf7-form-control wpcf7-text wpcf7-tel wpcf7-validates-as-tel"
                          placeholder="Phone"
                        />
                      </span>
                    </div>
                    <div className="col-lg-12">
                      <p>
                        <span className="wpcf7-form-control-wrap your-message">
                          <textarea
                            name="your-message"
                            cols={40}
                            rows={10}
                            className="wpcf7-form-control wpcf7-textarea"
                            placeholder="Message"
                          ></textarea>
                        </span>
                      </p>
                    </div>
                    <div className="col-lg-12">
                      <input
                        type="submit"
                        value="Send"
                        className="wpcf7-form-control wpcf7-submit"
                      />
                    </div>
                  </div>
                  <div className="wpcf7-response-output wpcf7-display-none"></div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactUs;
