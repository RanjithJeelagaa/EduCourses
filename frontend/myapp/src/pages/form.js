import React, { useState } from "react";

const Form = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState("Student");

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Login Details:", { email, password, userType });
    // Add login logic here
  };

  const handleGoogleLogin = () => {
    console.log("Google Login");
    // Add Google login logic here
  };

  const handleMicrosoftLogin = () => {
    console.log("Microsoft Login");
    // Add Microsoft login logic here
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Login</h1>
      <form onSubmit={handleLogin} style={styles.form}>
        <div style={styles.inputGroup}>
          <label style={styles.label}>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
            required
          />
        </div>
        <div style={styles.inputGroup}>
          <label style={styles.label}>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            required
          />
        </div>
        <div style={styles.inputGroup}>
          <label style={styles.label}>User Type:</label>
          <select
            value={userType}
            onChange={(e) => setUserType(e.target.value)}
            style={styles.select}
          >
            <option value="Student">Student</option>
            <option value="Lecturer">Lecturer</option>
          </select>
        </div>
        <button type="submit" style={styles.loginButton}>
          Login
        </button>
      </form>
      <div style={styles.links}>
        <button style={styles.linkButton} onClick={() => alert("Forgot Password?")}>
          Forgot Password?
        </button>
        <button style={styles.linkButton} onClick={() => alert("Sign Up")}>
          Sign Up
        </button>
      </div>
      <div style={styles.socialLogin}>
        <button style={styles.googleButton} onClick={handleGoogleLogin}>
          Login with Google
        </button>
        <button style={styles.microsoftButton} onClick={handleMicrosoftLogin}>
          Login with Microsoft
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    padding: "80px",
    maxWidth: "400px",
    margin: "0 auto",
    background: "#f9f9f9",
    borderRadius: "8px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
  },
  title: {
    fontSize: "2rem",
    marginBottom: "20px",
    color: "#333",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  inputGroup: {
    textAlign: "left",
  },
  label: {
    display: "block",
    marginBottom: "5px",
    fontSize: "1rem",
    color: "#555",
  },
  input: {
    width: "100%",
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "4px",
  },
  select: {
    width: "100%",
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "4px",
  },
  loginButton: {
    padding: "10px 15px",
    background: "#2575fc",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "1rem",
  },
  links: {
    marginTop: "15px",
    display: "flex",
    justifyContent: "space-between",
  },
  linkButton: {
    background: "none",
    border: "none",
    color: "#2575fc",
    cursor: "pointer",
    textDecoration: "underline",
  },
  socialLogin: {
    marginTop: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  googleButton: {
    padding: "10px 15px",
    background: "#db4437",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "1rem",
  },
  microsoftButton: {
    padding: "10px 15px",
    background: "#2b579a",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "1rem",
  },
};

export default Form;