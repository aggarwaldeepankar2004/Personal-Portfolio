import { motion } from "motion/react";
import { Code, Palette, Zap, Users } from "lucide-react";

export function About() {
  const features = [
    {
      icon: <Code size={32} />,
      title: "Clean Code",
      description:
        "Writing maintainable, scalable code that follows best practices.",
    },
    {
      icon: <Palette size={32} />,
      title: "Design First",
      description: "Creating intuitive interfaces with attention to detail.",
    },
    {
      icon: <Zap size={32} />,
      title: "Performance",
      description:
        "Building fast, optimized applications for the best user experience.",
    },
    {
      icon: <Users size={32} />,
      title: "Collaboration",
      description:
        "Working effectively with teams to deliver exceptional results.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-gray-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-6 text-white">About Me</h2>
          <p className="text-lg text-gray-300">
            I am an Information Technology undergraduate with a deep interest in
            software development. What drives me is the challenge of turning
            abstract ideas into practical, user-friendly solutions — whether
            through code, collaboration, or structured problem-solving. Over
            time, I’ve developed an understanding of how technology can be
            applied to create real value. I enjoy not just building functional
            interfaces and features, but also thinking about how they fit into
            the broader user journey and product vision. This blend of technical
            and product-focused thinking is something I continuously work to
            sharpen. Alongside academic learning, I’ve pursued hands-on
            experience through independent development work and collaborative
            tech initiatives.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="p-6 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl hover:shadow-xl hover:shadow-purple-500/10 transition-all border border-gray-700/50 hover:border-purple-500/50"
            >
              <div className="mb-4 text-blue-400">{feature.icon}</div>
              <h3 className="text-xl mb-2 text-white">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
