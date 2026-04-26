import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Headers from "./components/Headers";
import Navbar from "./components/Navbar";
import Footer from "./components/Footers";
import BlogPostsPage from "./pages/BlogPostsPage";
import IndividualPostPage from "./pages/IndividualPostPage";
import ContactPage from "./pages/ContactPage";
import Home from "./pages/Home";
import { ThemeProvider } from "./context/ThemeContext"; // Context API
import "./App.css";
import Login from "./components/login/Login";
import { AuthProvider } from "./components/auth/AuthProvider";

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <Router>
          <div className="app-container"> {/* 👈 ADD THIS */}
            <Headers />
            <Navbar />

            <div className="page-content"> {/* 👈 ADD THIS */}
              <Routes> 
                <Route path="/posts" element={<BlogPostsPage />} />
                <Route path="/post/:id" element={<IndividualPostPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/" element={<Home />} />
              </Routes>
            </div>

            <Footer />
          </div>
        </Router>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;