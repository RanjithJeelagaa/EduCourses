import React from "react";

const Contact = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome to MERN Project</h1>
      <div style={styles.content}>
        <h2>Contact Us</h2>
        <p>This project is built using the MERN stack. Below are the useful sources:</p>
        <table style={styles.contactTable}>
          <tbody>
            <tr>
              <td style={styles.contactTableCell}><strong>Phone:</strong></td>
              <td style={styles.contactTableCell}><a href="tel:+1234567890">+1 234 567 890</a></td>
            </tr>
            <tr>
              <td style={styles.contactTableCell}><strong>Email:</strong></td>
              <td style={styles.contactTableCell}><a href="mailto:info@mernproject.com">info@mernproject.com</a></td>
            </tr>
            <tr>
              <td style={styles.contactTableCell}><strong>Instagram:</strong></td>
              <td style={styles.contactTableCell}><a href="https://instagram.com/mernproject" target="_blank" rel="noopener noreferrer">@mernproject</a></td>
            </tr>
            <tr>
              <td style={styles.contactTableCell}><strong>Facebook:</strong></td>
              <td style={styles.contactTableCell}><a href="https://facebook.com/mernproject" target="_blank" rel="noopener noreferrer">MERN Project</a></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

const styles = {
  container: { 
    textAlign: "center", 
    padding: "20px", 
    width: "100%", // Make the container span the full width
    minHeight: "100vh", // Ensure it covers the full height of the viewport
    background: "#f9f9f9" ,// Set a simple, neutral background
    marginTop: "60px"
  },
  title: { 
    padding: "20px", 
    color: "#333", // Neutral text color
    fontSize: "2.5rem", // Larger font size for the title
    fontWeight: "bold" 
  },
  content: { 
    margin: "0 auto", 
    maxWidth: "1200px", // Center the content and limit its width
    background: "#fff", 
    padding: "20px", 
    borderRadius: "8px", 
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" 
  },
  contactTable: { 
    width: "100%", // Make the table span the full width of the content
    margin: "20px 0", 
    borderCollapse: "collapse" 
  },
  contactTableCell: { 
    padding: "15px", 
    border: "1px solid #ddd", 
    textAlign: "left" // Align text to the left for better readability
  },
};

export default Contact;