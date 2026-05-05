import React, { useState, useEffect } from "react";
import "../styles/Home.css";
import logo from "../assets/pharma_logo.webp";
import img1 from "../assets/image1.jpg";
import img2 from "../assets/image2.jpg";
import img3 from "../assets/image3.jpg";
import img4 from "../assets/image4.jpg";
import teamImg from "../assets/team.jpg";
import facilityImg from "../assets/facility.jpg";
import officeImg from "../assets/image10.jpg";

function Home() {
  const [showLogin, setShowLogin] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [img1, img2, img3, img4];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="home-body">
      {/* Navbar */}
      <header className="home-header">
        <div className="home-logo">
          <img src={logo} alt="PharmaPulse Logo" />
        </div>
        <nav className="home-nav">
          <ul>
            <li><button onClick={() => scrollToSection("home")}>Home</button></li>
            <li><button onClick={() => scrollToSection("about")}>About</button></li>
            <li><button onClick={() => scrollToSection("contact")}>Contact</button></li>
            <li><button onClick={() => setShowLogin(true)}>Login</button></li>
          </ul>
        </nav>
      </header>

      {/* Slider */}
      <section id="home" className="home-slider-container">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`Slide ${i + 1}`}
            className={i === currentIndex ? "home-active" : ""}
          />
        ))}
        <div className="home-slider-overlay">
          <h1 className="home-slogan">Your Trusted Partner in Health & Wellness</h1>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="home-about-section">
        <h2>About <span>PharmaPulse</span></h2>
        <p className="home-about-intro">
          PharmaPulse is India’s trusted online healthcare and pharmaceutical service.
          We connect people with authentic medicines, expert pharmacists, and affordable healthcare.
        </p>
        <div className="home-about-cards">
          <div className="home-card">
            <img src={teamImg} alt="Team" />
            <h3>Dedicated Team</h3>
            <p>Our certified professionals ensure the highest quality medicines and customer service.</p>
          </div>
          <div className="home-card">
            <img src={facilityImg} alt="Facility" />
            <h3>Advanced Facilities</h3>
            <p>We use state-of-the-art infrastructure to store and dispatch medicines safely and quickly.</p>
          </div>
          <div className="home-card">
            <img src={officeImg} alt="Vision" />
            <h3>Our Mission</h3>
            <p>Making healthcare accessible, affordable, and reliable for every individual in India.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="home-contact-section">
        <h2>Get in <span>Touch</span></h2>
        <p className="home-contact-intro">
          Have questions, feedback, or partnership inquiries? We’d love to hear from you.
        </p>
        <div className="home-contact-cards">
          <div className="home-contact-card">
            <i className="fa fa-envelope"></i>
            <h3>Email Us</h3>
            <p>support@pharmapulse.in</p>
          </div>
          <div className="home-contact-card">
            <i className="fa fa-phone"></i>
            <h3>Call Us</h3>
            <p>+91 98765 43210</p>
          </div>
          <div className="home-contact-card">
            <i className="fa fa-map-marker"></i>
            <h3>Visit Us</h3>
            <p>Plot No. 22, Sector 18, Gurugram, Haryana, India</p>
          </div>
        </div>
      </section>

      {/* Login Popup */}
      {showLogin && (
        <div className="home-popup-overlay">
          <div className="home-popup-box">
            <span className="home-close-btn" onClick={() => setShowLogin(false)}>×</span>
            <h3>Select Login Type</h3>
            <button className="home-login-btn" onClick={() => window.location.href="/admin-login"}>Admin Login</button>
            <button className="home-login-btn" onClick={() => window.location.href="/user-login"}>User Login</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
