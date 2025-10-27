import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  demoLink?: string;
  githubLink?: string;
}

const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      id: 1,
      title: "Graphical Password Authentication",
      description: "A secure authentication system using graphical passwords instead of text-based passwords.",
      image: "/gpa.jpg",
      tags: ["Authentication", "Security", "React", "Web"],
      demoLink: "https://graphical-password-authentication-three.vercel.app",
    },
    {
      id: 2,
      title: "Typing Speed Test",
      description: "An interactive web application to test and improve typing speed and accuracy.",
      image: "/tps.jpg",
      tags: ["Typing", "Test", "JavaScript", "Web"],
      demoLink: "https://project-11mtbg356-nvenuf0-gmailcoms-projects.vercel.app",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 neon-text-blue">My Projects</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            A showcase of my recent work, personal projects, and experiments. Each project represents 
            different skills and challenges I've tackled.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div 
              key={project.id}
              className="bg-black/50 rounded-lg overflow-hidden border border-purple-500/20 transform transition-all duration-300 hover:neon-box-blue hover:-translate-y-2"
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-all duration-500 hover:scale-110"
                />
              </div>
              
              <div className="p-6">
            <h3 className="text-xl font-bold mb-2 neon-text-blue">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, index) => (
                    <span 
                      key={index}
                      className="text-xs bg-purple-900/30 text-purple-300 px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex justify-between">
                  {project.demoLink && (
                    <a 
                      href={project.demoLink}
                      className="flex items-center text-sm text-gray-300 hover:neon-text-blue transition-all duration-300"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-4 w-4 mr-1" />
                      Live Demo
                    </a>
                  )}
                  
                  {project.githubLink && (
                    <a 
                      href={project.githubLink}
                      className="flex items-center text-sm text-gray-300 hover:neon-text-blue transition-all duration-300"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-4 w-4 mr-1" />
                      View Code
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Contact Section */}
        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold mb-4 neon-text-blue">Have a Project in Mind?</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            I'm always looking for new and exciting projects to work on. Let's discuss your ideas and 
            bring them to life!
          </p>
          <a 
            href="mailto:nvenu039@gmail.com"
            className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-md text-black bg-blue-400 hover:bg-blue-300 neon-box-blue transition-all duration-300"
          >
            Contact Me
          </a>
        </div>
      </div>
    </div>
  );
};

export default Projects;