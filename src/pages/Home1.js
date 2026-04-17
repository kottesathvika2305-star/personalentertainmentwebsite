import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home1() {
  const navigate = useNavigate();

  const languages = ["English", "Hindi", "Telugu", "Tamil"];

  return (
    <div className="home-container">

      {/* Top Right Buttons */}
      <div className="top-right">
        <button onClick={() => navigate("/login")} className="btn login-btn">
          Login
        </button>
        <button onClick={() => navigate("/signup")} className="btn signup-btn">
          Sign Up
        </button>
      </div>

      {/* Center Content */}
      <div className="center-content">
        <h1>🎬 Entertainment Discovery</h1>
        <p>Select your preferred language</p>

        <div className="lang-container">
          {languages.map((lang, index) => (
            <button
              key={index}
              className="lang-btn"
              onClick={() => navigate("/movies", { state: { lang } })}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home1;