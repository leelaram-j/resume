import React from "react";
import { personalInfo, contactInfo } from "@/lib/constants";

const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <h2 className="text-xl font-heading font-semibold mb-2">{personalInfo.name}</h2>
            <p className="text-neutral-400">{personalInfo.title}</p>
          </div>
          
          <div className="flex space-x-6 mb-6 md:mb-0">
            <a href="#home" className="text-neutral-400 hover:text-white transition-colors">Home</a>
            <a href="#resume" className="text-neutral-400 hover:text-white transition-colors">Resume</a>
            <a href="#projects" className="text-neutral-400 hover:text-white transition-colors">Projects</a>
            <a href="#contact" className="text-neutral-400 hover:text-white transition-colors">Contact</a>
          </div>
          
          <div>
            <div className="flex space-x-4">
              <a 
                href={contactInfo.socialLinks.linkedin} 
                className="text-neutral-400 hover:text-white transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a 
                href={contactInfo.socialLinks.github} 
                className="text-neutral-400 hover:text-white transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-github"></i>
              </a>
              <a 
                href={contactInfo.socialLinks.twitter} 
                className="text-neutral-400 hover:text-white transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a 
                href={contactInfo.socialLinks.instagram} 
                className="text-neutral-400 hover:text-white transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>
        </div>
        
        <hr className="border-neutral-700 my-8" />
        
        <div className="text-center text-neutral-400 text-sm">
          <p>&copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
