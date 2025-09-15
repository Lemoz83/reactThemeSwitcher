import React, { useState, useContext } from "react";
import { FiSun, FiMoon } from "react-icons/fi";
import "./../App.css";
import { ThemeContext } from "../ThemeContext";

const SwitchToggle = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <label className="switch">
      <input
        type="checkbox"
        checked={theme === "light"}
        onChange={toggleTheme}
      />
      <span className="slider">
        {theme === "light" ? (
          <FiSun className="icon sun" style={{ color: "blue" }} />
        ) : (
          <FiMoon className="icon moon" />
        )}
      </span>
    </label>
  );
};

export default SwitchToggle;
