import { createContext, useState, useEffect } from "react";


export const ThemeContext = createContext();

//All components inside this provider can read the theme and toggle it
export function ThemeProvider({ children }) {
  //Load from localStorage if available, otherwise default to 'light'
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

// Updates the state to the opposite theme
  const toggleTheme = () => setTheme(prev => (prev === "light" ? "dark" : "light"));

    //useEffect to apply changes whenever theme changes
  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.body.className = theme; // apply theme class to body
  }, [theme]);
  
//Provide the theme and toggle function to all children
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}