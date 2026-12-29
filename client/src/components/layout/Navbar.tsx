import React, { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { personalInfo } from "@/lib/constants";
import { theme } from "@/lib/theme";
import { assetUrl } from "@/lib/utils";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const [activeSection, setActiveSection] = useState("home");

  const toggleMenu = () => setIsOpen(!isOpen);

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
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLink = (href: string, label: string, section: string) => (
    <a
      href={href}
      style={activeSection === section ? { borderBottom: `2px solid white` } : {}}
      className="font-medium text-neutral-200 hover:text-white transition-colors pb-[2px]"
    >
      {label}
    </a>
  );

  return (
    <header className="sticky top-0 z-50 shadow-md" style={{ backgroundColor: theme.navbar }}>
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="text-xl font-heading font-semibold text-white">
          <a href="#home">{personalInfo.name}</a>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-6">
          {navLink("#home", "Home", "home")}
          {navLink("#resume", "Resume", "resume")}
          {/* {navLink("#projects", "Projects", "projects")} */}
          {navLink("#contact", "Contact", "contact")}
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-neutral-200 focus:outline-none" onClick={toggleMenu}>
          <i className={`fas ${isOpen ? "fa-times" : "fa-bars"} text-xl`}></i>
        </button>

        {/* Resume Download Button (Desktop) */}
        <a
          href={assetUrl(personalInfo.resumeLink)}
          className="hidden md:block text-white py-2 px-4 rounded-md transition-colors shadow-sm"
          style={{ backgroundColor: theme.primary }}
          onMouseEnter={e => (e.currentTarget.style.backgroundColor = theme.primaryHover)}
          onMouseLeave={e => (e.currentTarget.style.backgroundColor = theme.primary)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fas fa-download mr-2"></i> Download CV
        </a>
      </nav>

      {/* Mobile Navigation Menu */}
      <div className={`${isOpen ? "block" : "hidden"} md:hidden pb-4 px-4`} style={{ backgroundColor: theme.navbar }}>
        <div className="flex flex-col space-y-3">
          <a href="#home" className="font-medium py-2 text-neutral-200 hover:text-white transition-colors" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#resume" className="font-medium py-2 text-neutral-200 hover:text-white transition-colors" onClick={() => setIsOpen(false)}>Resume</a>
          {/* <a href="#projects" className="font-medium py-2 text-neutral-200 hover:text-white transition-colors" onClick={() => setIsOpen(false)}>Projects</a> */}
          <a href="#contact" className="font-medium py-2 text-neutral-200 hover:text-white transition-colors" onClick={() => setIsOpen(false)}>Contact</a>
          <a
            href={assetUrl(personalInfo.resumeLink)}
            className="text-white py-2 px-4 rounded-md transition-colors text-center shadow-sm mt-2"
            style={{ backgroundColor: theme.primary }}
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
