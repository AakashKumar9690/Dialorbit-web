import { useState } from "react";
import { Button, Col, Form, Row } from "react-bootstrap";

interface LoginFormProps {
  setModalTitle: (title: string) => void;
}

const LoginForm: React.FC<LoginFormProps> = ({setModalTitle }) => {
  const [formState, setFormState] = useState("login"); // 'login', 'forgotPassword', 'createAccount'

  const switchForm = (state: string) => {
    setFormState(state);
    if (state === "login") setModalTitle("Login");
    else if (state === "forgotPassword") setModalTitle("Forgot Password");
    else if (state === "createAccount") setModalTitle("Create an Account");
  };

  const handleForgotPasswordClick = () => {
    setFormState("forgotPassword");
  };

  const handleBackToLoginClick = () => {
    setFormState("login");
  };

  const handleCreateAccountClick = () => {
    setFormState("createAccount");
  };

  return (
    <>
      <Form>
        <Row>
          {formState === "login" && (
            <>
              <Form.Group className="mb-2">
                <Form.Label>Email address</Form.Label>
                <Form.Control
                  id="email"
                  type="email"
                  placeholder="Enter email"
                />
              </Form.Group>
              <Form.Group className="mb-2">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  id="password"
                  type="password"
                  placeholder="Password"
                />
              </Form.Group>
              <Form.Group className="" controlId="formBasicCheckbox">
                <Form.Check type="checkbox" label="I agree to the Terms & Condition and Privacy Policy." />
              </Form.Group>
              <p>
                Have you forgotten your password?
                <span onClick={() => switchForm("forgotPassword")}> Click Here</span>
              </p>
              <Form.Group className="">
                <Button type="submit">Submit</Button>
              </Form.Group>
              <p>
                Don't have an account?
                <span onClick={() => switchForm("createAccount")}> Create an account</span>
              </p>
            </>
          )}

          {formState === "forgotPassword" && (
            <>
              <Form.Group className="mb-2">
                <Form.Label>Phone</Form.Label>
                <Form.Control
                  id="phone"
                  type="tel"
                  placeholder="Enter phone number"
                />
              </Form.Group>
              <Form.Group className="">
                <Button type="submit">Send OTP</Button>
              </Form.Group>
                <p> <span onClick={() => switchForm("login")}>Back to Login</span></p>
            </>
          )}

          {formState === "createAccount" && (
            <>
              <Form.Group className="mb-2">
                <Form.Label>Full Name</Form.Label>
                <Form.Control
                  id="fullName"
                  type="text"
                  placeholder="Enter full name"
                />
              </Form.Group>
              <Form.Group className="mb-2">
                <Form.Label>Email address</Form.Label>
                <Form.Control
                  id="email"
                  type="email"
                  placeholder="Enter email"
                />
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>Phone</Form.Label>
                <Form.Control
                  id="phone"
                  type="text"
                  placeholder="Enter Phone Number"
                />
              </Form.Group>
              <Form.Group className="mb-2">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  id="password"
                  type="password"
                  placeholder="Password"
                />
              </Form.Group>
              <Form.Group className="mb-2">
                <Form.Label>Confirm Password</Form.Label>
                <Form.Control
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm password"
                />
              </Form.Group>
              <Form.Group className="">
                <Button type="submit">Create Account</Button>
              </Form.Group>
                <p> <span onClick={() => switchForm("login")}>Back to Login</span></p>
            </>
          )}
        </Row>
      </Form>
    </>
  );
};

export default LoginForm;
