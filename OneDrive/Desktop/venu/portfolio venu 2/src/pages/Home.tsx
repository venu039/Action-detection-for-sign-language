import React, { useEffect, useRef } from 'react';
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
    <div className="min-h-screen bg-white">
      <div className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 pt-20">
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
            className="hero-title text-4xl md:text-6xl lg:text-7xl font-bold mb-4 tracking-tight text-black"
          >
            K LIKITHA
          </h1>
          <h2 className="hero-subtitle text-xl md:text-2xl font-medium mb-8 text-gray-700">
            Software Developer
          </h2>
          <p className="hero-description max-w-2xl mx-auto text-gray-700 mb-12 text-lg">
            Crafting robust and scalable applications with modern technologies and creative solutions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              to="/about"
              className="inline-flex items-center justify-center px-8 py-4 border border-black text-black bg-transparent hover:bg-black hover:text-white transition-all duration-300 transform hover:scale-105"
            >
              Learn More About Me
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center justify-center px-8 py-4 border border-gray-400 text-gray-700 bg-transparent hover:bg-gray-800 hover:text-white transition-all duration-300 transform hover:scale-105"
            >
              View My Projects
            </Link>
          </div>

          <div className="flex justify-center">
            <div className="avatar-container relative w-64 h-64 md:w-80 md:h-80 floating">
              <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-gray-400">
                <img
                  src="/lilly-gadu-lii.jpg"
                  alt="Profile"
                  className="w-full h-full object-cover transition-all duration-500"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 scroll-indicator">
          <div className="w-6 h-10 rounded-full border-2 border-gray-700 flex justify-center p-1">
            <div className="w-1 h-3 bg-gray-700 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;