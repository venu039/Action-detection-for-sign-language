import React from 'react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-black pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 fade-in-up">About Me</h1>
          <p className="text-gray-700 max-w-2xl mx-auto fade-in-up delay-200">
            Passionate software developer crafting innovative solutions with modern technologies.
          </p>
        </div>

        {/* Profile Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <div className="order-2 md:order-1 slide-in-left">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Kolluri Likitha</h2>
            <p className="text-gray-700 mb-4">
              Hi there! I'm Kolluri Likitha, a passionate software developer with expertise in building
              modern web applications and scalable solutions.
            </p>
            <p className="text-gray-700 mb-4">
              My journey in software development started 3 years ago, and since then I've been constantly learning and expanding
              my skillset to stay on top of the latest technologies and development practices.
            </p>
            <p className="text-gray-700 mb-6">
              When I'm not coding, you can find me exploring new technologies, experimenting with creative
              projects, or enjoying the outdoors.
            </p>
          </div>

          <div className="order-1 md:order-2 flex justify-center slide-in-right">
            <div className="relative w-64 h-64 md:w-80 md:h-80 floating">
              <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-gray-400">
                <img
                  src="/lilly-gadu-lii.jpg"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center fade-in-up">Skills & Expertise</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-100 p-6 rounded-lg border border-gray-400 slide-in-left">
              <h3 className="text-xl font-semibold mb-4 text-black">Core Technologies</h3>
              <div className="space-y-3">
                {[
                  { skill: 'JavaScript', level: 90 },
                  { skill: 'TypeScript', level: 85 },
                  { skill: 'Node.js', level: 80 },
                  { skill: 'React', level: 95 }
                ].map((item, index) => (
                  <div key={index} className="skill-bar">
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-700">{item.skill}</span>
                      <span className="text-gray-600">{item.level}%</span>
                    </div>
                    <div className="w-full bg-gray-300 rounded-full h-2">
                      <div
                        className="bg-black h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${item.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-100 p-6 rounded-lg border border-gray-400 slide-in-right">
              <h3 className="text-xl font-semibold mb-4 text-black">Frontend & Tools</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  "React", "Next.js", "CSS", "HTML",
                  "Tailwind CSS", "Git", "VS Code", "Figma"
                ].map((skill, index) => (
                  <div
                    key={index}
                    className="skill-item bg-gray-200 p-4 rounded-lg border border-gray-400 text-center hover:bg-gray-300 transition-all duration-300 hover:scale-105"
                  >
                    <p className="font-medium text-gray-700 hover:text-black">
                      {skill}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="text-center fade-in-up">
          <h2 className="text-3xl font-bold mb-4">Let's Work Together</h2>
          <p className="text-gray-700 mb-8 max-w-2xl mx-auto">
            Have a project in mind or just want to connect? I'm always open to discussing new projects,
            creative ideas or opportunities to be part of your vision.
          </p>
          <a
            href="mailto:likithakolluri2@gmail.com"
            className="inline-flex items-center justify-center px-8 py-4 border border-black text-black bg-transparent hover:bg-black hover:text-white transition-all duration-300 transform hover:scale-105"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;
