import React from "react";
import { education } from "@/lib/constants";
import { theme } from "@/lib/theme";
import { motion } from "framer-motion";

const EducationTimeline: React.FC = () => {
  return (
    <div className="mb-16">
      <h3 className="text-2xl font-heading font-semibold mb-8 text-neutral-800">Education</h3>

      {education.map((edu, index) => (
        <motion.div
          key={index}
          className="relative pl-14 pb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <div
            className="absolute left-0 top-1 text-white rounded-full w-10 h-10 flex items-center justify-center"
            style={{ backgroundColor: theme.eduDot }}
          >
            <i className={edu.icon}></i>
          </div>
          {index !== education.length - 1 && (
            <div className="absolute left-[1.45rem] top-[2.5rem] bottom-[-1.5rem] w-[2px] bg-[#dadce0]"></div>
          )}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
            <h4 className="text-xl font-heading font-semibold text-neutral-800">{edu.degree}</h4>
            <div className="flex items-center text-sm mt-1 md:mt-0">
              <span
                className="px-2 py-1 rounded-md mr-3"
                style={{ backgroundColor: theme.eduBadgeBg, color: theme.eduBadgeText }}
              >
                {edu.period}
              </span>
              <span className="text-neutral-500">{edu.institution}</span>
            </div>
          </div>
          <p className="text-neutral-600">{edu.description}</p>
        </motion.div>
      ))}
    </div>
  );
};

export default EducationTimeline;
