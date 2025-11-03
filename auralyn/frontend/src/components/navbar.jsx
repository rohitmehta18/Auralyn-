// src/components/navbar.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import alogo from "../assets/alogo.png";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className={`nav-logo-fixed ${scrolled ? "scrolled" : ""}`}>
        <Link to="/">
          <img src={alogo} alt="Logo" />
        </Link>
      </div>

      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <ul className="nav-center">
          <li><Link to="/">Home</Link></li>
          <li><a href="#explore">Explore</a></li>
          <li><a href="#library">Library</a></li>
          <li><a href="#settings">Settings</a></li>
        </ul>
      </nav>

      <div className={`auth-bar ${scrolled ? "scrolled" : ""}`}>
        <Link className="login-btn" to="/login">Login</Link>
        <Link className="signup-btn" to="/signup">Sign Up</Link>
      </div>
    </>
  );
}
