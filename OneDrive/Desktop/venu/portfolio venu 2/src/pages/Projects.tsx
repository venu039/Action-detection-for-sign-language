import React from 'react';
import { Github } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  githubLink?: string;
}

const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      id: 1,
      title: "Face Detection and Recognition for Attendance",
      description: "An automated attendance system using facial recognition technology to track and record attendance efficiently.",
      image: "/atd.jpeg",
      tags: ["Computer Vision", "AI/ML", "Python", "OpenCV"],
    },
    {
      id: 2,
      title: "OTP Verification",
      description: "A secure one-time password verification system for enhanced authentication and user security.",
      image: "/otp.jpg",
      tags: ["Security", "Authentication", "Node.js", "API"],
    },
    {
      id: 3,
      title: "Fees Management System",
      description: "A comprehensive system for managing educational institution fees, payments, and financial records.",
      image: "/fms.jpeg",
      tags: ["Management", "Database", "Web App", "Finance"],
    },
    {
      id: 4,
      title: "Racism Detection",
      description: "An AI-powered system to detect and analyze racist content in text and social media posts.",
      image: "/rcsm.jpeg",
      tags: ["AI/ML", "NLP", "Social Media", "Ethics"],
    },
  ];

  return (
    <div className="min-h-screen bg-white text-black pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 slide-in-from-left">My Projects</h1>
          <p className="text-gray-700 max-w-2xl mx-auto">
            A showcase of my recent work, personal projects, and experiments. Each project represents
            different skills and challenges I've tackled.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`bg-gray-100 rounded-lg overflow-hidden border border-gray-400 transform transition-all duration-500 hover:scale-105 hover:-translate-y-2 hover:shadow-2xl fade-in-up`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-all duration-500 hover:scale-110"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-black">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="text-xs bg-gray-200 text-gray-700 px-3 py-1 rounded-full border border-gray-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between">
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      className="flex items-center text-sm text-gray-700 hover:text-black transition-all duration-300 hover:underline"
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
        <div className="mt-20 text-center fade-in-up">
          <h2 className="text-3xl font-bold mb-4">Have a Project in Mind?</h2>
          <p className="text-gray-700 mb-8 max-w-2xl mx-auto">
            I'm always looking for new and exciting projects to work on. Let's discuss your ideas and
            bring them to life!
          </p>
          <a
            href="mailto:likithakolluri2@gmail.com"
            className="inline-flex items-center justify-center px-8 py-4 border border-black text-black bg-transparent hover:bg-black hover:text-white transition-all duration-300 transform hover:scale-105"
          >
            Contact Me
          </a>
        </div>
      </div>
    </div>
  );
};

export default Projects;
