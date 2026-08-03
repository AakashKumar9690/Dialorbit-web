import React, { useEffect } from "react";
import { Accordion, Card } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "animate.css";
import CustomHeading from "../Elements/CustomHeading";

interface FAQ {
  question: string;
  answer: string;
}

interface GetHelpProps {
  data: FAQ[];
}

const GetHelp: React.FC<GetHelpProps> = ({ data }) => {
  useEffect(() => {
    if (typeof window !== "undefined") {
      import("wowjs").then(({ WOW }) => {
        new WOW().init();
      });
    }
  }, []);

  return (
    <>
      <section className="iq-pricing-section bg bg-blue-light">
        <div className="container">
          <CustomHeading
            title="Get"
            titleSpan="Help"
            subtitle="All the answers to your questions."
            className="custom-heading"
            titleClassName="custom-title"
            subtitleClassName="custom-subtitle"
          />
          <div className="row">
            <div className="col-lg-12">
              <div className="iq-accordion iq-accordion-semi-round iq-accordion-classic">
                <Accordion defaultActiveKey="0">
                  {data.map((faq, index) => (
                    <Accordion.Item
                      className={`iq-accordion-block ${index + 1}`}
                      eventKey={String(index)}
                      key={index}
                    >
                      <Accordion.Header className="iq-accordion-title">
                        <h5 className="mb-0 accordion-title">{faq.question}</h5>
                      </Accordion.Header>
                      <Accordion.Body>
                        <Card.Body className="iq-accordion-details">
                          <p className="iq-content-text">{faq.answer}</p>
                        </Card.Body>
                      </Accordion.Body>
                    </Accordion.Item>
                  ))}
                </Accordion>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default GetHelp;
