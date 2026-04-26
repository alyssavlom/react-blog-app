import { Link } from "react-router-dom";
import { useUsername } from "../components/auth/AuthContext";

function Home() {
  const username = useUsername();

  return (
    <div className="home">
      <div className="bioHeader">
        
        <h1 className="homeIntro">
          Discover Stories, Ideas, and Inspiration
        </h1>

        <p className="bio">
          From daily thoughts to creative adventures, dive into a space where every post tells a story. 
          Share your voice, explore new perspectives, and connect with others.
        </p>

        <div className="homeButtons">

          {username ? <Link to="/contact" className="login">Contact</Link> 
          : <Link to="/login" className="login">Get Started</Link>}

          <Link to="/posts" className="blog">
            Browse Posts
          </Link>
        </div>

        {/* NEW FEATURES SECTION */}
        <div className="features">
          <div>
            <h3>Write</h3>
            <p>Share your thoughts and experiences</p>
          </div>

          <div>
            <h3>Explore</h3>
            <p>Discover posts from different perspectives</p>
          </div>

          <div>
            <h3>Connect</h3>
            <p>Engage with others through comments</p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Home;