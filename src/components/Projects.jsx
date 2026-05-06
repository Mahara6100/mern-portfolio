import React, { useState } from 'react';

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Full-featured e-commerce platform with user authentication, product management, shopping cart, and payment integration.",
      tech: ["React", "Node.js", "MongoDB", "Stripe", "Redux"],
      github: "#",
      demo: "#",
      category: "fullstack"
    },
    {
      id: 2,
      title: "TaskFlow - Project Management",
      description: "Collaborative task management tool with real-time updates, drag-and-drop boards, and team workspaces.",
      tech: ["React", "Express", "Socket.io", "MongoDB", "Tailwind"],
      github: "#",
      demo: "#",
      category: "fullstack"
    },
    {
      id: 3,
      title: "Social Media Dashboard",
      description: "Analytics dashboard for social media metrics with data visualization and user authentication.",
      tech: ["Next.js", "Chart.js", "PostgreSQL", "Prisma", "TypeScript"],
      github: "#",
      demo: "#",
      category: "frontend"
    }
  ];

  const filteredProjects = filter === 'all' ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
            Some of my best work
          </p>
          
          <div className="flex flex-wrap justify-center gap-3">
            {['all', 'fullstack', 'frontend', 'backend'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-lg capitalize transition-colors ${
                  filter === cat
                    ? 'bg-blue-600 text-white'
                    : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div key={project.id} className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-xl">
                Project Preview
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a href={project.github} className="text-gray-600 hover:text-blue-600 transition-colors">
                    View Code →
                  </a>
                  <a href={project.demo} className="text-gray-600 hover:text-blue-600 transition-colors">
                    Live Demo →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;