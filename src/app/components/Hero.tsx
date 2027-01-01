import { motion } from "motion/react";
import { Github, Linkedin, Mail, ArrowDown, FileText } from "lucide-react";
import { getRole, roleHeadline, roleIntro } from "../role";

export function Hero() {
  const role = getRole();
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gray-950"
    >
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-gray-950 to-purple-950" />

      {/* Animated Circles */}
      <motion.div
        className="absolute top-20 left-20 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.5, 0.3, 0.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl mb-6 text-white">
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Deepankar Aggarwal
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              {roleHeadline[role]}
            </p>

            <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
{roleIntro[role]}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex gap-4 justify-center mb-12"
          >
            <a
              href="https://github.com/aggarwaldeepankar2004"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-800/50 backdrop-blur-sm rounded-full shadow-lg hover:shadow-blue-500/20 transition-all hover:scale-110 transform duration-200 border border-gray-700/50 text-gray-300 hover:text-blue-400"
            >
              <Github size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/deepankar-aggarwal-545433255/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-800/50 backdrop-blur-sm rounded-full shadow-lg hover:shadow-blue-500/20 transition-all hover:scale-110 transform duration-200 border border-gray-700/50 text-gray-300 hover:text-blue-400"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:aggarwal.deepankar2004@gmail.com"
              className="p-3 bg-gray-800/50 backdrop-blur-sm rounded-full shadow-lg hover:shadow-blue-500/20 transition-all hover:scale-110 transform duration-200 border border-gray-700/50 text-gray-300 hover:text-blue-400"
            >
              <Mail size={24} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <a
              href="/Deepankar-Aggarwal-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gray-800/50 backdrop-blur-sm text-white px-8 py-4 rounded-full border border-gray-700/50 hover:border-purple-500/50 transition-all hover:scale-105 transform mr-4"
            >
              <FileText size={18} /> Resume
            </a>
            <button
              onClick={() => scrollToSection("projects")}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full hover:shadow-lg hover:shadow-purple-500/50 transition-all hover:scale-105 transform"
            >
              View My Work
            </button>
          </motion.div>
        </div>
      </div>

      <motion.button
        onClick={() => scrollToSection("about")}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <ArrowDown size={32} className="text-gray-500" />
      </motion.button>
    </section>
  );
}
