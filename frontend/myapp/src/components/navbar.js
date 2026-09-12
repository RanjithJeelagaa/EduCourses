import React from "react";
import { Link } from "react-router-dom";

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 20px",
    backgroundColor: "#fff",
    color: "#333",
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    zIndex: 1000,
    boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
  },
  link: {
    margin: "0 10px",
    textDecoration: "none",
    color: "transparent",
    background: "linear-gradient(to right, #ff7e5f, #feb47b)",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
  },
  logo: {
    fontSize: "24px",
    background: "linear-gradient(to right, #ff7e5f, #feb47b)",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
  },
};

const Navbar = () => {
  return (
    <nav style={styles.navbar}>
      <h2 style={styles.logo}>EDUCOURSES</h2>
      <div>
        <Link to="/" style={styles.link}>
          Home
        </Link>
        <Link to="/services" style={styles.link}>
          Course
        </Link>
        <Link to="/contact" style={styles.link}>
          Contact
        </Link>
        <Link to="/about" style={styles.link}>
          About
        </Link>
        <Link to="/form" style={styles.link}>
          Login
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;