import React from "react";
import { experiences } from "@/lib/constants";
import { theme } from "@/lib/theme";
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
          <div
            className="absolute left-0 top-1 text-white rounded-full w-10 h-10 flex items-center justify-center"
            style={{ backgroundColor: theme.primary }}
          >
            <i className={experience.icon}></i>
          </div>
          {index !== experiences.length - 1 && (
            <div className="absolute left-[1.45rem] top-[2.5rem] bottom-[-1.5rem] w-[2px] bg-[#dadce0]"></div>
          )}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
            <h4 className="text-xl font-heading font-semibold text-neutral-800">{experience.title}</h4>
            <div className="flex items-center text-sm mt-1 md:mt-0">
              <span
                className="px-2 py-1 rounded-md mr-3"
                style={{ backgroundColor: theme.primaryLight, color: theme.primaryLightText }}
              >
                {experience.period}
              </span>
            </div>
          </div>
          <p className="text-lg font-heading font-bold text-neutral-700 mb-3">{experience.company}</p>
          <ul className="list-none mb-4 space-y-2">
            {experience.description.map((point, i) => (
              <li key={i} className="flex items-start gap-2 text-neutral-600">
                <span className="mt-[6px] w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: theme.primary }}></span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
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
