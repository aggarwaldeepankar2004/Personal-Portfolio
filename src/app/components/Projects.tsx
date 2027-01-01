import { motion } from "motion/react";
import { ExternalLink, Github } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import saplingImage from "./figma/sapling.png";
import ticket_system from "./figma/ticketing_system.png";
import { getRole, roleProjectOrder } from "../role";

export function Projects() {
  const role = getRole();
  const allProjects = [
    {
      id: "tokensentry",
      title: "TokenSentry – LLM Cost-Optimisation Middleware",
      description:
        "Middleware that sits between an app and LLM providers: rule-based prompt compression, semantic caching via MongoDB Atlas Vector Search (Gemini embeddings, cosine >= 0.92) and Gemini/Groq model routing, with a cost/latency dashboard. Measured on a 120-question evaluation: 8.2% lower estimated list-price cost overall, 67.9% lower on simple questions via routing and 38.6% lower on repeats via caching. Live demo is rate-limited with owner-only logs.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80&auto=format&fit=crop",
      tags: ["Node.js","Express.js","Gemini API","Groq","MongoDB Atlas Vector Search","Semantic Cache","Model Routing","LLM Evaluation","Render"],
      liveUrl: "https://tokensentry-yhh7.onrender.com",
      githubUrl: "https://github.com/aggarwaldeepankar2004/tokensentry",
    },
    {
      id: "ticketing",
      title: "Ticket Management System – Role-Based Issue Tracking Platform",
      description:
        "Built a fullstack ticket management platform enabling role-based access for Admin, Manager, Agent, and Employee users. Implemented JWT authentication, ticket lifecycle management, dashboard analytics, and cloud database integration with MySQL and Sequelize. Deployed the application using Vercel, Render, and Aiven for scalable and reliable access.",
      image: `${ticket_system}`,
      tags: [
        "React.js",
        "Node.js",
        "Express.js",
        "MySQL",
        "Sequelize",
        "JWT Authentication",
        "REST API",
        "RBAC",
        "Cloud Deployment",
        "Aiven",
        "Render",
        "Vercel",
      ],
      liveUrl: "https://ticketing-system-kappa-ten.vercel.app",
      githubUrl: "https://github.com/aggarwaldeepankar2004/Ticketing-System",
    },
    {
      id: "chatrag",
      title: "ChatRAG – Fullstack AI Chatbot",
      description:
        "Developed a fullstack AI chatbot that generates contextual answers with verified source links, ensuring transparency and reliability. Implemented persistent chat history and structured prompt–response mapping.",
      image:
        "https://www.almawave.com/wp-content/uploads/2024/10/BLOG-CONVERSATION-STUDIO-3.webp",
      tags: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Gemini API",
        "REST API",
        "RAG",
      ],
      liveUrl: "",
      githubUrl: "https://github.com/aggarwaldeepankar2004/fullstack-ai_chatbot",
    },
    {
      id: "khabar",
      title: "KHABAR – News Aggregator Web Application",
      description:
        "Developed a news aggregation platform with category-based filtering, search functionality, and dynamic content retrieval through News APIs.",
      image:
        "https://appsamurai.com/wp-content/uploads/2018/03/shutterstock_1508530010-1.jpg",
      tags: ["React.js", "JavaScript", "Bootstrap", "News API"],
      liveUrl: "https://khabar-pi.vercel.app/",
      githubUrl:
        "https://github.com/aggarwaldeepankar2004/KHABAR-NewsAggregator",
    },
    {
      id: "voice",
      title: "Voice-Controlled Clipboard Chrome Extension",
      description:
        "Developed a Chrome extension enabling voice-based copy, cut, and paste operations using speech recognition. Improved accessibility and productivity using browser speech recognition capabilities.",
      image:
        "https://www.stevenvanbelleghem.com/content/uploads/2023/11/19IcqVZ48A0tQba1-F_yIpg-820x540.jpeg",
      tags: ["JavaScript", "React (Vite)", "Web Speech API", "Clipboard API"],
      liveUrl: "",
      githubUrl:
        "https://github.com/aggarwaldeepankar2004/Voice-Clipboard-Extension-React",
    },
    {
      id: "ecommerce",
      title: "E-commerce Website",
      description:
        "A plant-focused service website offering plant maintenance, home setup services, and an integrated add-to-cart system with payment gateway.",
      image: `${saplingImage}`,
      tags: ["HTML", "CSS", "JavaScript"],
      liveUrl: "https://sapling-site-mu.vercel.app/#footer-logo",
      githubUrl: "https://github.com/aggarwaldeepankar2004/SaplingSite",
    },
  ];
  const order = roleProjectOrder[role];
  const projects = [...allProjects].sort(
    (a, b) => order.indexOf(a.id) - order.indexOf(b.id)
  );

  return (
    <section id="projects" className="py-24 bg-gray-950">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-6 text-white">
            Featured Projects
          </h2>
          <p className="text-lg text-gray-300">
            Here are some of my recent projects that showcase my skills and
            experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-purple-500/20 transition-all group border border-gray-800 hover:border-purple-500/50"
            >
              <div className="relative overflow-hidden h-64">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent" />
              </div>

              <div className="p-6">
                <h3 className="text-2xl mb-3 text-white">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-sm border border-blue-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-400 hover:text-gray-300 transition-colors"
                  >
                    <Github size={18} />
                    Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
