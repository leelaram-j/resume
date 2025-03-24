import React from "react";
import { projects } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-16 bg-neutral-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-heading font-bold text-neutral-800 mb-4">My Projects</h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">A selection of my recent work and personal projects.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              className="bg-white rounded-lg shadow-[0_1px_3px_0_rgba(60,64,67,0.05),0_4px_8px_3px_rgba(60,64,67,0.05)] hover:shadow-[0_2px_6px_2px_rgba(60,64,67,0.15)] transition-shadow duration-300 overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-heading font-semibold text-xl mb-2 text-neutral-800">{project.title}</h3>
                <p className="text-neutral-600 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="bg-neutral-100 text-neutral-700 px-2 py-1 rounded text-xs font-mono">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex justify-between">
                  <a href={project.detailsLink} className="text-primary hover:text-blue-700 font-medium flex items-center transition-colors">
                    View Details <i className="fas fa-arrow-right ml-2"></i>
                  </a>
                  <a href={project.githubLink} className="text-neutral-600 hover:text-neutral-800 transition-colors" target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-github text-xl"></i>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a href="#">
            <Button variant="outline" className="bg-white border border-primary text-primary hover:bg-blue-50 transition-colors">
              View All Projects <i className="fas fa-chevron-right ml-2"></i>
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
