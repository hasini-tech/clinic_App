import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// ✅ Correct import paths
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Pricing from "./components/Pricing.jsx";
import Footer from "./components/Footer.jsx";
import EnquiryForm from "./components/EnquiryForm.jsx";
import ContactSection from "./components/ContactSection.jsx";
import AboutUs from "./components/AboutUs.jsx";

// --- MAIN HOME PAGE ---
const HomePage = () => (
  <>
    <Hero />
    <Pricing />
    <ContactSection />
  </>
);

function App() {
  return (
    <Router>
      <div>
        <Header />
        <main>
          <Routes>
            {/* Home page */}
            <Route path="/" element={<HomePage />} />

            {/* Enquiry Form page */}
            <Route path="/enquiry-form" element={<EnquiryForm />} />

            {/* About page */}
            <Route path="/about" element={<AboutUs />} />

            {/* Services page */}
            <Route path="/services" element={<HomePage />} />

            {/* Contact page */}
            <Route path="/contact" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;