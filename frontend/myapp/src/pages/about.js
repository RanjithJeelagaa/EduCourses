import React from "react";

const About = () => {
  const teamMembers = [
    { name: "J.RANJITH KUMAR", photo: "/photos/ranjith.jpg", role: "CEO" },
    { name: "L.PRANEETH", photo: "/photos/praneeth.jpg", role: "CTO" },
    { name: "M.KALYAN KUMAR", photo: "/photos/kalyan.jpg", role: "Lead Designer" },
    { name: "A.CHANDU RAJESH", photo: "/photos/chandu.jpg", role: "Marketing Head" },
    { name: "K.MURALI NAYAK", photo: "/photos/murali.jpg", role: "Lead Developer" },
    { name: "SIVA PRASAD", photo: "/photos/siva.jpg", role: "Product Manager" },
  ];

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.title}>ABOUT US</h1>
        <p>
          Our platform is dedicated to providing high-quality online courses to learners worldwide. We aim to empower individuals by offering accessible and affordable education in various fields.
        </p>
        <h3>Our Goals</h3>
        <p>
          Our mission is to bridge the gap between learners and quality education. We strive to create a learning environment that is engaging, flexible, and tailored to individual needs.
        </p>
        <h3>Meet Our Team</h3>
        <div style={styles.teamContainer}>
          {teamMembers.map((member, index) => (
            <div key={index} style={styles.teamMember}>
              <img src={member.photo} alt={member.name} style={styles.photo} />
              <h4 style={styles.name}>{member.name}</h4>
              <p style={styles.role}>{member.role}</p>
            </div>
          ))}
        </div>
        <h3>Why Choose Us?</h3>
        <p>
          By choosing our platform, you gain access to:
        </p>
        <ul>
          <li>Expert tutors with real-world experience</li>
          <li>Industry-recognized certifications</li>
          <li>Flexible learning schedules</li>
          <li>A supportive learning community</li>
        </ul>
      </div>
    </div>
  );
};

const styles = {
  container: { 
    textAlign: "center", 
    padding: "20px", 
    minHeight: "100vh", 
    display: "flex", 
    flexDirection: "column", 
    justifyContent: "space-between" 
  },
  title: { 
    padding: "20px", 
    background: "blue", 
    color: "white", 
    borderRadius: "8px" 
  },
  content: { 
    marginTop: "20px", 
    background: "#fff", 
    padding: "20px", 
    borderRadius: "8px", 
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" 
  },
  teamContainer: { 
    display: "grid", 
    gridTemplateColumns: "repeat(3, 1fr)", 
    gap: "20px", 
    marginTop: "20px" 
  },
  teamMember: { 
    textAlign: "center" 
  },
  photo: { 
    width: "100px", 
    height: "100px", 
    borderRadius: "50%", 
    marginBottom: "10px", 
    objectFit: "cover", 
    border: "2px solid #ddd" 
  },
  name: { 
    fontSize: "1rem", 
    fontWeight: "bold", 
    marginBottom: "5px" 
  },
  role: { 
    fontSize: "0.9rem", 
    color: "#555" 
  },
};

export default About;