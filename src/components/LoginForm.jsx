import React, { useContext } from "react";
import { Card, Form, Button } from "react-bootstrap";
import { ThemeContext } from "../ThemeContext";

function LoginForm() {
  const { theme } = useContext(ThemeContext);
  const textColor = theme === "dark" ? "textForm" : "";
  return (
    <>
      <Card
        style={{ width: "18rem" }}
        className={theme === "dark" ? "cardBgDark" : "cardBg"}
      >
        <h4 className={`text-center mt-3 ${textColor}`}>#SignIn</h4>
        <Card.Body>
          <Form>
            <Form.Group className="mb-3" controlId="formGroupEmail">
              <Form.Label className={textColor}>Email address</Form.Label>
              <Form.Control type="email" placeholder="Enter email" />
            </Form.Group>
            <Form.Group className="mb-3" controlId="formGroupPassword">
              <Form.Label className={textColor}>Password</Form.Label>
              <Form.Control type="password" placeholder="Password" />
            </Form.Group>
          </Form>
          <div className="d-flex justify-content-center btn">
            <Button className={theme === "dark" ? "btnLoginDark" : "btnLogin"}>
              Login
            </Button>
          </div>
        </Card.Body>
      </Card>
    </>
  );
}

export default LoginForm;
