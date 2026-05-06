import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <div className="mb-8">
            <div className="inline-block p-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full">
              <div className="bg-white dark:bg-gray-800 rounded-full p-1">
                <div className="w-32 h-32 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                  M
                </div>
              </div>
            </div>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Mahara M
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-4">
            MERN Stack Developer | B.Tech CSE Graduate
          </p>
          
          <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-8">
            I build scalable web applications with modern technologies. 
            Specialized in React, Node.js, Express, and MongoDB.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a
              href="#contact"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Hire Me
            </a>
            <a
              href="#projects"
              className="px-6 py-3 border-2 border-blue-600 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
            >
              View Projects
            </a>
          </div>
          
          <div className="flex justify-center gap-6">
            <a href="https://github.com/Mahara6100" target="_blank" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-lg">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/mahara-m/" target="_blank" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-lg">
              LinkedIn
            </a>
            <a href="mailto:maharam6100@gmail.com" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-lg">
              Email
            </a>
          </div>
          
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="text-gray-400 dark:text-gray-500 text-2xl">↓</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;