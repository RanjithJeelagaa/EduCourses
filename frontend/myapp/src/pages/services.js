import React, { useState } from "react";

const Services = () => {
  const [filter, setFilter] = useState("All");

  // Generate 50 sample courses
  const courses = [
    { name: "Web Development", category: "Tech", description: "Learn HTML, CSS, JavaScript, and modern frameworks like React and Node.js.", duration:"12" },
    { name: "Data Science", category: "Tech", description: "Master Python, machine learning, and data visualization techniques." , duration:"10" },
    { name: "UI/UX Design", category: "Tech", description: "Design stunning user interfaces and improve user experiences.", duration:"8" },
    { name: "Digital Marketing", category: "Market", description: "Learn SEO, social media marketing, and content strategy." , duration:"6" },
    { name: "Stock Market", category: "Market", description: "Understand stock trading, investment strategies, and financial markets." , duration:"8" },
    { name: "Stock Market", category: "Market", description: "Understand stock trading, investment strategies, and financial markets." , duration:"10" },
    { name: "AI and ML", category: "Tech", description: "Dive into artificial intelligence and machine learning concepts and applications." , duration:"12" },
    { name: "Cloud Computing", category: "Tech", description: "Learn cloud platforms like AWS, Azure, and Google Cloud.", duration:"10" },
    { name: "Business Analytics", category: "Market", description: "Analyze business data to make informed decisions.", duration:"8" },
    { name: "Cybersecurity", category: "Tech", description: "Learn to protect systems and networks from cyber threats.", duration:"10" },
    { name: "Blockchain", category: "Tech", description: "Understand blockchain technology and its applications.", duration:"8" },
    { name: "Graphic Design", category: "Creative", description: "Learn to create stunning visuals and designs.", duration:"6" },
    { name: "Photography", category: "Creative", description: "Master the art of photography and photo editing.", duration:"8" },
    { name: "Video Production", category: "Creative", description: "Learn video production techniques and tools.", duration:"10" },
    { name: "Video Editing", category: "Creative", description: "Learn video editing techniques and tools." ,duration:"8" },
    { name: "Social Media Management", category: "Market", description: "Manage and grow social media accounts effectively.", duration:"6" },
    { name: "Game Development", category: "Tech", description: "Create games using Unity, Unreal Engine, and more." ,duration:"12" },
    { name: "Mobile App Development", category: "Tech", description: "Build mobile apps for Android and iOS platforms.", duration:"10" },
    { name: "E-commerce", category: "Market", description: "Learn to build and manage online stores.", duration:"8" },
    { name: "Content Writing", category: "Creative", description: "Master the art of writing engaging content.", duration:"15" },
    { name: "Public Speaking", category: "Personal Development", description: "Improve your public speaking and presentation skills.", duration:"10" },
    { name: "Leadership", category: "Personal Development", description: "Learn leadership skills to manage teams effectively.",duration:"8" },
    { name: "Financial Planning", category: "Market", description: "Understand personal finance and investment strategies.", duration:"10" },
    { name: "Machine Learning", category: "Tech", description: "Dive deeper into machine learning algorithms and techniques." , duration:"12" },
    { name: "Big Data", category: "Tech", description: "Learn to process and analyze large datasets.", duration:"10" },
    { name: "Ethical Hacking", category: "Tech", description: "Learn penetration testing and ethical hacking techniques.", duration:"8" },
    { name: "Robotics", category: "Tech", description: "Understand robotics and automation systems.", duration:"10" },
    { name: "Interior Design", category: "Creative", description: "Learn to design beautiful and functional interiors.", duration:"8" },
    { name: "Fashion Design", category: "Creative", description: "Master the art of fashion and clothing design.", duration:"10" },
    { name: "Music Production", category: "Creative", description: "Learn to produce and edit music tracks.", duration:"12" },
    { name: "Fitness Training", category: "Health", description: "Become a certified fitness trainer.", duration:"10" },
    { name: "Yoga", category: "Health", description: "Learn yoga techniques for physical and mental well-being.", duration:"8" },
    { name: "Nutrition", category: "Health", description: "Understand nutrition and diet planning.", duration:"10" },
    { name: "Cooking", category: "Creative", description: "Learn to cook delicious meals and cuisines.",  duration:"8" },
    { name: "Language Learning", category: "Personal Development", description: "Master new languages like Spanish, French, and more.", duration:"10" },
    { name: "Artificial Intelligence", category: "Tech", description: "Explore AI concepts and applications.",  duration:"12" },
    { name: "DevOps", category: "Tech", description: "Learn DevOps practices and tools like Docker and Kubernetes.", duration:"10" },
    { name: "Augmented Reality", category: "Tech", description: "Understand AR development and applications.", duration:"8" },
    { name: "Virtual Reality", category: "Tech", description: "Learn VR development and immersive experiences.",  duration:"10" },
    { name: "Digital Art", category: "Creative", description: "Create stunning digital artwork and illustrations.", duration:"8" },
    { name: "SEO", category: "Market", description: "Master search engine optimization techniques.",  duration:"10" },
    { name: "Social Media Marketing", category: "Market", description: "Learn to market effectively on social media platforms.", duration:"8" },
    { name: "Affiliate Marketing", category: "Market", description: "Understand affiliate marketing strategies.", duration:"10" },
    { name: "Email Marketing", category: "Market", description: "Learn effective email marketing techniques.", duration:"8" },
    { name: "Sales", category: "Market", description: "Learn sales techniques and strategies.", duration:"10" },
    { name: "Negotiation", category: "Personal Development", description: "Improve negotiation skills for personal and professional success.", duration:"8" },
    { name: "Customer Service", category: "Market", description: "Improve customer service and support skills.", duration:"10" },
    { name: "Time Management", category: "Personal Development", description: "Learn to manage time effectively for productivity.", duration:"8" },
    { name: "Project Management", category: "Personal Development", description: "Learn to manage projects effectively.", duration:"10" },
    { name: "Critical Thinking", category: "Personal Development", description: "Enhance critical thinking and problem-solving skills.", duration:"8" },
    { name: "Entrepreneurship", category: "Personal Development", description: "Understand how to start and grow a business.", duration:"10" },
    { name: "Public Relations", category: "Market", description: "Learn public relations strategies and techniques.", duration:"8" },
    { name: "Data Visualization", category: "Tech", description: "Learn to create insightful data visualizations.", duration:"10" },
    { name: "Web Design", category: "Creative", description: "Learn web design principles and tools.", duration:"8" },
    { name: "3D Modeling", category: "Creative", description: "Master 3D modeling and animation techniques.", duration:"10" },
    { name: "Content Marketing", category: "Market", description: "Learn to create and distribute valuable content.", duration:"8" },
    { name: "Photography Editing", category: "Creative", description: "Learn advanced photo editing techniques.", duration:"10" },
    { name: "Podcasting", category: "Creative", description: "Learn to create and edit podcasts.", duration:"8" },
    { name: "Cloud Security", category: "Tech", description: "Understand cloud security principles and practices.", duration:"10" },
    { name: "Data Science with R", category: "Tech", description: "Learn data science using R programming.", duration:"8" },
    { name: "Quantum Computing", category: "Tech", description: "Explore the basics of quantum computing.", duration:"10" },
    { name: "Digital Marketing Analytics", category: "Market", description: "Learn to analyze digital marketing campaigns.", duration:"8" },
    { name: "User Experience Research", category: "Creative", description: "Understand user experience research methods.", duration:"10" },
    { name: "Creative Writing", category: "Creative", description: "Master the art of creative writing.", duration:"8" },
    { name: "Financial Analysis", category: "Market", description: "Learn financial analysis techniques.", duration:"10" },
    { name: "Investment Strategies", category: "Market", description: "Understand various investment strategies.", duration:"8" },
    { name: "Personal Branding", category: "Personal Development", description: "Learn to build and manage your personal brand.", duration:"10" },
    { name: "Mindfulness and Meditation", category: "Health", description: "Practice mindfulness and meditation techniques.", duration:"8" },
    { name: "Stress Management", category: "Health", description: "Learn stress management techniques.", duration:"10" },
    { name: "Nutrition for Health Professionals", category: "Health", description: "Understand nutrition principles for health professionals.", duration:"8" },
  ];

  const filteredCourses = filter === "All" ? courses : courses.filter(course => course.category === filter);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Our Courses</h1>

      {/* Filter Buttons */}
      <div style={styles.filterContainer}>
        <button style={styles.filterButton} onClick={() => setFilter("All")}>All</button>
        <button style={styles.filterButton} onClick={() => setFilter("Tech")}>Tech</button>
        <button style={styles.filterButton} onClick={() => setFilter("Market")}>Market</button>
        <button style={styles.filterButton} onClick={() => setFilter("Creative")}>Creative</button>
        <button style={styles.filterButton} onClick={() => setFilter("Health")}>Health</button>
        <button style={styles.filterButton} onClick={() => setFilter("Personal Development")}>Personal Development</button>
      </div>

      {/* Course Cards */}
      <div style={styles.coursesContainer}>
        {filteredCourses.map((course, index) => (
          <div key={index} style={styles.courseCard}>
            <h4 style={styles.courseName}>{course.name}</h4>
            <p>{course.description}</p>
            <p><strong>Duration:</strong> {course.duration}</p>
            <button style={styles.detailsButton}>Details</button>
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
    minHeight: "100vh" 
  },
  title: { 
    fontSize: "2.5rem", 
    color: "#333", 
    marginBottom: "20px" 
  },
  filterContainer: { 
    marginBottom: "20px" 
  },
  filterButton: { 
    padding: "10px 15px", 
    margin: "0 10px", 
    background: "#2575fc", 
    color: "#fff", 
    border: "none", 
    borderRadius: "4px", 
    cursor: "pointer", 
    transition: "background 0.3s ease" 
  },
  coursesContainer: { 
    display: "grid", 
    gridTemplateColumns: "repeat(3, 1fr)", 
    gap: "20px", 
    width: "100%", 
    maxWidth: "1200px", 
    margin: "0 auto" 
  },
  courseCard: { 
    background: "#fff", 
    padding: "15px", 
    borderRadius: "8px", 
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)", 
    textAlign: "left" 
  },
  courseName: { 
    background: "#2575fc", 
    color: "#fff", 
    padding: "5px 10px", 
    borderRadius: "4px", 
    display: "inline-block", 
    marginBottom: "10px" 
  },
  detailsButton: { 
    padding: "10px 15px", 
    background: "#6a11cb", 
    color: "#fff", 
    border: "none", 
    borderRadius: "4px", 
    cursor: "pointer", 
    marginTop: "10px", 
    transition: "background 0.3s ease" 
  },
};

export default Services;