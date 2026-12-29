import React, { useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Resume from "@/components/sections/Resume";
// import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import { personalInfo } from "@/lib/constants";
import { assetUrl } from "@/lib/utils";

const Home: React.FC = () => {
  useEffect(() => {
    // Add smooth scrolling behavior when clicking on anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href')?.substring(1);
        if (targetId) {
          const targetElement = document.getElementById(targetId);
          if (targetElement) {
            window.scrollTo({
              top: targetElement.offsetTop,
              behavior: 'smooth'
            });
          }
        }
      });
    });
    
    // Add Font Awesome CDN
    const fontAwesomeLink = document.createElement('link');
    fontAwesomeLink.rel = 'stylesheet';
    fontAwesomeLink.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
    document.head.appendChild(fontAwesomeLink);
    
    // Add Google Fonts
    const googleFontsLink = document.createElement('link');
    googleFontsLink.rel = 'stylesheet';
    googleFontsLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Poppins:wght@400;500;600;700&family=Roboto+Mono:wght@400;500&display=swap';
    document.head.appendChild(googleFontsLink);
    
    // Add custom CSS
    const style = document.createElement('style');
    style.textContent = `
      html {
        scroll-behavior: smooth;
      }
      body {
        font-family: 'Inter', sans-serif;
      }
      h1, h2, h3, h4, h5, h6 {
        font-family: 'Poppins', sans-serif;
      }
      .font-mono {
        font-family: 'Roboto Mono', monospace;
      }
      .font-heading {
        font-family: 'Poppins', sans-serif;
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      // Cleanup font awesome and google fonts when component unmounts
      document.head.removeChild(fontAwesomeLink);
      document.head.removeChild(googleFontsLink);
      document.head.removeChild(style);
    };
  }, []);

  // Set document title
  useEffect(() => {
    document.title = `${personalInfo.name} | Professional Resume`;
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Resume />
        {/* <Projects /> */}
        <Contact />
      </main>
      <Footer />
      
      {/* Floating Download Button (Mobile) */}
      <div className="fixed bottom-6 right-6 md:hidden z-40">
        <a 
          href={assetUrl(personalInfo.resumeLink)} 
          className="bg-primary hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-colors flex items-center justify-center"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fas fa-download"></i>
        </a>
      </div>
    </div>
  );
};

export default Home;
