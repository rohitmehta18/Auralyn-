import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";
import alogo from "../assets/alogo.png";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Hide auth bar on explore page
  const isMainPage = location.pathname === "/explore";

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
          <li><Link to="/explore">Explore</Link></li>
          <li><a href="#library">Library</a></li>
          <li><a href="#settings">Settings</a></li>
        </ul>
      </nav>

      {/* 👇 Only show login/signup on other pages */}
      {!isMainPage && (
        <div className={`auth-bar ${scrolled ? "scrolled" : ""}`}>
          <Link className="login-btn" to="/login">Login</Link>
          <Link className="signup-btn" to="/signup">Sign Up</Link>
        </div>
      )}
    </>
  );
}
