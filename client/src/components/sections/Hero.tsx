import React from "react";
import { Button } from "@/components/ui/button";
import { personalInfo } from "@/lib/constants";
import { theme } from "@/lib/theme";
import { assetUrl } from "@/lib/utils";
import { motion } from "framer-motion";
import profileImage from "@/assets/profile.jpg";

const Hero: React.FC = () => {
  return (
    <section id="home" className="py-16 md:py-24" style={{ backgroundColor: theme.heroBg }}>
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 mb-10 md:mb-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-3 leading-tight text-neutral-800">
              {personalInfo.name}
            </h1>
            <h2 className="text-xl md:text-2xl font-heading font-semibold mb-6" style={{ color: theme.primary }}>
              {personalInfo.title}
            </h2>
            <p className="text-lg text-neutral-600 mb-6 leading-relaxed">
              {personalInfo.bio}
            </p>
            <div className="flex space-x-4">
              <a href="#contact">
                <Button
                  size="xl"
                  className="text-white"
                  style={{ backgroundColor: theme.primary }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = theme.primaryHover)}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = theme.primary)}
                >
                  Contact Me
                </Button>
              </a>
              <a href="#resume">
                <Button
                  size="xl"
                  variant="outline"
                  style={{ borderColor: theme.primary, color: theme.primary }}
                >
                  View Resume
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white shadow-xl">
            <img
              src={profileImage}
              alt={personalInfo.name}
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
