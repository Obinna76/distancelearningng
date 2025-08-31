import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Sponsorship from "./pages/Sponsorship";
import Contact from "./pages/Contact";
import PolytechnicList from "./pages/PolytechnicList";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="pt-16"> 
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/sponsors" element={<Sponsorship />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/polytechnics" element={<PolytechnicList />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
