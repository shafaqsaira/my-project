import { useState } from "react";
import { FaSun, FaMoon } from "react-icons/fa";

function ThemeToggle() {
    const [theme, setTheme] = useState("light");
     
    const toggleTheme = () =>
    setTheme(theme === "light" ? "dark" : "light");
     
    return (
    <div className="Div">
    <h2 className="ThemeName">{theme === "light" ? "Light" : "Dark"}</h2>
  <div className="theme"> {theme === "light" && <FaSun />}
  {theme === "dark" && <FaMoon />}</div>
    <button onClick={toggleTheme} className="btn">Toggle</button>
    </div>
    );
    }
export default ThemeToggle;