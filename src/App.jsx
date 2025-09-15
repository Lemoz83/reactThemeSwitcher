import { createContext, useContext, useState } from "react";
import { Container, Row, ThemeProvider } from "react-bootstrap";
import LoginForm from "./components/LoginForm";
import SwitchToggle from "./components/SwitchToggle";
import { ThemeContext } from "./ThemeContext";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // const { theme } = useContext("dark");
  return (
    <>
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
        <Container
          fluid
          className={`min-vh-100 d-flex justify-content-center align-items-center position-relative ${
            theme === "dark" ? "darkBg" : "lightBg"
          } `}
        >
          {/* Switch at top-right */}
          <div className="position-absolute top-0 end-0 p-5">
            <div className="row d-flex justify-content-center align-items-center">
              <div className="col-8 offset-1 toggleLabel">
                <span
                  style={{ fontWeight: 700 }}
                  className={`${theme === "dark" ? "textToggle" : ""}`}
                >
                  Light/Dark Mode
                </span>
              </div>
              <div className="col-4 text-start">
                {" "}
                <SwitchToggle />
              </div>
            </div>
          </div>

          {/* Centered login form */}
          <Row className="justify-content-center align-items-center cardRow">
            <LoginForm />
          </Row>
        </Container>
      </ThemeContext.Provider>
    </>
  );
}

export default App;
