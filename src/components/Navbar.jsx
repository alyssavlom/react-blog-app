import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext"; // React Context for theme

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext); // Access global theme state

  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/contact">Contact</Link>
      <button onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
    </nav>
    
  );
}

export default Navbar