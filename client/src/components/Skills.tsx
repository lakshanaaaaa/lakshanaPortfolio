import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Code2,
  Brain,
  Globe,
  Cloud,
  Database,
  GitBranch,
} from "lucide-react";
import {
  SiC,
  SiCplusplus,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiReact,
  SiNextdotjs,
  SiAmazonwebservices,
  SiFirebase,
  SiCloudinary,
  SiMongodb,
  SiGit,
  SiGithub,
  SiApachemaven,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";

interface SkillCategory {
  id: number;
  number: string;
  title: string;
  icon: React.ElementType;
  skills: { name: string; icon: React.ElementType }[];
  proficiency?: string;
  animation: "fadeIn" | "slideRight" | "slideLeft" | "fadeUp" | "slideUp";
}

const categories: SkillCategory[] = [
  {
    id: 1,
    number: "01",
    title: "Programming Languages",
    icon: Code2,
    skills: [
      { name: "C", icon: SiC },
      { name: "C++", icon: SiCplusplus },
      { name: "Java", icon: FaJava },
    ],
    proficiency: "Advanced",
    animation: "fadeIn",
  },
  {
    id: 2,
    number: "02",
    title: "Core CS Concepts",
    icon: Brain,
    skills: [
      { name: "Data Structures & Algorithms", icon: Brain },
      { name: "Object-Oriented Programming", icon: Code2 },
    ],
    animation: "slideRight",
  },
  {
    id: 3,
    number: "03",
    title: "Web Technologies",
    icon: Globe,
    skills: [
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss3 },
      { name: "JavaScript", icon: SiJavascript },
      { name: "React.js", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
    ],
    animation: "slideLeft",
  },
  {
    id: 4,
    number: "04",
    title: "Cloud & Storage",
    icon: Cloud,
    skills: [
      { name: "AWS", icon: SiAmazonwebservices },
      { name: "Firebase", icon: SiFirebase },
      { name: "Cloudinary", icon: SiCloudinary },
    ],
    animation: "fadeUp",
  },
  {
    id: 5,
    number: "05",
    title: "Databases",
    icon: Database,
    skills: [
      { name: "SQL", icon: Database },
      { name: "MongoDB", icon: SiMongodb },
    ],
    animation: "slideUp",
  },
  {
    id: 6,
    number: "06",
    title: "Tools & Version Control",
    icon: GitBranch,
    skills: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Maven", icon: SiApachemaven },
    ],
    animation: "fadeIn",
  },
];

const focusedSkills = ["React.js", "Next.js", "AWS", "MongoDB", "DSA"];

function getAnimationVariants(type: string) {
  switch (type) {
    case "slideRight":
      return {
        hidden: { opacity: 0, x: -60 },
        visible: { opacity: 1, x: 0 },
      };
    case "slideLeft":
      return {
        hidden: { opacity: 0, x: 60 },
        visible: { opacity: 1, x: 0 },
      };
    case "fadeUp":
    case "slideUp":
      return {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0 },
      };
    default:
      return {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
      };
  }
}

/* ─── Skill Card ─── */
function SkillCard({
  category,
  index,
}: {
  category: SkillCategory;
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const variants = getAnimationVariants(category.animation);
  const CategoryIcon = category.icon;

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative p-6 md:p-8 rounded-2xl transition-all duration-500 hover:border-white/15"
      style={{
        backgroundColor: "#111111",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      {/* Category header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <CategoryIcon className="w-5 h-5" style={{ color: "#555555" }} />
          <span
            className="text-xs font-medium tracking-widest uppercase"
            style={{ fontFamily: "'Inter', sans-serif", color: "#555555" }}
          >
            {category.number}
          </span>
        </div>
        {category.proficiency && (
          <span
            className="px-3 py-1 rounded-full text-xs font-medium"
            style={{
              backgroundColor: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "#9CA3AF",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            {category.proficiency}
          </span>
        )}
      </div>

      {/* Title */}
      <h3
        className="text-lg md:text-xl font-semibold mb-6"
        style={{ fontFamily: "'Poppins', sans-serif", color: "#ffffff" }}
      >
        {category.title}
      </h3>

      {/* Skills grid */}
      <div className="flex flex-wrap gap-4">
        {category.skills.map((skill) => {
          const SkillIcon = skill.icon;
          return (
            <motion.div
              key={skill.name}
              className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 cursor-default group/skill"
              style={{
                backgroundColor: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
              whileHover={{
                scale: 1.05,
                y: -3,
                boxShadow: "0 8px 25px rgba(255,255,255,0.05)",
                borderColor: "rgba(255,255,255,0.2)",
              }}
              transition={{ duration: 0.25 }}
            >
              <SkillIcon
                className="w-5 h-5 transition-all duration-300 group-hover/skill:rotate-6 group-hover/skill:brightness-150"
                style={{ color: "#9CA3AF" }}
              />
              <span
                className="text-sm font-medium"
                style={{ fontFamily: "'Inter', sans-serif", color: "#cccccc" }}
              >
                {skill.name}
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

/* ─── Main Skills Section ─── */
export function Skills() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-80px" });
  const spotlightRef = useRef(null);
  const isSpotlightInView = useInView(spotlightRef, { once: true, margin: "-60px" });

  return (
    <section
      id="skills"
      className="relative overflow-hidden py-24 md:py-32"
      style={{ backgroundColor: "#0A0A0A" }}
      data-testid="section-skills"
    >
      <div className="w-full mx-auto px-6 md:px-10 lg:px-16 xl:px-20 relative z-10">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          className="mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Poppins', sans-serif", color: "#ffffff" }}
          >
            Technical Skills
          </h2>
          <p
            className="text-base md:text-lg mb-6 max-w-2xl"
            style={{ fontFamily: "'Inter', sans-serif", color: "#9CA3AF" }}
          >
            Technologies, tools, and concepts I use to design, build, and deploy
            modern applications.
          </p>
          <div
            className="w-16 h-[2px] rounded-full"
            style={{ backgroundColor: "#333333" }}
          />
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {categories.map((category, index) => (
            <SkillCard key={category.id} category={category} index={index} />
          ))}
        </div>

        {/* Currently Focused On - Spotlight */}
        <motion.div
          ref={spotlightRef}
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isSpotlightInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h3
            className="text-xl md:text-2xl font-semibold mb-8"
            style={{ fontFamily: "'Poppins', sans-serif", color: "#ffffff" }}
          >
            Currently Focused On
          </h3>

          <div className="flex flex-wrap justify-center gap-4">
            {focusedSkills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isSpotlightInView ? { opacity: 1, scale: 1 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.3 + index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative px-6 py-3 rounded-full text-sm font-semibold cursor-default overflow-hidden"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  backgroundColor: "rgba(255,255,255,0.04)",
                  color: "#ffffff",
                }}
              >
                {/* Animated glow border */}
                <span
                  className="absolute inset-0 rounded-full"
                  style={{
                    padding: "1px",
                    background:
                      "linear-gradient(135deg, rgba(255,255,255,0.2), rgba(255,255,255,0.05), rgba(255,255,255,0.2))",
                    backgroundSize: "200% 200%",
                    animation: "glowShift 3s ease-in-out infinite",
                    WebkitMask:
                      "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    WebkitMaskComposite: "xor",
                    maskComposite: "exclude",
                  }}
                />
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* CSS for animated glow */}
      <style>{`
        @keyframes glowShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </section>
  );
}
