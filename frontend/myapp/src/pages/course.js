import React from "react";

const Course = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome to MERN Project</h1>
      <div style={styles.content}>
        <h2>Introduction</h2>
        <p>
          At MERN Project, we offer a wide range of services to help you build and maintain your web applications. Our team of experts is dedicated to providing top-notch services to meet your needs.
        </p>
        <h2>Services Provided by Us</h2>
        <ul style={styles.list}>
          <li>Web Development</li>
          <li>Mobile App Development</li>
          <li>UI/UX Design</li>
          <li>API Development</li>
          <li>Database Management</li>
          <li>Cloud Services</li>
        </ul>
      </div>
    </div>
  );
};

const styles = {
  container: { textAlign: "center", padding: "20px" },
  title: { fontSize: "2rem", color: "#333" },
  content: { marginTop: "20px", padding: "20px", background: "#fff" },
  list: { textAlign: "left", margin: "10px 0" },
};

export default Course;