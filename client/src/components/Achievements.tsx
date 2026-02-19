import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Trophy, Award, Code, BookOpen } from "lucide-react";

const achievements = [
  {
    id: 1,
    title: "First Prize in TechFeud",
    event: "Technovegenza",
    description: "Won first place in a competitive tech event showcasing problem-solving and technical skills.",
    icon: Trophy,
    color: "#FFD700",
  },
  {
    id: 2,
    title: "Research Paper Presentation",
    event: "ICCCSS 2025",
    description: "Presented 'CareTalk' research paper at the International Conference on Computer, Communication and Social Sciences.",
    icon: Award,
    color: "#9B6FCC",
  },
  {
    id: 3,
    title: "1081+ Coding Problems Solved",
    event: "Multiple Platforms",
    description: "Solved over 1081 coding problems across LeetCode, CodeChef, GFG, HackerRank, CodeStudio, and Codeforces.",
    icon: Code,
    color: "#4CAF50",
  },
  {
    id: 4,
    title: "NPTEL Certified",
    event: "Problem Solving through C",
    description: "Successfully completed NPTEL certification course on Problem Solving through C programming.",
    icon: BookOpen,
    color: "#2196F3",
  },
];

export function Achievements() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="achievements"
      className="py-20 md:py-32 bg-card/30"
      ref={ref}
      data-testid="section-achievements"
    >
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-achievements-title">
            My <span className="gradient-text">Achievements</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Milestones and recognitions along my journey
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-purple-400 to-pink-400 md:-translate-x-1/2" />

            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className={`relative flex items-center gap-8 mb-12 last:mb-0 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                  data-testid={`achievement-${achievement.id}`}
                >
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-primary md:-translate-x-1/2 z-10 ring-4 ring-background" />

                  <div className={`hidden md:block md:w-1/2 ${isLeft ? "text-right pr-12" : "text-left pl-12"}`}>
                    <span className="text-sm text-muted-foreground font-medium">
                      {achievement.event}
                    </span>
                  </div>

                  <div className={`ml-16 md:ml-0 md:w-1/2 ${isLeft ? "md:pl-12" : "md:pr-12"}`}>
                    <div className="glass-card rounded-2xl p-6 transition-all duration-300 hover:shadow-lg glass-card-hover">
                      <div className="flex items-start gap-4">
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${achievement.color}20` }}
                        >
                          <Icon
                            className="w-6 h-6"
                            style={{ color: achievement.color }}
                          />
                        </div>
                        <div>
                          <span className="md:hidden text-xs text-muted-foreground font-medium block mb-1">
                            {achievement.event}
                          </span>
                          <h3 className="text-lg font-semibold mb-2">
                            {achievement.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {achievement.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
