import React, { useEffect, useRef, useState } from "react";
import { frontendSkills, supportingSkills } from "@/lib/constants";
import { motion } from "framer-motion";

const SkillBar: React.FC<{ name: string; level: string; percentage: number; color: string; delay: number }> = ({ 
  name, level, percentage, color, delay 
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const skillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (skillRef.current) {
      observer.observe(skillRef.current);
    }

    return () => {
      if (skillRef.current) {
        observer.unobserve(skillRef.current);
      }
    };
  }, []);

  return (
    <div className="mb-4" ref={skillRef}>
      <div className="flex justify-between mb-1">
        <span className="font-medium text-neutral-700">{name}</span>
        <span className="text-sm text-neutral-500">{level}</span>
      </div>
      <div className="w-full bg-neutral-200 rounded-full h-2">
        <motion.div
          className={`${color} h-2 rounded-full`}
          initial={{ width: 0 }}
          animate={{ width: isVisible ? `${percentage}%` : 0 }}
          transition={{ duration: 1, delay: delay }}
        />
      </div>
    </div>
  );
};

const SkillsSection: React.FC = () => {
  return (
    <div>
      <h3 className="text-2xl font-heading font-semibold mb-8 text-neutral-800">Skills & Technologies</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h4 className="text-lg font-heading font-medium mb-6 text-neutral-700">Frontend Development</h4>
          
          {frontendSkills.map((skill, index) => (
            <SkillBar
              key={index}
              name={skill.name}
              level={skill.level}
              percentage={skill.percentage}
              color="bg-primary"
              delay={index * 0.1}
            />
          ))}
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h4 className="text-lg font-heading font-medium mb-6 text-neutral-700">Supporting Skills</h4>
          
          {supportingSkills.map((skill, index) => (
            <SkillBar
              key={index}
              name={skill.name}
              level={skill.level}
              percentage={skill.percentage}
              color="bg-[#34a853]"
              delay={index * 0.1}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default SkillsSection;
