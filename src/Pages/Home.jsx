import React from 'react'
import { useNavigate } from 'react-router-dom'
import "./Home.css";

const Home = () => {
    const navigate = useNavigate();
  return (

    <>

    <div className="home-page">

      {/* Navbar */}

      <nav className="navbar-home">

        <div className="logo">
          AI Interview Coach
        </div>

        <div>
          <button
            className="login-btn"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </div>

      </nav>

      {/* Hero */}

      <section className="hero">

        <div className="hero-left">

          <h1>
            Crack Your Dream Job With AI
          </h1>

          <p>
            Practice technical and HR interviews
            with AI-powered feedback, detailed
            reports, and company-specific questions.
          </p>

          <div className="hero-buttons">

            <button
              className="start-btn"
              onClick={() => navigate("/login")}
            >
              Get Started
            </button>

            {/* <button
              className="secondary-btn"
              onClick={() => navigate("/login")}
            >
              Login
            </button> */}

          </div>

        </div>

        <div className="hero-right">

          <img
            src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
            alt="AI"
          />

        </div>

      </section>

      {/* Features */}

      <section className="features">

        <h2>Why Choose Us?</h2>

        <div className="feature-grid">

          <div className="feature-card">
            <h3>AI Mock Interviews</h3>
            <p>
              Realistic AI-powered interviews
              tailored to your profile.
            </p>
          </div>

          <div className="feature-card">
            <h3>Detailed Reports</h3>
            <p>
              Get strengths, weaknesses and
              improvement suggestions.
            </p>
          </div>

          <div className="feature-card">
            <h3>Company Specific</h3>
            <p>
              Practice for Google, Amazon,
              Microsoft and Startups.
            </p>
          </div>

          <div className="feature-card">
            <h3>Progress Tracking</h3>
            <p>
              Track your performance and
              improve over time.
            </p>
          </div>

        </div>

      </section>

      {/* Stats */}

      <section className="stats">

        <div className="stat-card">
          <h1>5000+</h1>
          <p>Interviews Generated</p>
        </div>

        <div className="stat-card">
          <h1>95%</h1>
          <p>User Satisfaction</p>
        </div>

        <div className="stat-card">
          <h1>24/7</h1>
          <p>AI Availability</p>
        </div>

      </section>

      {/* CTA */}

      <section className="cta">

        <h2>
          Ready To Ace Your Next Interview?
        </h2>

        <button
          onClick={() => navigate("/Dashboard")}
        >
          Start Interview
        </button>

      </section>

    </div>
    </>
  )
}

export default Home
