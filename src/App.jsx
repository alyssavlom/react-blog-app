import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Headers from "./components/Headers";
import Navbar from "./components/Navbar";
import Footer from "./components/Footers";
import BlogPostsPage from "./pages/BlogPostsPage";
import IndividualPostPage from "./pages/IndividualPostPage";
import ContactPage from "./pages/ContactPage";
import { ThemeProvider } from "./context/ThemeContext"; // Context API
import "./App.css";

function App() {
  return (
    <ThemeProvider> {/* Provides dark/light theme to all components */}
      <Router> {/* Enables routing */}
        <Headers />
        <Navbar />
        <Routes> 
          <Route path="/" element={<BlogPostsPage />} /> {/* Home page */}
          <Route path="/post/:id" element={<IndividualPostPage />} /> {/* Individual post page */}
          <Route path="/contact" element={<ContactPage />} /> {/* Contact page */}
        </Routes>
        <Footer />
      </Router>
    </ThemeProvider>
  );
}

export default App;