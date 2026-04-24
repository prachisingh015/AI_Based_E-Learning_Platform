import React, { useState } from "react";
import "../styles/home.css";
import { FaRobot, FaChartLine, FaLightbulb, FaTwitter, FaInstagram, FaFacebook, FaYoutube } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  const handleStartLearning = () => {
    // Check if user is logged in (example: using localStorage)
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn === "true") {
      navigate("/dashboard");
    } else {
      setShowModal(true); // show modal if not logged in
    }
  };

  const handleLoginRedirect = () => {
    setShowModal(false);
    navigate("/login");
  };

  const handleRegisterRedirect = () => {
    setShowModal(false);
    navigate("/register");
  };

  return (
    <div className="home-container">

      {/* HERO SECTION */}
      <section className="hero">
        <h1 className="hero-title">Interactive AI-Based Study Platform</h1>
        <p className="hero-subtitle">
          Learn smarter with AI-powered quizzes, insights, and guidance
        </p>
        <div className="hero-buttons">
          <button className="start-btn" onClick={handleStartLearning}>
            Start Learning 🚀
          </button>
          <button className="login-btn" onClick={() => navigate("/login")}>
            Login
          </button>
          <button className="register-btn" onClick={() => navigate("/register")}>
            Register
          </button>
        </div>
      </section>

      {/* MODAL POPUP */}
      {showModal && (
        <div className="modal-backdrop">
          <div className="modal-card">
            <h3>Access Restricted</h3>
            <p>You need to register or login first to access the dashboard.</p>
            <div className="modal-buttons">
              <button onClick={handleLoginRedirect} className="login-btn">Login</button>
              <button onClick={handleRegisterRedirect} className="register-btn">Register</button>
            </div>
          </div>
        </div>
      )}

      {/* ABOUT / MISSION SECTION */}
      <section className="home-about">
        <h2 className="section-title">About Us</h2>
        <div className="about-content">
          <div className="about-text">
            <h3>Our Mission</h3>
            <p>
              Interactive AI-Based Study Platform empowers students to learn smarter using AI-powered quizzes, analytics, and personalized study recommendations. 
              We combine technology and education to make learning efficient, engaging, and fun. 
              Students can enhance critical thinking, retain knowledge effectively, and receive insights into their learning patterns. 
              Teachers and parents can also track progress to provide better guidance.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="home-features">
        <h2 className="section-title">Features</h2>
        <p className="features-description">
          Explore the powerful tools that make learning smarter, faster, and personalized for every student.
        </p>
        <div className="features-cards">
          <div className="feature-card">
            <FaRobot size={50} className="feature-icon" />
            <h3>AI Quiz Generator</h3>
            <p>Generate quizzes on any topic with multiple difficulty levels using AI. Practice smarter and faster!</p>
          </div>
          <div className="feature-card">
            <FaChartLine size={50} className="feature-icon" />
            <h3>Performance Analytics</h3>
            <p>Track your progress, strengths, and areas to improve using interactive analytics dashboards.</p>
          </div>
          <div className="feature-card">
            <FaLightbulb size={50} className="feature-icon" />
            <h3>Smart Recommendations</h3>
            <p>Get personalized study tips and recommended quizzes tailored to your learning habits.</p>
          </div>
        </div>
      </section>

      {/* FOUNDER SECTION */}
      <section className="home-founder">
        <h2 className="section-title">Founder</h2>
        <div className="founder-card">
          <img 
            src="/images/founder.jpg" 
            alt="Founder" 
            className="founder-img"
          />
          <h3>Prachi Singh</h3>
          <p>Founder & CEO</p>
          <p>
            Passionate about AI and education, Prachi created this platform to help students achieve more with smart learning tools.
          </p>
          <div className="social-links">
            <a href="https://twitter.com" target="_blank" rel="noreferrer"><FaTwitter /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer"><FaInstagram /></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer"><FaFacebook /></a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer"><FaYoutube /></a>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;