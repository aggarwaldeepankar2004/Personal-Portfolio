import { motion } from "motion/react";
import { Briefcase, Calendar, MapPin } from "lucide-react";

export function Experience() {
  const experiences = [
    {
      company: "BluEnt",
      role: "Graduate Engineer Trainee",
      duration: "July 2025 - Present",
      location: "New Delhi, India",
      description:
        "Working as a Graduate Engineer Trainee on full-stack and AI-integrated web applications. Contributed to video communication modules, AI chatbot development, and internal systems while collaborating with cross-functional teams.",
      achievements: [
        "Resolved WebRTC MediaStream Recording issues by integrating metadata-fix solutions, enabling seekable and cross-browser-compatible .webm playback.",
        "Designed and implemented an AI-powered chatbot using Gemini API and a custom knowledge base to handle domain-specific customer queries.",
        "Led end-to-end development of a Ticketing System including UI development, REST API integration, database updates, and validation logic.",
        "Implemented secure authentication and authorization using JWT, multi-factor authentication (MFA), and role-based access control (RBAC).",
        "Worked with SQL Server for query debugging, data updates, and backend validation.",
        "Actively tracked tasks using JIRA, maintained timesheets, and incorporated review feedback to improve delivery quality.",
      ],
    },
  ];

  return (
    <section id="experience" className="py-24 bg-gray-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-6 text-white">Experience</h2>
          <p className="text-lg text-gray-300">
            My journey through various internships and professional experiences.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative pl-8 pb-12 last:pb-0"
            >
              {/* Timeline line */}
              {index !== experiences.length - 1 && (
                <div className="absolute left-[15px] top-12 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500" />
              )}

              {/* Timeline dot */}
              <div className="absolute left-0 top-2 w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/30">
                <Briefcase size={16} className="text-white" />
              </div>

              <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 hover:border-purple-500/50 transition-all hover:shadow-xl hover:shadow-purple-500/10">
                <div className="mb-4">
                  <h3 className="text-2xl text-white mb-2">{exp.role}</h3>
                  <h4 className="text-xl text-blue-400 mb-3">{exp.company}</h4>

                  <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span>{exp.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={16} />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-300 mb-4">{exp.description}</p>

                <div className="space-y-2">
                  <p className="text-sm text-gray-400">Key Achievements:</p>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, achIndex) => (
                      <li
                        key={achIndex}
                        className="flex items-start gap-2 text-gray-300"
                      >
                        <span className="text-purple-400 mt-1">•</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
