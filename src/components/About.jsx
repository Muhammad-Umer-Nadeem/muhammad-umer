// src/components/About.jsx
import { motion } from "framer-motion";
import {
  Code2,
  GraduationCap,
  Briefcase,
  Award,
  BookOpen,
} from "lucide-react";

const skillsData = [
  { name: 'Vite', path: '/vite.svg' },
  { name: 'React', path: '/react.svg' },
  { name: 'Supabase', path: '/supabase.svg' },
  { name: 'AWS', path: '/aws.svg' },
  { name: 'Tailwind CSS', path: '/tailwind.svg' },
  { name: 'Bootstrap', path: '/bootstrap.svg' },
  { name: 'Git', path: '/git.svg' },
  { name: 'GitHub', path: '/github.svg' },
  { name: 'Docker', path: '/docker.svg' },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-black/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            About <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Me</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            I'm a passionate Full Stack Developer building modern web applications.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Skills Card - Vertical Scroll, 3 per row */}
          <motion.div
            whileHover={{ scale: 1.03, y: -6 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 flex flex-col h-96"
          >
            <div className="flex items-center gap-4 p-8 border-b border-gray-200 dark:border-gray-800">
              <Code2 className="w-8 h-8 text-gray-700 dark:text-gray-300" />
              <h3 className="text-2xl font-bold">Technical Skills</h3>
            </div>
            <div className="flex-1 overflow-y-auto p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {skillsData.map(({ name, path }) => (
                  <div
                    key={name}
                    className="flex flex-col items-center"
                  >
                    <img src={path} alt={name} className="w-10 h-10 mb-3" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-200 text-center">
                      {name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Education Card - With Borders */}
          <motion.div
            whileHover={{ scale: 1.03, y: -6 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 flex flex-col h-96"
          >
            <div className="flex items-center gap-4 p-8 border-b border-gray-200 dark:border-gray-800">
              <GraduationCap className="w-8 h-8 text-gray-700 dark:text-gray-300" />
              <h3 className="text-2xl font-bold">Education</h3>
            </div>
            <div className="flex-1 overflow-y-auto p-8">
              <div className="space-y-6">
                <div className="flex items-start gap-5 p-6 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50/50 dark:bg-gray-800/50">
                  <BookOpen className="w-10 h-10 text-gray-600 dark:text-gray-400 shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-lg">University of Education</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">2020 - 2024</p>
                  </div>
                </div>

                <div className="flex items-start gap-5 p-6 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50/50 dark:bg-gray-800/50">
                  <BookOpen className="w-10 h-10 text-gray-600 dark:text-gray-400 shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-lg">F.Sc. Pre Engineering</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Punjab Group of Colleges • 2018 - 2020</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Experience Card */}
          <motion.div
            whileHover={{ scale: 1.03, y: -6 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 flex flex-col h-96"
          >
            <div className="flex items-center gap-4 p-8 border-b border-gray-200 dark:border-gray-800">
              <Briefcase className="w-8 h-8 text-gray-700 dark:text-gray-300" />
              <h3 className="text-2xl font-bold">Experience</h3>
            </div>
            <div className="flex-1 overflow-y-auto p-8">
              <div className="space-y-6">
                <div className="p-5 bg-gray-50 dark:bg-gray-800 rounded-xl">
                  <p className="font-semibold text-lg">@ SeneWTech+ Lahore, Pakistan</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    May 2025 - Present <span className="text-green-600 dark:text-green-400">Current</span>
                  </p>
                </div>

                <div className="p-5 bg-gray-50 dark:bg-gray-800 rounded-xl">
                  <p className="font-semibold text-lg">Backend Development Intern</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    @ SeneWTech+ Lahore, Pakistan • Jan 2025 - Apr 2025
                  </p>
                </div>

                <div className="p-5 bg-gray-50 dark:bg-gray-800 rounded-xl">
                  <p className="font-semibold text-lg">Full Stack Web Development Trainee</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    PNY Trainings • Nov 2024 - May 2025 (6 months)
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Certifications Card */}
          <motion.div
            whileHover={{ scale: 1.03, y: -6 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 flex flex-col h-96"
          >
            <div className="flex items-center gap-4 p-8 border-b border-gray-200 dark:border-gray-800">
              <Award className="w-8 h-8 text-gray-700 dark:text-gray-300" />
              <h3 className="text-2xl font-bold">Certifications</h3>
            </div>
            <div className="flex-1 overflow-y-auto p-8">
              <div className="space-y-6">
                <div className="p-5 bg-gray-50 dark:bg-gray-800 rounded-xl">
                  <p className="font-semibold">Full Stack Web Development</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">PNY Trainings • Nov 2024 • 6 months</p>
                </div>
                <div className="p-5 bg-gray-50 dark:bg-gray-800 rounded-xl">
                  <p className="font-semibold">JavaScript Algorithms and Data Structures</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">freeCodeCamp</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}