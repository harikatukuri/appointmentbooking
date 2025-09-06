import React from "react";
import "../App.css";
import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <header className="header">
      <div className="nav-container">
        <a href="/" className="logo">
          <div className="logo-icon">🏠</div>
          CareConnect
        </a>
        <nav>
          <ul className="nav-menu">
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/doctors">Doctors</a>
            </li>
            <li>
              <a href="/about">About</a>
            </li>
            <li>
              <a href="/contact">Contact</a>
            </li>
          </ul>
        </nav>
        <div style={{ display: "flex", gap: "1rem" ,justifyContent: "center", alignItems: "center"}}>
        <Link to="/login">
            <p style={{ color: "#333", textDecoration: "none" }}>Login</p>
        </Link>
        <Link to="/register">
            <button className="create-account-btn">Create account</button>
        </Link>
        </div>
      </div>
    </header>
  );
}
