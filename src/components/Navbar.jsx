import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext"; // React Context for theme
import { useAuth, useUsername } from "./auth/AuthContext";

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext); // Access global theme state
  const username = useUsername();
  const {logout} = useAuth();
  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/posts">Blog Post</Link>
      <Link to="/contact">Contact</Link>
      {username ? <p style={{color: "white"}} onClick={logout}>Logout</p> : <Link to="/login">Login</Link>}
      <button onClick={toggleTheme}>
        {theme === "light" ? "☀️ Light" : "🌑 Dark"} 
      </button>
    </nav>
    
  );
}

export default Navbar