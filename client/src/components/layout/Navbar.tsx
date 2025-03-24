import React, { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { personalInfo } from "@/lib/constants";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const [activeSection, setActiveSection] = useState("home");

  // Toggle mobile menu
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Update active section based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section[id]");
      
      let currentSection = "home";
      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        if (window.scrollY > sectionTop && window.scrollY <= sectionTop + sectionHeight) {
          currentSection = section.getAttribute("id") || "home";
        }
      });
      
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="text-xl font-heading font-semibold text-primary">
          <a href="#home">{personalInfo.name}</a>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-6">
          <a 
            href="#home" 
            className={`font-medium hover:text-primary transition-colors ${activeSection === "home" ? "relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-primary" : ""}`}
          >
            Home
          </a>
          <a 
            href="#resume" 
            className={`font-medium hover:text-primary transition-colors ${activeSection === "resume" ? "relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-primary" : ""}`}
          >
            Resume
          </a>
          <a 
            href="#projects" 
            className={`font-medium hover:text-primary transition-colors ${activeSection === "projects" ? "relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-primary" : ""}`}
          >
            Projects
          </a>
          <a 
            href="#contact" 
            className={`font-medium hover:text-primary transition-colors ${activeSection === "contact" ? "relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-primary" : ""}`}
          >
            Contact
          </a>
        </div>
        
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-neutral-700 focus:outline-none" 
          onClick={toggleMenu}
        >
          <i className={`fas ${isOpen ? "fa-times" : "fa-bars"} text-xl`}></i>
        </button>
        
        {/* Resume Download Button (Desktop) */}
        <a 
          href={personalInfo.resumeLink} 
          className="hidden md:block bg-primary hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors shadow-sm"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fas fa-download mr-2"></i> Download CV
        </a>
      </nav>
      
      {/* Mobile Navigation Menu */}
      <div className={`${isOpen ? "block" : "hidden"} md:hidden bg-white pb-4 px-4`}>
        <div className="flex flex-col space-y-3">
          <a 
            href="#home" 
            className="font-medium py-2 hover:text-primary transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Home
          </a>
          <a 
            href="#resume" 
            className="font-medium py-2 hover:text-primary transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Resume
          </a>
          <a 
            href="#projects" 
            className="font-medium py-2 hover:text-primary transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Projects
          </a>
          <a 
            href="#contact" 
            className="font-medium py-2 hover:text-primary transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </a>
          <a 
            href={personalInfo.resumeLink} 
            className="bg-primary hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors text-center shadow-sm mt-2"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fas fa-download mr-2"></i> Download CV
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
