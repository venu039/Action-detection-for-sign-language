import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const textRef = useRef<HTMLHeadingElement>(null);
  
  useEffect(() => {
    const interval = setInterval(() => {
      if (textRef.current) {
        textRef.current.classList.add('flicker');
        
        setTimeout(() => {
          if (textRef.current) {
            textRef.current.classList.remove('flicker');
          }
        }, 200);
      }
    }, 4000);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div className="min-h-screen bg-black">
      <div className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6">
        <div className="particles">
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
        </div>

        <div className="z-10 text-center">
          <h1
            ref={textRef}
            className="hero-title text-4xl md:text-6xl lg:text-7xl font-bold mb-4 tracking-tight text-white"
          >
            LIKITHA
          </h1>
          <h2 className="hero-subtitle text-xl md:text-2xl font-medium mb-8 text-gray-300">
            Software Developer
          </h2>
          <p className="hero-description max-w-2xl mx-auto text-gray-300 mb-12 text-lg">
            Crafting robust and scalable applications with modern technologies and creative solutions.
          </p>

        </div>

        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 scroll-indicator">
          <div className="w-6 h-10 rounded-full border-2 border-gray-300 flex justify-center p-1">
            <div className="w-1 h-3 bg-gray-300 rounded-full"></div>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 about-card">
            <h2 className="section-title text-3xl md:text-4xl font-bold mb-6 text-white">About Me</h2>
            <p className="about-text text-gray-300 mb-4">
              Hi there! I'm Kolluri Likitha, a passionate software developer with expertise in building
              modern web applications and scalable solutions.
            </p>
            <p className="about-text text-gray-300 mb-4">
              My journey in software development started 5 years ago, and since then I've been constantly learning and expanding
              my skillset to stay on top of the latest technologies and development practices.
            </p>
            <p className="about-text text-gray-300 mb-6">
              When I'm not coding, you can find me exploring new technologies, experimenting with creative
              projects, or enjoying the outdoors.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="skill-card bg-gray-800 p-4 rounded-lg border border-gray-600">
                <h3 className="text-lg font-medium mb-2 text-white">Core</h3>
                <p className="text-gray-300">JavaScript, TypeScript, Node.js</p>
              </div>
              <div className="skill-card bg-gray-800 p-4 rounded-lg border border-gray-600">
                <h3 className="text-lg font-medium mb-2 text-white">Frontend</h3>
                <p className="text-gray-300">React, Next.js, HTML/CSS</p>
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2 flex justify-center">
            <div className="avatar-container relative w-64 h-64 md:w-80 md:h-80 floating">
              <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-gray-600">
                <div className="w-full h-full bg-gray-700 rounded-full flex items-center justify-center">
                  <span className="text-6xl text-white">KL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <h2 className="section-title text-3xl md:text-4xl font-bold mb-12 text-center text-white">My Skills</h2>

        <div className="skills-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[
            "React", "JavaScript", "TypeScript", "CSS",
            "HTML", "Node.js", "Next.js"
          ].map((skill, index) => (
            <div
              key={index}
              className={`skill-item skill-hover bg-gray-800 p-6 rounded-lg border border-gray-600 text-center`}
              style={{ '--i': index } as React.CSSProperties}
            >
              <p className="font-medium text-gray-300 hover:text-white transition-all duration-300">
                {skill}
              </p>
            </div>
          ))}
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="contact-card bg-gray-800 rounded-2xl p-8 md:p-12 border border-gray-600">
          <div className="text-center">
            <h2 className="section-title text-3xl md:text-4xl font-bold mb-6 text-white">Let's Work Together</h2>
            <p className="about-text text-gray-300 mb-8 max-w-2xl mx-auto">
              Have a project in mind or just want to connect? I'm always open to discussing new projects,
              creative ideas or opportunities to be part of your vision.
            </p>
            <a
              href="mailto:likithakolluri2@gmail.com"
              className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-md text-black bg-white hover:bg-gray-200 transition-all duration-300 transform hover:scale-105"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;