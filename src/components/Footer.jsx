// src/components/Footer.jsx
import { Github, Linkedin, Mail, Code2 } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = element.offsetTop - 80; // Adjust for fixed navbar height
      window.scrollTo({
        top: offset,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Brand Section */}
          <div className="space-y-5">
            <button
              onClick={() => scrollToSection("home")}
              className="flex items-center gap-3 group"
            >
              <Code2 className="h-9 w-9 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-2xl text-gray-900 dark:text-white">
                Umer Nadeem
              </span>
            </button>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-xs">
              Full Stack Developer passionate about building modern, responsive, and scalable web applications using Laravel, React, and cutting-edge technologies.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-5">
            <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
              Quick Links
            </h3>
            <nav className="flex flex-col space-y-3">
              {["home", "about", "projects", "contact"].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="text-left text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors capitalize"
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              ))}
            </nav>
          </div>

          {/* Social Links */}
          <div className="space-y-5">
            <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
              Connect With Me
            </h3>
            <div className="flex gap-4">
              <a
                href="https://github.com/yourusername" // ← Change to your GitHub
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 transition-all group"
                aria-label="GitHub"
              >
                <Github className="w-6 h-6 text-gray-700 dark:text-gray-300 group-hover:text-white" />
              </a>

              <a
                href="https://www.linkedin.com/in/muhammad-umer-nadeem" // ← Your LinkedIn
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 transition-all group"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-6 h-6 text-gray-700 dark:text-gray-300 group-hover:text-white" />
              </a>

              <a
                href="mailto:umer.nadeem@example.com" // ← Change to your email
                className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 transition-all group"
                aria-label="Email"
              >
                <Mail className="w-6 h-6 text-gray-700 dark:text-gray-300 group-hover:text-white" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-200 dark:border-gray-800 mt-10 pt-8 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            © {currentYear} Umer Nadeem. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}