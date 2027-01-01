import { motion } from 'motion/react';
import { getRole, roleSkillOrder } from '../role';

export function Skills() {
const role = getRole();
const allCategories = [
  {
    title: 'AI & LLM',
    skills: [
      'Gemini API',
      'Groq',
      'Amazon Bedrock',
      'RAG',
      'Semantic Caching',
      'MongoDB Atlas Vector Search',
      'Model Routing',
      'LLM Evaluation',
      'Prompt Engineering',
    ],
  },
  {
    title: 'Programming Languages',
    skills: [
      'C',
      'C++',
      'JavaScript',
      'Java',
      'Python',
      'SQL',
    ],
  },
  {
    title: 'Frontend',
    skills: [
      'React',
      'Angular',
      'HTML',
      'CSS',
      'Bootstrap',
    ],
  },
  {
    title: 'Backend',
    skills: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'JWT Authentication',
      'Role-Based Access Control (RBAC)',
    ],
  },
  {
    title: 'Databases',
    skills: [
      'MySQL',
      'MongoDB',
      'SQL Server',
      'Sequelize',
    ],
  },
  {
    title: 'Tools & Cloud',
    skills: [
      'Git',
      'GitHub',
      'Postman',
      'Swagger / OpenAPI',
      'JIRA',
      'Vercel',
      'Render',
      'Aiven',
      'AWS S3',
    ],
  },
  {
    title: 'Concepts & Fundamentals',
    skills: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming (OOP)',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
      'Role-Based Access Control (RBAC)',
      'JWT Authentication',
      'MFA',
      'WebRTC',
      'Cloud Deployment',
    ],
  },
];

const order = roleSkillOrder[role];
const skillCategories = [...allCategories].sort(
  (a, b) => order.indexOf(a.title) - order.indexOf(b.title)
);

  return (
    <section id="skills" className="py-24 bg-gray-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-6 text-white">Skills & Technologies</h2>
          <p className="text-lg text-gray-300">
            Technologies and tools I work with on a regular basis.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700/50 hover:border-purple-500/50 transition-all"
            >
              <h3 className="text-2xl mb-6 text-center text-white">{category.title}</h3>
              <div className="flex flex-wrap gap-3 justify-center">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skillIndex}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                    className="px-4 py-2 bg-gradient-to-r from-blue-600/20 to-purple-600/20 text-white rounded-lg text-sm border border-blue-500/30 hover:border-blue-400 hover:from-blue-600/30 hover:to-purple-600/30 hover:shadow-lg hover:shadow-blue-500/20 transition-all cursor-default hover:scale-105"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}