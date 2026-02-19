import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink } from "lucide-react";
import { 
  SiLeetcode, SiCodechef, SiGithub, SiGeeksforgeeks, 
  SiHackerrank, SiCodeforces 
} from "react-icons/si";

const platforms = [
  {
    name: "LeetCode",
    username: "lakshanasampath",
    stat: "Top 8.04%",
    subStat: "Max Rating 1787",
    icon: SiLeetcode,
    url: "https://leetcode.com/lakshanasampath",
    color: "#FFA116",
  },
  {
    name: "CodeChef",
    username: "lakshana11",
    stat: "1789",
    subStat: "3★ Coder",
    icon: SiCodechef,
    url: "https://www.codechef.com/users/lakshana11",
    color: "#5B4638",
  },
  {
    name: "GitHub",
    username: "lakshanaaaaa",
    stat: "Active",
    subStat: "Open Source",
    icon: SiGithub,
    url: "https://github.com/lakshanaaaaa",
    color: "#333",
  },
  {
    name: "GeeksforGeeks",
    username: "lakshanasaapua",
    stat: "89",
    subStat: "Problems Solved",
    icon: SiGeeksforgeeks,
    url: "https://www.geeksforgeeks.org/user/lakshanasaapua",
    color: "#2F8D46",
  },
  {
    name: "HackerRank",
    username: "lakshanasampath1",
    stat: "66",
    subStat: "Problems (via Codolio)",
    icon: SiHackerrank,
    url: "https://www.hackerrank.com/lakshanasampath1",
    color: "#00EA64",
  },
  {
    name: "Codeforces",
    username: "lakshanaSampath",
    stat: "Newbie",
    subStat: "Competitive",
    icon: SiCodeforces,
    url: "https://codeforces.com/profile/lakshanaSampath",
    color: "#1F8ACB",
  },
  {
    name: "CodeStudio",
    username: "lakshanasampath",
    stat: "45",
    subStat: "Problems (via Codolio)",
    icon: SiGithub, // Placeholder icon since CodeStudio icon not available
    url: "https://www.codingninjas.com/studio/profile/lakshanasampath",
    color: "#FF6B35",
  },
];

export function CPStats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="cpstats"
      className="py-20 md:py-32 bg-background"
      ref={ref}
      data-testid="section-cpstats"
    >
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-cpstats-title">
            Competitive <span className="gradient-text">Programming</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            My coding profiles across various platforms
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {platforms.map((platform, index) => {
            const Icon = platform.icon;
            return (
              <motion.a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group glass-card rounded-2xl p-6 transition-all duration-300 hover:shadow-xl glass-card-hover cursor-pointer"
                data-testid={`card-platform-${platform.name.toLowerCase()}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${platform.color}15` }}
                  >
                    <Icon
                      className="w-7 h-7 transition-colors"
                      style={{ color: platform.color }}
                    />
                  </div>
                  <ExternalLink className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all duration-300" />
                </div>

                <h3 className="text-lg font-semibold mb-1 group-hover:text-primary transition-colors">
                  {platform.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  @{platform.username}
                </p>

                <div className="flex items-baseline gap-2">
                  <span
                    className="text-2xl font-bold"
                    style={{ color: platform.color }}
                  >
                    {platform.stat}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {platform.subStat}
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
