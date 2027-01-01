import { motion } from "motion/react";
import { Briefcase, Calendar, Code, MapPin } from "lucide-react";

export function Experience() {
  const experiences = [
    {
      company: "BluEnt",
      role: "Trainee",
      duration: "July 2025 - May 2026",
      location: "New Delhi, India",
      description:
        "Worked as an IT Intern at BluEnt e-Solutions, contributing to multiple enterprise-grade products including Ticketing Systems, HRMS platforms, and desktop applications. Collaborated across frontend, backend, database, and security layers to deliver scalable features, optimize performance, strengthen access control mechanisms, and support production-ready software in an agile environment.",
      achievements: [
        "Worked on an enterprise chatbot built on Amazon Bedrock, using its vector-database retrieval for grounded answers; evaluated LangChain-based approaches and chose Bedrock as the better fit for the use case.",
        "Delivered end-to-end features across multiple enterprise applications using React, Angular, Node.js, Express, and SQL Server, contributing to production-ready releases.",
        "Led the development of a cross-functional Ticketing System, implementing secure authentication, role-aware workflows, REST APIs, database design, and attachment management.",
        "Improved the performance and user experience of the Pulse HRMS platform, achieving approximately 50% faster load times through UI modernization and optimization efforts.",
        "Designed and strengthened Role-Based Access Control (RBAC) mechanisms for 7+ user roles, ensuring secure and fine-grained access to application modules and resources.",
        "Implemented secure authentication and authorization workflows using JWT-based token validation and Multi-Factor Authentication (MFA).",
        "Built and enhanced several HRMS modules, including resource planning, activity management, reporting dashboards, billing categories, and module favorites functionality.",
        "Worked extensively with Microsoft SQL Server, stored procedures, query debugging, and data operations to support complex business workflows.",
        "Integrated AWS S3 pre-signed URLs for secure file upload and download functionality, improving scalability and access control.",
        "Contributed to a WebRTC-based video recording solution by resolving metadata issues in recorded files, enabling reliable cross-browser playback.",
        "Participated actively in Agile Scrum ceremonies, JIRA-based task management, code reviews, and collaborative development practices to maintain code quality and delivery timelines.",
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
            My journey through internship and professional experience.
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
