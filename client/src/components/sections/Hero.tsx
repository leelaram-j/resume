import React from "react";
import { Button } from "@/components/ui/button";
import { personalInfo } from "@/lib/constants";
import { motion } from "framer-motion";

const Hero: React.FC = () => {
  return (
    <section id="home" className="py-16 md:py-24 bg-[#f6f9fe]">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 mb-10 md:mb-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-3 py-1 bg-blue-100 text-primary rounded-full text-sm font-medium mb-4">
              {personalInfo.title}
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 leading-tight text-neutral-800">
              {personalInfo.name}
            </h1>
            <p className="text-lg text-neutral-600 mb-6 leading-relaxed">
              {personalInfo.bio}
            </p>
            <div className="flex space-x-4">
              <a href="#contact">
                <Button variant="primary" size="xl">
                  Contact Me
                </Button>
              </a>
              <a href="#resume">
                <Button variant="primaryOutline" size="xl">
                  View Resume
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white shadow-xl">
            <img 
              src={personalInfo.profileImage} 
              alt={personalInfo.name} 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
