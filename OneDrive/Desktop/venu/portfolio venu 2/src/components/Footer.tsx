import React from 'react';
import { Mail, Phone, Github, Linkedin, Instagram, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white backdrop-blur-md border-t border-gray-400 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="mb-6 md:mb-0">
            <p className="text-2xl font-bold tracking-wider text-black">
              KOLLURI LIKITHA
            </p>
            <div className="flex items-center mt-2">
              <Mail className="h-4 w-4 text-gray-700 mr-2" />
              <a
                href="mailto:likithakolluri2@gmail.com"
                className="text-gray-700 hover:text-black transition-all duration-300"
              >
                likithakolluri2@gmail.com
              </a>
            </div>
            <div className="flex items-center mt-2">
              <Phone className="h-4 w-4 text-gray-700 mr-2" />
              <a
                href="tel:9347998322"
                className="text-gray-700 hover:text-black transition-all duration-300"
              >
                9347998322
              </a>
            </div>
            <div className="flex items-center mt-2">
              <MapPin className="h-4 w-4 text-gray-700 mr-2" />
              <span className="text-gray-700">Hyderabad</span>
            </div>
          </div>

          <div className="flex space-x-4">
            <a
              href="https://github.com/likitha039"
              className="text-gray-700 hover:text-black transition-all duration-300"
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="h-6 w-6" />
            </a>
            <a
              href="https://www.linkedin.com/in/likitha-kolluri"
              className="text-gray-700 hover:text-black transition-all duration-300"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a
              href="https://www.instagram.com/likitha_chowdary20/"
              className="text-gray-700 hover:text-black transition-all duration-300"
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram className="h-6 w-6" />
            </a>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-700 text-sm">
            © {new Date().getFullYear()} Kolluri Likitha. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
