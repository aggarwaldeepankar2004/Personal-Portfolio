import { motion } from "motion/react";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

export function Education() {
  return (
    <section id="education" className="py-24 bg-gray-950">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-6 text-white">Education</h2>
          <p className="text-lg text-gray-300">
            Academic background behind the engineering work.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-4xl mx-auto bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-purple-500/50 transition-all"
        >
          <div className="flex items-start gap-5">
            <div className="w-16 h-16 shrink-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-purple-500/30">
              <GraduationCap size={32} />
            </div>
            <div>
              <h3 className="text-2xl text-white mb-1">
                B.Tech — Information Technology
              </h3>
              <p className="text-xl text-blue-400 mb-3">
                Guru Tegh Bahadur Institute of Technology (GTBIT)
              </p>
              <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-4">
                <span className="flex items-center gap-2">
                  <Calendar size={16} /> Nov 2022 – Jun 2026
                </span>
                <span className="flex items-center gap-2">
                  <MapPin size={16} /> New Delhi, India
                </span>
                <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20">
                  CGPA 8.2
                </span>
              </div>
              <p className="text-gray-400">
                Coursework and practice across data structures &amp; algorithms,
                DBMS, operating systems, computer networks and OOP — applied
                through full-stack and AI projects and an enterprise internship
                at BluEnt.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
