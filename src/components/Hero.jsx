import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Download,
  Github,
  Linkedin,
  ArrowDown,
  Sparkles,
  Code2,
} from "lucide-react";

const roles = [
  "PHP Developer",
  "Laravel Developer",
  "Software Developer",
  "Backend Developer",
];

const PROFILE_IMAGE = "/hamza-khan-profile.jpg"; 
const RESUME_PDF = "/resume-hamza-khan.pdf"; 

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const typingRef = useRef(null);

  useEffect(() => {
    const currentRole = roles[currentRoleIndex];

    let charIndex = 0;
    let isDeleting = false;

    const type = () => {
      if (!isDeleting && charIndex <= currentRole.length) {
        setDisplayText(currentRole.substring(0, charIndex));
        charIndex++;
      } else if (isDeleting && charIndex >= 0) {
        setDisplayText(currentRole.substring(0, charIndex));
        charIndex--;
      }

      if (!isDeleting && charIndex > currentRole.length) {
        // Finished typing → pause then start deleting
        isDeleting = true;
        typingRef.current = setTimeout(type, 2000); // Pause 2s
        return;
      }

      if (isDeleting && charIndex < 0) {
        // Finished deleting → move to next role
        isDeleting = false;
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        return;
      }

      const speed = isDeleting ? 50 : 100; // Faster delete
      typingRef.current = setTimeout(type, speed);
    };

    type();

    return () => {
      if (typingRef.current) clearTimeout(typingRef.current);
    };
  }, [currentRoleIndex]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 dark:from-blue-400/10 dark:to-purple-400/10" />
      </div>

      <motion.div
        style={{ y, opacity }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight"
              >
                Hi, I'm{" "}
                <motion.span
                  className="relative bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  Umer Nadeem
                  <motion.div
                    className="absolute -inset-2 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-lg blur-xl -z-10"
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.5, 0.8, 0.5],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </motion.span>
              </motion.h1>

              {/* Typing Text with CSS Blinking Cursor */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 h-10 flex items-center font-medium"
              >
                <span className="inline-block">
                  {displayText}
                  <span className="inline-block w-0.5 h-8 bg-gray-800 dark:bg-gray-200 ml-1 animate-blink" />
                </span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl leading-relaxed"
              >
                Passionate and dedicated Full Stack Web Application Developer
                with a Bachelor's degree in Information Technology. Proficient
                in designing and developing responsive, user-friendly web
                applications using modern technologies.
              </motion.p>
            </div>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <motion.a
                href="https://www.linkedin.com/in/muhammad-umer-nadeem"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-lg transition group"
              >
                <Linkedin className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                Connect with me
              </motion.a>

              <motion.button
                onClick={() => setIsResumeOpen(true)}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center px-6 py-3 border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 font-medium rounded-lg transition group"
              >
                <Download className="mr-2 h-5 w-5 group-hover:translate-y-1 transition-transform" />
                View Resume
              </motion.button>

              <motion.a
                href="https://github.com/HamzaKhan298"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center px-6 py-3 border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 font-medium rounded-lg transition group"
              >
                <Github className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                GitHub
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Image - unchanged */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              <motion.div
                className="w-80 h-80 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20"
                animate={{ y: [0, -20, 0], rotate: [0, 5, -5, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                whileHover={{ scale: 1.05, rotate: 2 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="absolute inset-0"
              >
                <img
                  src={PROFILE_IMAGE}
                  alt="Umer Nadeem - Developer"
                  className="w-80 h-80 rounded-full object-cover border-8 border-white dark:border-gray-900 shadow-2xl"
                />
              </motion.div>

              <motion.div
                className="absolute -top-4 -right-4 bg-blue-600/10 dark:bg-blue-400/20 backdrop-blur-sm rounded-full p-3"
                animate={{ y: [0, -10, 0], rotate: [0, 180, 360] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <Code2 className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center space-y-2 text-gray-500 dark:text-gray-400"
          >
            <span className="text-sm">Scroll to explore</span>
            <ArrowDown className="h-5 w-5" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Resume Modal - unchanged */}
      {isResumeOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={() => setIsResumeOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-gray-200 dark:border-gray-800 relative">
              <h2 className="text-2xl font-bold">Resume - Umer Nadeem</h2>
              <button
                onClick={() => setIsResumeOpen(false)}
                className="absolute top-6 right-6 text-gray-500 hover:text-gray-700 text-2xl"
              >
                ✕
              </button>
            </div>
            <div className="h-[75vh]">
              <iframe
                src={RESUME_PDF}
                className="w-full h-full border-0"
                title="Umer Nadeem Resume"
              />
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}