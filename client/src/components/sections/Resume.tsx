import React from "react";
import ExperienceTimeline from "./ExperienceTimeline";
import EducationTimeline from "./EducationTimeline";
import SkillsSection from "./SkillsSection";

const Resume: React.FC = () => {
  return (
    <section id="resume" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-heading font-bold text-neutral-800 mb-4">
            Professional Experience
          </h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            A timeline of my professional journey and educational background.
          </p>
        </div>

        <ExperienceTimeline />
        <EducationTimeline />
        <SkillsSection />
      </div>
    </section>
  );
};

export default Resume;
