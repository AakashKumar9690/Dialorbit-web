import React from "react";
import {
  FaTwitter,
  FaLinkedin,
  FaEnvelope,
  FaFacebookF,
  FaYoutube,
  FaMapMarkerAlt,
  FaInstagram,
  FaPhoneAlt,
} from "react-icons/fa";
import Link from "next/link";
import { FaAndroid, FaAppStoreIos } from "react-icons/fa6";
import footerData from "@/data/footer.json";

const Footer = () => {
  return (
    <>
      <footer id="contact" className="iq-over-dark-90">
        {/* <div className="footer-topbar">
          <div className="container">
            <div className="row">
              <div className="col-lg-12 col-md-12 col-sm-12 ">
                <div className="widget">
                  <div className="textwidget">
                    <div className="row">
                      <div className="col-lg-6 mb-5 mb-lg-0 text-center text-lg-left">
                        <h2 className="text-dark">
                          {footerData.newsletter.title}
                        </h2>
                      </div>
                      <div className="col-lg-6 mb-5 mb-lg-0 text-center text-lg-right">
                        <form
                          className="mc4wp-form mc4wp-form-517"
                          method="post"
                        >
                          <div className="mc4wp-form-fields">
                            <input
                              type="email"
                              name="EMAIL"
                              placeholder="Your email address"
                              required=""
                            />
                            <input type="submit" value="Subscribe" />
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div> */}
        <div className="footer-top">
          <div className="container">
            <div className="row">
              <div className="col-lg-3 col-md-6 col-sm-6">
                <div className="widget">
                  <div className="textwidget">
                    <img
                      className="mb-4 img-fluid"
                      src={footerData.logoSrc}
                      alt="qloud"
                    />
                    <p>{footerData.description}</p>
                  </div>

                  <div className="social-icone">
                    <ul className="social-links">
                      {footerData.social.map((socialItem, idx) => (
                        <li key={idx}>
                          <Link href={socialItem.href}>
                            {socialItem.icon === "fa-facebook" && (
                              <FaFacebookF />
                            )}
                            {socialItem.icon === "fa-linkedin" && (
                              <FaLinkedin />
                            )}
                            {socialItem.icon === "fa-twitter" && <FaTwitter />}
                            {socialItem.icon === "fa-youtube" && <FaYoutube />}
                            {socialItem.icon === "fa-instagram" && <FaInstagram />}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>



              {footerData.menu.map((menuItem, index) => (
                <div
                  key={index}
                  className="col-lg-2 col-md-6 col-sm-6 mt-lg-0 mt-md-0"
                >
                  <div className="widget">
                    <h4 className="footer-title">{menuItem.title}</h4>

                    <ul className="menu">
                      {menuItem.items.map((item, idx) => (
                        <li key={idx}>
                          <Link href={item.href}>{item.title}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}

              <div className="col-lg-3 col-md-6 col-sm-6 mt-lg-0">
                <div className="widget">
                  <h4 className="footer-title">
                    {footerData.widgets[0].title}
                  </h4>
                  <ul className="iq-contact menu">
                    {footerData.widgets[0].items.map((item, idx) => (
                      <li key={idx}>
                        <Link href={item.href}>
                          {item.type === "address" && <FaMapMarkerAlt />}
                          {item.type === "email" && <FaEnvelope />}
                          {item.type === "phone" && <FaPhoneAlt />}
                          <span>{item.text}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <div className="dotted-line"></div>

                  <div>
                    <h4 className="footer-title">
                      {footerData.widgets[1].title}
                    </h4>
                    <ul className="iq-contact menu">
                      {footerData.widgets[1].items.map((item, idx) => (
                        <li key={idx}>
                          <Link href={item.href}>
                            {item.type === "link" && (
                              <>
                                {item.text === "IOS App" && <FaAppStoreIos />}
                                {item.text === "Android App" && <FaAndroid />}
                                <span>{item.text}</span>
                              </>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="copyright-footer py-2">
          <div className="container">
            <div className="row">
              <div className="col-12 text-center">
                <span className="copyright">{footerData.copyright.text}</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
