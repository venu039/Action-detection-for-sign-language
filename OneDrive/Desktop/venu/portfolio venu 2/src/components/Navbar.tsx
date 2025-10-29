  import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="fixed w-full top-0 z-50 bg-transparent hover:bg-white/10 backdrop-blur-md border-b border-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link
              to="/"
              className="text-2xl font-bold tracking-wider text-black transition-all duration-300"
            >
              K LIKITHA
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              <Link
                to="/"
                className={`${location.pathname === '/' ? 'text-black' : 'text-gray-700 hover:text-black'} px-3 py-2 text-sm font-medium transition-all duration-300`}
              >
                HOME
              </Link>

              <Link
                to="/about"
                className={`${location.pathname === '/about' ? 'text-black' : 'text-gray-700 hover:text-black'} px-3 py-2 text-sm font-medium transition-all duration-300`}
              >
                ABOUT
              </Link>

              <Link
                to="/projects"
                className={`${location.pathname === '/projects' ? 'text-black' : 'text-gray-700 hover:text-black'} px-3 py-2 text-sm font-medium transition-all duration-300`}
              >
                PROJECTS
              </Link>
            </div>
          </div>
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-black p-2 transition-all duration-300"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden ${isOpen ? 'block' : 'hidden'}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white/90 backdrop-blur-md">
          <Link
            to="/"
            className={`${location.pathname === '/' ? 'text-black' : 'text-gray-700 hover:text-black'} block px-3 py-4 text-base font-medium transition-all duration-300 border-b border-gray-400`}
            onClick={() => setIsOpen(false)}
          >
            HOME
          </Link>
          <Link
            to="/about"
            className={`${location.pathname === '/about' ? 'text-black' : 'text-gray-700 hover:text-black'} block px-3 py-4 text-base font-medium transition-all duration-300 border-b border-gray-400`}
            onClick={() => setIsOpen(false)}
          >
            ABOUT
          </Link>
          <Link
            to="/projects"
            className={`${location.pathname === '/projects' ? 'text-black' : 'text-gray-700 hover:text-black'} block px-3 py-4 text-base font-medium transition-all duration-300`}
            onClick={() => setIsOpen(false)}
          >
            PROJECTS
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;