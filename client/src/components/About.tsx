import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  FolderOpen,
  GraduationCap,
  Brain,
} from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const stats = [
  { icon: FolderOpen, label: "6+ Projects Built" },
  { icon: GraduationCap, label: "Final Year CSE Student" },
  { icon: Brain, label: "DSA Problem Solver" },
];

const projects = [
  "Stude Todo App",
  "BrainFlex",
  "Cube Solver",
  "Auction Platform",
  "Aura Connect",
];

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="about"
      className="relative overflow-hidden h-screen flex items-center"
      style={{ backgroundColor: "#111111" }}
      ref={ref}
      data-testid="section-about"
    >
      <div className="w-full mx-auto px-6 md:px-10 lg:px-16 xl:px-20">
          <motion.div
            className="w-full flex flex-col justify-center"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {/* Title */}
            <motion.div variants={fadeUp} className="mb-5">
              <h2
                className="text-3xl md:text-4xl font-bold mb-3"
                style={{ fontFamily: "'Poppins', sans-serif", color: "#ffffff" }}
                data-testid="text-about-title"
              >
                About Me
              </h2>
              <div
                className="w-14 h-[2px] rounded-full"
                style={{ backgroundColor: "#444444" }}
              />
            </motion.div>

            {/* Bio - condensed */}
            <motion.div
              variants={fadeUp}
              className="space-y-3 mb-6"
              data-testid="text-about-bio"
            >
              <p
                className="text-sm lg:text-base leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif", color: "#bbbbbb" }}
              >
                Hi, I'm Lakshana. I'm a final-year Computer Science and Business
                Systems student who enjoys building meaningful things with
                technology and learning from every opportunity that comes my way.
                I'm deeply interested in both software development and business,
                and I love understanding how great ideas can create real value
                for people.
              </p>
              <p
                className="text-sm lg:text-base leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif", color: "#999999" }}
              >
                I believe growth comes from staying curious, being kind, and
                continuously challenging yourself. Whether I'm working on a
                project, learning a new technology, or exploring business
                strategies, I approach it with gratitude, dedication, and a
                genuine desire to improve.
              </p>
            </motion.div>

            {/* Goal - compact */}
            <motion.div variants={fadeUp} className="mb-6">
              <h3
                className="text-base font-semibold mb-2"
                style={{ fontFamily: "'Poppins', sans-serif", color: "#ffffff" }}
              >
                My Goal
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif", color: "#999999" }}
              >
                My goal is simple: to keep learning, keep building, and
                contribute to solutions that make a positive impact on people's
                lives.
              </p>
            </motion.div>

            {/* Quick Stats */}
            <motion.div variants={fadeUp} className="mb-6">
              <h3
                className="text-base font-semibold mb-3"
                style={{ fontFamily: "'Poppins', sans-serif", color: "#ffffff" }}
              >
                Quick Stats
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-2.5">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 15 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                      duration: 0.4,
                      delay: 0.5 + index * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group p-3 rounded-lg border transition-all duration-300 hover:scale-[1.03] hover:border-white/20"
                    style={{
                      backgroundColor: "rgba(255, 255, 255, 0.03)",
                      borderColor: "rgba(255, 255, 255, 0.08)",
                    }}
                  >
                    <div className="flex items-center gap-2.5">
                      <stat.icon
                        className="w-4 h-4 flex-shrink-0 transition-colors duration-300 group-hover:text-white"
                        style={{ color: "#666666" }}
                      />
                      <span
                        className="text-xs font-medium"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          color: "#cccccc",
                        }}
                      >
                        {stat.label}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Highlight Projects */}
            <motion.div variants={fadeUp}>
              <h3
                className="text-base font-semibold mb-3"
                style={{ fontFamily: "'Poppins', sans-serif", color: "#ffffff" }}
              >
                Highlight Projects
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {projects.map((project, index) => (
                  <motion.span
                    key={project}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      duration: 0.35,
                      delay: 0.8 + index * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="px-4 py-2 rounded-full text-xs font-medium transition-all duration-300 hover:scale-105 hover:bg-white/10 cursor-default"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      backgroundColor: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.12)",
                      color: "#cccccc",
                    }}
                  >
                    {project}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>
      </div>
    </section>
  );
}
