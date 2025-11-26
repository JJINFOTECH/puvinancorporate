'use client';

import { useState, useRef, useEffect } from "react";
import AboutUs from "@/app/component/Homepage/AboutUs";
import BannerCarousel from "@/app/component/Homepage/Banner";
import GetInTouch from "@/app/component/Homepage/GetInTouch";
import Product from "@/app/component/Homepage/Product";
import ServicesSection from "@/app/component/Homepage/ServiceSection";
import Footer from "@/app/Footer";
import Navbar from "@/app/Navbar";

export default function Homepage() {
  const [activeSection, setActiveSection] = useState("home");
  const [showScrollArrow, setShowScrollArrow] = useState(false);

  const sections = {
    home: useRef(null),
    about: useRef(null),
    services: useRef(null),
    products: useRef(null),
    careers: useRef(null),
  };

const handleNavClick = (sectionId) => {
  const sectionRef = sections[sectionId];
  if (sectionRef && sectionRef.current) {
    setActiveSection(sectionId);
    sectionRef.current.scrollIntoView({ behavior: "smooth" });
  }
};


  const handleScroll = () => {
    if (window.scrollY > 200) {
      setShowScrollArrow(true);
    } else {
      setShowScrollArrow(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar onNavClick={handleNavClick} activeSection={activeSection} />
      <div ref={sections.home}>
        <BannerCarousel />
      </div>
      <div ref={sections.about}>
        <AboutUs />
      </div>
      <div ref={sections.services}>
        <ServicesSection />
      </div>
      <div ref={sections.products}>
        <Product />
      </div>
      <div ref={sections.careers}>
        <GetInTouch />
      </div>
      <Footer />

      {showScrollArrow && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-all"
          aria-label="Scroll to top"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
          </svg>
        </button>
      )}
    </div>
  );
}
