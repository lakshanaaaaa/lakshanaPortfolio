import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  SiC, SiCplusplus, SiPython, SiHtml5, SiCss3, 
  SiJavascript, SiReact, SiNextdotjs, SiSpring, SiApachemaven,
  SiMysql, SiMongodb, SiGit, SiGithub, SiFirebase, SiCloudinary
} from "react-icons/si";
import { Coffee, Code } from "lucide-react";

const skillCategories = [
  {
    title: "Languages",
    skills: [
      { name: "C", icon: SiC },
      { name: "C++", icon: SiCplusplus },
      { name: "Java", icon: Coffee },
      { name: "Python", icon: SiPython },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss3 },
      { name: "JavaScript", icon: SiJavascript },
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Spring Boot", icon: SiSpring },
      { name: "Maven", icon: SiApachemaven },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "SQL", icon: SiMysql },
      { name: "MongoDB", icon: SiMongodb },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
    ],
  },
  {
    title: "Cloud & Media",
    skills: [
      { name: "Firebase", icon: SiFirebase },
      { name: "Cloudinary", icon: SiCloudinary },
    ],
  },
];

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="skills"
      className="py-20 md:py-32 bg-card/30"
      ref={ref}
      data-testid="section-skills"
    >
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-skills-title">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Technologies and tools I work with
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card rounded-3xl overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/50">
                    <th className="text-left py-4 px-6 font-semibold text-primary">Category</th>
                    <th className="text-left py-4 px-6 font-semibold text-primary">Technologies</th>
                  </tr>
                </thead>
                <tbody>
                  {skillCategories.map((category, categoryIndex) => (
                    <motion.tr
                      key={category.title}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                      className="border-b border-border/30 hover:bg-primary/5 transition-colors"
                      data-testid={`skills-category-${category.title.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      <td className="py-5 px-6 font-medium text-muted-foreground whitespace-nowrap align-top">
                        {category.title}
                      </td>
                      <td className="py-5 px-6">
                        <div className="flex flex-wrap gap-3">
                          {category.skills.map((skill, skillIndex) => {
                            const Icon = skill.icon;
                            return (
                              <motion.div
                                key={skill.name}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                                transition={{
                                  duration: 0.4,
                                  delay: categoryIndex * 0.1 + skillIndex * 0.05,
                                }}
                                whileHover={{ scale: 1.05, y: -2 }}
                                className="glass-card px-4 py-2 rounded-full flex items-center gap-2 cursor-default transition-all duration-300 hover:shadow-lg glow-border-intense"
                                data-testid={`skill-${skill.name.toLowerCase().replace(/\s+/g, '-')}`}
                              >
                                <Icon className="w-4 h-4 text-primary" />
                                <span className="font-medium text-sm">{skill.name}</span>
                              </motion.div>
                            );
                          })}
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
