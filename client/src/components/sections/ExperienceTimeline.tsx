import React from "react";
import { experiences } from "@/lib/constants";
import { motion } from "framer-motion";

const ExperienceTimeline: React.FC = () => {
  return (
    <div className="mb-16">
      <h3 className="text-2xl font-heading font-semibold mb-8 text-neutral-800">Work Experience</h3>
      
      {experiences.map((experience, index) => (
        <motion.div 
          key={index}
          className="relative pl-14 pb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <div className="absolute left-0 top-1 bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center">
            <i className={experience.icon}></i>
          </div>
          {index !== experiences.length - 1 && (
            <div className="absolute left-[1.45rem] top-[2.5rem] bottom-[-1.5rem] w-[2px] bg-[#dadce0]"></div>
          )}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
            <h4 className="text-xl font-heading font-semibold text-neutral-800">{experience.title}</h4>
            <div className="flex items-center text-sm text-neutral-500 mt-1 md:mt-0">
              <span className="bg-blue-100 text-primary px-2 py-1 rounded-md mr-3">{experience.period}</span>
              <span>{experience.company}</span>
            </div>
          </div>
          <p className="text-neutral-600 mb-4">
            {experience.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {experience.skills.map((skill, skillIndex) => (
              <span key={skillIndex} className="bg-neutral-100 text-neutral-700 px-3 py-1 rounded-md text-sm font-mono">
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default ExperienceTimeline;
