// src/components/Projects.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

// Hardcoded projects data (add your own!)
const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    shortDescription: "A full-featured online store built with Laravel and React",
    description: "Complete e-commerce solution with user authentication, cart system, payment integration (Stripe), admin dashboard, and responsive design.",
    technologies: ["Laravel", "React", "Tailwind CSS", "MySQL", "Stripe"],
    liveLink: "https://your-live-demo.com",
    githubLink: "https://github.com/yourusername/ecommerce",
    images: ["/project1-1.jpg", "/project1-2.jpg", "/project1-3.jpg"],
  },
  {
    id: 2,
    title: "Task Management App",
    shortDescription: "A collaborative task tracker with real-time updates",
    description: "Modern task management tool featuring drag-and-drop boards, team collaboration, due dates, labels, and file attachments.",
    technologies: ["React", "Node.js", "MongoDB", "Socket.io", "Tailwind"],
    liveLink: "https://taskapp-demo.netlify.app",
    githubLink: "https://github.com/yourusername/task-manager",
    images: ["/project2-1.jpg", "/project2-2.jpg"],
  },
  {
    id: 3,
    title: "Portfolio Website",
    shortDescription: "Personal developer portfolio with smooth animations",
    description: "This very website! Built with React, Framer Motion, and Tailwind CSS. Features smooth scrolling, dark mode, typing animation, and responsive design.",
    technologies: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
    liveLink: "#",
    githubLink: "https://github.com/yourusername/portfolio",
    images: ["/project3-1.jpg"],
  },
  {
    id: 4,
    title: "Blog Platform",
    shortDescription: "A content management system for bloggers",
    description: "Feature-rich blogging platform with Markdown support, categories, comments, search functionality, and admin panel.",
    technologies: ["PHP", "Laravel", "Livewire", "Alpine.js", "MySQL"],
    liveLink: "https://blog-demo.herokuapp.com",
    githubLink: "https://github.com/yourusername/blog",
    images: ["/project4-1.jpg", "/project4-2.jpg"],
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-black/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            My{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Here are some of the projects I've worked on. Each one represents a unique challenge and showcases different aspects of my development skills.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-800 cursor-pointer group"
              onClick={() => handleProjectClick(project)}
            >
              {/* Image */}
              <div className="relative overflow-hidden h-56">
                <img
                  src={project.images[0] || "/placeholder-project.jpg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-medium text-lg">View Details</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                  {project.shortDescription}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.technologies.slice(0, 3).map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-xs font-medium rounded-full text-gray-700 dark:text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-3 py-1 bg-gray-200 dark:bg-gray-700 text-xs font-medium rounded-full">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  {project.liveLink && project.liveLink !== "#" && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {projects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              No projects to display yet.
            </p>
          </div>
        )}
      </div>

      {/* Project Details Modal */}
      {isModalOpen && selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={handleCloseModal}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-3xl font-bold">{selectedProject.title}</h2>
                <button
                  onClick={handleCloseModal}
                  className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 text-3xl"
                >
                  ×
                </button>
              </div>

              {/* Project Images Carousel (Simple) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {selectedProject.images.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`${selectedProject.title} screenshot ${i + 1}`}
                    className="rounded-xl object-cover w-full h-64 shadow-lg"
                  />
                ))}
              </div>

              <p className="text-gray-700 dark:text-gray-300 text-lg mb-8 leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4">Technologies Used</h3>
                <div className="flex flex-wrap gap-3">
                  {selectedProject.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-lg font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                {selectedProject.liveLink && selectedProject.liveLink !== "#" && (
                  <a
                    href={selectedProject.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition"
                  >
                    <ExternalLink className="w-5 h-5" />
                    View Live Demo
                  </a>
                )}
                {selectedProject.githubLink && (
                  <a
                    href={selectedProject.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg font-medium transition"
                  >
                    <Github className="w-5 h-5" />
                    View Source Code
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}