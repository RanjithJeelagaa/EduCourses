import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Home from "./pages/home";
import About from "./pages/about";
import Contact from "./pages/contact";
import Services from "./pages/services"; // Import the Services component
import Form from "./pages/form";
import Course from "./pages/course";

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} /> {/* Ensure Services is defined */}
        <Route path="/form" element={<Form />} />
        <Route path="/course/:courseName" element={<Course />} />
      </Routes>
    </Router>
  );
};

export default App;