import { motion } from "motion/react";
import { Trophy, Award, Star, Target, Zap, Code2, Rocket, Flame, Briefcase } from "lucide-react";

export function Achievements() {
  const achievements = [
    {
      icon: <Rocket size={32} />,
      title: "TokenSentry Live in Production",
      description:
        "Built and deployed LLM cost-optimisation middleware with semantic caching and model routing; 120-question evaluation showed 8.2% lower estimated cost overall and 67.9% lower on simple questions.",
      date: "2026",
      color: "from-blue-500 to-purple-500",
    },
    {
      icon: <Flame size={32} />,
      title: "LeetCode Consistency",
      description:
        "146 problems solved across Easy, Medium and Hard with an 86-day max streak and 219 active days, practising DSA patterns daily.",
      date: "2026",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: <Briefcase size={32} />,
      title: "Enterprise Delivery at BluEnt",
      description:
        "Shipped HRMS and ticketing platforms in production, improved Pulse HRMS load times by ~50%, built RBAC for 7+ roles and worked on an Amazon Bedrock chatbot.",
      date: "2025–2026",
      color: "from-green-500 to-teal-500",
    },
    {
      icon: <Trophy size={32} />,
      title: "National Innovation Recognition",
      description:
        "Secured Top 50 position in AIM Marathon organized by NITI Aayog for an innovative technology solution.",
      date: "2019",
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: <Award size={32} />,
      title: "ATL Innovation Challenge Recognition",
      description:
        "Achieved Top 20 position in ATL School of the Month Challenge for innovative problem-solving and project execution.",
      date: "2018",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Star size={32} />,
      title: "Project Showcase – Ministry of Education",
      description:
        "Showcased the assistive technology project “Super Eyes” before officials from the Ministry of Education.",
      date: "2019",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: <Code2 size={32} />,
      title: "Hackathons & Makeathons Participant",
      description:
        "Participated in multiple technical competitions including Hackathon-VIHAAN (DTU) and Avishkaar Makeathon.",
      date: "2022–2024",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: <Target size={32} />,
      title: "Solar Innovation Contribution",
      description:
        "Contributed to the Solar Lamp Assembly World Record initiative conducted at IIT Bombay and supported solar awareness workshops.",
      date: "2018",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: <Zap size={32} />,
      title: "Technical Event Judge",
      description:
        "Served as a Judge for a school-level technical event, evaluating student innovation and project implementation.",
      date: "2023",
      color: "from-indigo-500 to-purple-500",
    },
  ];

  return (
    <section id="achievements" className="py-24 bg-gray-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-6 text-white">Achievements</h2>
          <p className="text-lg text-gray-300">
            Recognition and milestones that mark my journey in tech.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-800 rounded-2xl p-6 border border-gray-700 hover:border-purple-500/50 transition-all hover:shadow-xl hover:shadow-purple-500/10 group"
            >
              <div
                className={`w-16 h-16 bg-gradient-to-r ${achievement.color} rounded-xl flex items-center justify-center mb-4 text-white shadow-lg group-hover:scale-110 transition-transform`}
              >
                {achievement.icon}
              </div>

              <div className="mb-2">
                <span className="text-xs text-gray-500 uppercase tracking-wider">
                  {achievement.date}
                </span>
              </div>

              <h3 className="text-xl text-white mb-3">{achievement.title}</h3>
              <p className="text-gray-400">{achievement.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
