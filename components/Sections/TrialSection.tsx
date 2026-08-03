import React, { useState } from "react";
import { Button, Form } from "react-bootstrap";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { FaArrowRightLong } from "react-icons/fa6";
import CustomModal from "../Modal/CustomModal";
import FreeTrialForm from "../Forms/FreeTrialForm";

const TrialSection: React.FC<any> = () => {
  const [showModal, setShowModal] = useState(false);
  const [modalTitle, setModalTitle] = useState(""); // Define modal title
  const [formComponent, setFormComponent] = useState<JSX.Element | null>(null); 

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Form submitted!");
  };

  const handleSubMainClick =(subItem: { title: string }) => {
    if (subItem.title === "Free Trial") {
      setFormComponent(<FreeTrialForm setModalTitle={setModalTitle} />);
      setModalTitle("Start Your Free Trial");
      setShowModal(true);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setFormComponent(null);
    setModalTitle("");
  };

  return (
    <>
      <section className="trial-section pb-0 bg bg-blue-dark-gradient btlr">
        <div className="container">
            <div className="row">
            <div className="col-lg-5 col-md-6 col-sm-12 text-center first">
                <img src="/assets/images/trial-girl-image.png" alt="image" />
              </div>
              <div className="col-lg-7 col-md-6 col-sm-12 my-auto">
                <h2 className="client-connecting">
                  12,000+ customers are connecting their tribes with Ivr.
                  Build yours.
                </h2>
                <div className="free-trial mt-3">
                    <h6 className="text-white">Start Your Free Trial</h6>
                    <Form onSubmit={handleSubmit}>
                      <div className="input-wrapper shadow-lg">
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
                <div
                  className="w-100 d-flex mt-lg-8 mt-5 my-md-6"
                  style={{ columnGap: "20px" }}
                >
                  <button
                    className="free-trail-cta shadow-lg"
                    onClick={() => handleSubMainClick({ title: "Free Trial" })}
                  >
                    Start Free Trial
                  </button>
                  <button
                    className="schedule-demo-cta shadow-lg"
                  >
                    Schedule a Demo
                  </button>
                </div>
               
              </div>              
            </div>
        </div>
      </section>

      <CustomModal
        show={showModal}
        handleClose={handleCloseModal}
        formComponent={formComponent}
        title={modalTitle}
      />
    </>
  );
};

export default TrialSection;
