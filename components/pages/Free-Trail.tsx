import React from "react";
import { Button, Col, Form, Row } from "react-bootstrap";
import { AiOutlineBlock } from "react-icons/ai";

const FreeTrial: React.FC<any> = ({}) => {
  return (
    <>
      <section className="free-trial-page">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="row">
                <div className="col-md-6">
                  <h1>Start your <span> 7 days free trial </span></h1>
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Voluptatem pariatur doloribus dolore sequi voluptates eaque
                    quas, numquam culpa dolorum, voluptatum perspiciatis nostrum
                    iure laborum, magnam dolor consectetur accusamus error
                    eveniet.
                  </p>

                  <ul>
                    <li>
                      <AiOutlineBlock /> Lorem ipsum dolor sit amet
                      consectetur adipisicing elit.
                    </li>
                    <li>
                      <AiOutlineBlock /> Lorem ipsum dolor sit amet
                      consectetur adipisicing elit.
                    </li>
                    <li>
                      <AiOutlineBlock /> Lorem ipsum dolor sit amet
                      consectetur adipisicing elit.
                    </li>
                    <li>
                      <AiOutlineBlock /> Lorem ipsum dolor sit amet
                      consectetur adipisicing elit.
                    </li>
                    <li>
                      <AiOutlineBlock /> Lorem ipsum dolor sit amet
                      consectetur adipisicing elit.
                    </li>
                    <li>
                      <AiOutlineBlock /> Lorem ipsum dolor sit amet
                      consectetur adipisicing elit.
                    </li>
                    <li>
                      <AiOutlineBlock /> Lorem ipsum dolor sit amet
                      consectetur adipisicing elit.
                    </li>
                  </ul>
                </div>
                <div className="col-md-6">
                  <div className="trial-form">
                    <Form className="modal-form">
                      <Row>
                        <Form.Group as={Col} md="6" className="mb-2">
                          <Form.Label>
                            Your Name <span>*</span>
                          </Form.Label>
                          <Form.Control
                            required
                            type="text"
                            id="name"
                            placeholder="Enter Your Name"
                          />
                          <Form.Control.Feedback>
                            Looks good!
                          </Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group as={Col} md="6" className="mb-2">
                          <Form.Label>
                            Job Title <span>*</span>
                          </Form.Label>
                          <Form.Control
                            required
                            type="text"
                            id="text"
                            placeholder="Job Title"
                          />
                          <Form.Control.Feedback>
                            Looks good!
                          </Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group as={Col} md="6" className="mb-2">
                          <Form.Label>
                            Company / Agency <span>*</span>
                          </Form.Label>
                          <Form.Control
                            required
                            type="text"
                            id="name"
                            placeholder="Enter Company / Agency"
                          />
                          <Form.Control.Feedback>
                            Looks good!
                          </Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group as={Col} md="6" className="mb-2">
                          <Form.Label>Your Website/Agency Url <span>*</span> </Form.Label>
                          <Form.Control
                            required
                            type="url"
                            id="url"
                            placeholder="Enter Website/Agency Url"
                          />
                          <Form.Control.Feedback>
                            Looks good!
                          </Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group as={Col} md="6" className="mb-2">
                          <Form.Label>
                            Product<span>*</span>
                          </Form.Label>
                          <Form.Select aria-label="Select">
                            <option>Select Product</option>
                            <option>Cloud Talk</option>
                            <option>Cloud Ring</option>
                            <option>Cloud Finder</option>
                            <option>Two-way Authentication</option>
                          </Form.Select>
                        </Form.Group>
                        <Form.Group as={Col} md="6" className="mb-2">
                          <Form.Label>
                            Industry <span>*</span>
                          </Form.Label>
                          <Form.Select aria-label="Default select example">
                            <option value="">Select Industry*</option>
                            <option value="IT">IT & Software</option>
                            <option value="RE">Real Estate</option>
                            <option value="ED">Education</option>
                            <option value="RI">Retail Industry</option>
                            <option value="BA">Banking</option>
                            <option value="HO">Hotels</option>
                            <option value="FS">Financial Services</option>
                            <option value="IN">Insurance</option>
                            <option value="CO">Consulting</option>
                            <option value="FB">Food and Beverages</option>
                            <option value="DM">Digital Marketing</option>
                            <option value="NM">Network Marketing</option>
                            <option value="AM">Affiliate Marketing</option>
                            <option value="Other">Other</option>
                          </Form.Select>
                        </Form.Group>

                        <Form.Group as={Col} md="6" className="mb-2">
                          <Form.Label>
                            Email Id <span>*</span>
                          </Form.Label>
                          <Form.Control
                            required
                            id="email"
                            type="email"
                            placeholder="Enter Email Id"
                          />
                          <Form.Control.Feedback>
                            Looks good!
                          </Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group as={Col} md="6" className="mb-2">
                          <Form.Label>
                            Mobile Number <span>*</span>
                          </Form.Label>
                          <Form.Control
                            required
                            id="phone"
                            type="phone"
                            placeholder="Enter mobile Number"
                          />
                          <Form.Control.Feedback>
                            Looks good!
                          </Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group as={Col} md="6" className="mb-2">
                          <Form.Label>
                            Password <span>*</span>
                          </Form.Label>
                          <Form.Control
                            required
                            id="password"
                            type="password"
                            placeholder="Password"
                          />
                          <Form.Control.Feedback>
                            Looks good!
                          </Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group as={Col} md="6" className="mb-2">
                          <Form.Label>
                            Confirm Password <span>*</span>
                          </Form.Label>
                          <Form.Control
                            required
                            id="password"
                            type="password"
                            placeholder="Confirm Password"
                          />
                          <Form.Control.Feedback>
                            Looks good!
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Row>
                      <Button type="submit">Submit</Button>
                    </Form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FreeTrial;
