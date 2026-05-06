import React from 'react';

const Education = () => {
  return (
    <section id="education" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Education & Certifications
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            My academic background and professional certifications
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-800 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              🎓 Education
            </h3>
            
            <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              B.Tech in Computer Science & Engineering
            </h4>
            <p className="text-gray-600 dark:text-gray-400 mb-2">Your University Name</p>
            
            <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
              <span>📅 2020 - 2024</span>
              <span>📍 Your City</span>
            </div>
            
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              <strong>CGPA:</strong> 8.5/10
            </p>
            
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <span>•</span> Specialized in Full Stack Web Development
              </li>
              <li className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <span>•</span> Completed major projects in MERN Stack
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-800 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              🏆 Certifications
            </h3>
            
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">MERN Full Stack Development</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Coursera - 2024</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">Advanced JavaScript Concepts</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Udemy - 2023</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">Data Structures & Algorithms</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">LeetCode - 2023</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;