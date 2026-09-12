import React from "react"; // Import React
import { Link } from "react-router-dom"; // Import Link

const Home = () => {
  const courses = [
    { name: "Web Development", description: "Learn HTML, CSS, JavaScript, and modern frameworks like React and Node.js.", duration: "12 Weeks" },
    { name: "Data Science", description: "Master Python, machine learning, and data visualization techniques.", duration: "10 Weeks" },
    { name: "UI/UX Design", description: "Design stunning user interfaces and improve user experiences.", duration: "8 Weeks" },
    { name: "Digital Marketing", description: "Learn SEO, social media marketing, and content strategy.", duration: "6 Weeks" },
    { name: "Stock Market", description: "Understand stock trading, investment strategies, and financial markets.", duration: "8 Weeks" },
    { name: "AI and ML", description: "Dive into artificial intelligence and machine learning concepts and applications.", duration: "12 Weeks" },
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome to EduCourses</h1>
      <div style={styles.coursesContainer}>
        {courses.map((course, index) => (
          <div key={index} style={styles.courseCard}>
            <h4>{course.name}</h4>
            <p>{course.description}</p>
            <p><strong>Duration:</strong> {course.duration}</p>
            <Link to={`/course/${course.name}`} style={styles.courseButton}>
              Know More
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: { 
    textAlign: "center", 
    padding: "20px", 
    background: "#f9f9f9", 
    height: "100vh", // Cover the entire screen
    display: "flex", 
    flexDirection: "column", 
    justifyContent: "center", 
    alignItems: "center" 
  },
  title: { 
    fontSize: "2.5rem", 
    color: "#333", 
    marginBottom: "20px" 
  },
  coursesContainer: { 
    display: "grid", // Use grid layout
    gridTemplateColumns: "repeat(3, 1fr)", // Three cards in a row
    gap: "20px", // Space between cards
    width: "100%", 
    maxWidth: "1200px", // Limit the width of the grid
    margin: "0 auto" 
  },
  courseCard: { 
    background: "#fff", 
    padding: "15px", 
    borderRadius: "8px", 
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)", 
    textAlign: "left", 
    transition: "transform 0.3s ease, box-shadow 0.3s ease", 
    cursor: "pointer" 
  },
  courseButton: { 
    display: "inline-block", 
    padding: "10px 15px", 
    background: "#2575fc", 
    color: "#fff", 
    border: "none", 
    borderRadius: "4px", 
    textDecoration: "none", 
    textAlign: "center", 
    cursor: "pointer", 
    marginTop: "10px", 
    transition: "background 0.3s ease" 
  },
};

export default Home;