import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Trophy, ExternalLink } from "lucide-react";
import {
  SiLeetcode,
  SiCodechef,
  SiGithub,
  SiGeeksforgeeks,
  SiHackerrank,
  SiCodeforces,
} from "react-icons/si";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";

/* ─── Skill Badges Data ─── */
const skillBadges = [
  {
    id: 1,
    title: "Gold in C",
    icon: Code,
    iconColor: "#FFD700",
    iconBg: "rgba(255, 215, 0, 0.1)",
  },
  {
    id: 2,
    title: "Silver in Problem Solving",
    icon: Code,
    iconColor: "#C0C0C0",
    iconBg: "rgba(192, 192, 192, 0.1)",
  },
  {
    id: 3,
    title: "Bronze in Python",
    icon: Code,
    iconColor: "#CD7F32",
    iconBg: "rgba(205, 127, 50, 0.1)",
  },
  {
    id: 4,
    title: "Bronze in SQL",
    icon: Code,
    iconColor: "#CD7F32",
    iconBg: "rgba(205, 127, 50, 0.1)",
  },
  {
    id: 5,
    title: "Master",
    subtitle: "1 in DSA topics (Tries)",
    source: "from CodeStudio",
    icon: Trophy,
    iconColor: "#9B59B6",
    iconBg: "rgba(155, 89, 182, 0.1)",
  },
  {
    id: 6,
    title: "Specialist",
    subtitle: "2 in DSA topics (Hash Table, Tries)",
    source: "from CodeStudio",
    icon: Trophy,
    iconColor: "#E67E22",
    iconBg: "rgba(230, 126, 34, 0.1)",
  },
  {
    id: 7,
    title: "Achiever",
    subtitle: "4 in DSA topics (Arrays, DFS, Hash Table)",
    source: "from CodeStudio",
    icon: Trophy,
    iconColor: "#3498DB",
    iconBg: "rgba(52, 152, 219, 0.1)",
  },
];

/* ─── Contest Participation Data ─── */
const contestData = [
  { name: "LeetCode", Contests: 50 },
  { name: "CodeChef", Contests: 105 },
  { name: "Codeforces", Contests: 7 },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

/* ─── Coding Platforms Data ─── */
const platforms = [
  {
    name: "LeetCode",
    username: "lakshanasampath",
    stat: "Top 8.04%",
    subStat: "Max Rating 1787",
    icon: SiLeetcode,
    url: "https://leetcode.com/lakshanasampath",
  },
  {
    name: "CodeChef",
    username: "lakshana11",
    stat: "1789",
    subStat: "3★ Coder",
    icon: SiCodechef,
    url: "https://www.codechef.com/users/lakshana11",
  },
  {
    name: "GitHub",
    username: "lakshanaaaaa",
    stat: "Active",
    subStat: "Open Source",
    icon: SiGithub,
    url: "https://github.com/lakshanaaaaa",
  },
  {
    name: "GeeksforGeeks",
    username: "lakshanasaapua",
    stat: "89",
    subStat: "Problems Solved",
    icon: SiGeeksforgeeks,
    url: "https://www.geeksforgeeks.org/user/lakshanasaapua",
  },
  {
    name: "HackerRank",
    username: "lakshanasampath1",
    stat: "66",
    subStat: "Problems (via Codolio)",
    icon: SiHackerrank,
    url: "https://www.hackerrank.com/lakshanasampath1",
  },
  {
    name: "Codeforces",
    username: "lakshanaSampath",
    stat: "Newbie",
    subStat: "Competitive",
    icon: SiCodeforces,
    url: "https://codeforces.com/profile/lakshanaSampath",
  },
  {
    name: "CodeStudio",
    username: "lakshanasampath",
    stat: "45",
    subStat: "Problems (via Codolio)",
    icon: SiGithub,
    url: "https://www.codingninjas.com/studio/profile/lakshanasampath",
  },
];

/* ─── Main Performance Section ─── */
export function Achievements() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-80px" });
  const badgesRef = useRef(null);
  const isBadgesInView = useInView(badgesRef, { once: true, margin: "-60px" });
  const contestRef = useRef(null);
  const isContestInView = useInView(contestRef, { once: true, margin: "-60px" });
  const platformsRef = useRef(null);
  const isPlatformsInView = useInView(platformsRef, { once: true, margin: "-60px" });

  return (
    <section
      id="achievements"
      className="relative overflow-hidden py-24 md:py-32"
      style={{ backgroundColor: "#0A0A0A" }}
      data-testid="section-achievements"
    >
      <div className="w-full mx-auto px-6 md:px-10 lg:px-16 xl:px-20 relative z-10">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          className="mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Poppins', sans-serif", color: "#ffffff" }}
            data-testid="text-achievements-title"
          >
            Performance
          </h2>
          <p
            className="text-base md:text-lg mb-6 max-w-2xl"
            style={{ fontFamily: "'Inter', sans-serif", color: "#9CA3AF" }}
          >
            Skill badges, achievements, and competitive programming contest
            history.
          </p>
          <div
            className="w-16 h-[2px] rounded-full"
            style={{ backgroundColor: "#333333" }}
          />
        </motion.div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* ─── Skill Badges & Achievements ─── */}
          <motion.div
            ref={badgesRef}
            className="rounded-2xl p-6 md:p-8"
            style={{
              backgroundColor: "#111111",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
            variants={fadeUp}
            initial="hidden"
            animate={isBadgesInView ? "visible" : "hidden"}
          >
            <h3
              className="text-xl font-semibold mb-6"
              style={{ fontFamily: "'Poppins', sans-serif", color: "#ffffff" }}
            >
              Skill Badges & Achievements
            </h3>

            <div className="space-y-0">
              {skillBadges.map((badge, index) => {
                const Icon = badge.icon;
                return (
                  <motion.div
                    key={badge.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isBadgesInView ? { opacity: 1, x: 0 } : {}}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex items-center gap-4 py-4 border-b last:border-b-0"
                    style={{ borderColor: "rgba(255,255,255,0.06)" }}
                  >
                    {/* Icon */}
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: badge.iconBg }}
                    >
                      <Icon
                        className="w-4 h-4"
                        style={{ color: badge.iconColor }}
                      />
                    </div>

                    {/* Content */}
                    <div>
                      <p
                        className="text-sm font-semibold"
                        style={{
                          fontFamily: "'Poppins', sans-serif",
                          color: "#ffffff",
                        }}
                      >
                        {badge.title}
                      </p>
                      {badge.subtitle && (
                        <p
                          className="text-xs mt-0.5"
                          style={{
                            fontFamily: "'Inter', sans-serif",
                            color: "#9CA3AF",
                          }}
                        >
                          {badge.subtitle}
                        </p>
                      )}
                      {badge.source && (
                        <p
                          className="text-xs mt-0.5"
                          style={{
                            fontFamily: "'Inter', sans-serif",
                            color: "#555555",
                          }}
                        >
                          {badge.source}
                        </p>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* ─── Contest Participation ─── */}
          <motion.div
            ref={contestRef}
            className="rounded-2xl p-6 md:p-8"
            style={{
              backgroundColor: "#111111",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
            variants={fadeUp}
            initial="hidden"
            animate={isContestInView ? "visible" : "hidden"}
          >
            <h3
              className="text-xl font-semibold mb-6"
              style={{ fontFamily: "'Poppins', sans-serif", color: "#ffffff" }}
            >
              Contest Participation
            </h3>

            {/* Bar Chart */}
            <div className="w-full h-[280px] mb-6">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={contestData}
                  margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(255,255,255,0.06)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: "#9CA3AF", fontSize: 12, fontFamily: "'Inter', sans-serif" }}
                    axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: "#9CA3AF", fontSize: 12, fontFamily: "'Inter', sans-serif" }}
                    axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
                    tickLine={false}
                  />
                  <Legend
                    wrapperStyle={{
                      color: "#9CA3AF",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "12px",
                    }}
                  />
                  <Bar
                    dataKey="Contests"
                    fill="#ffffff"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={60}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Total contests stat */}
            <div className="text-center pt-4 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
              <Trophy className="w-6 h-6 mx-auto mb-2" style={{ color: "#9CA3AF" }} />
              <p
                className="text-3xl font-bold"
                style={{ fontFamily: "'Poppins', sans-serif", color: "#ffffff" }}
              >
                162+
              </p>
              <p
                className="text-sm"
                style={{ fontFamily: "'Inter', sans-serif", color: "#9CA3AF" }}
              >
                Total Contests
              </p>
            </div>
          </motion.div>
        </div>

        {/* ─── Coding Platforms - Horizontal Row ─── */}
        <motion.div
          ref={platformsRef}
          className="mt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isPlatformsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h3
            className="text-xl font-semibold mb-6"
            style={{ fontFamily: "'Poppins', sans-serif", color: "#ffffff" }}
          >
            Competitive Programming
          </h3>
          <p
            className="text-sm mb-8"
            style={{ fontFamily: "'Inter', sans-serif", color: "#666666" }}
          >
            My coding profiles across various platforms
          </p>

          <div className="flex flex-wrap gap-4">
            {platforms.map((platform, index) => {
              const Icon = platform.icon;
              return (
                <motion.a
                  key={platform.name}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isPlatformsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex items-center gap-3 px-5 py-3 rounded-xl transition-all duration-300 hover:scale-[1.03] hover:border-white/20 hover:-translate-y-1"
                  style={{
                    backgroundColor: "#111111",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <Icon
                    className="w-5 h-5 flex-shrink-0 transition-colors duration-300 group-hover:text-white"
                    style={{ color: "#9CA3AF" }}
                  />
                  <div className="flex flex-col">
                    <span
                      className="text-sm font-medium"
                      style={{
                        fontFamily: "'Poppins', sans-serif",
                        color: "#ffffff",
                      }}
                    >
                      {platform.name}
                    </span>
                    <span
                      className="text-xs"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        color: "#555555",
                      }}
                    >
                      {platform.stat} · {platform.subStat}
                    </span>
                  </div>
                  <ExternalLink
                    className="w-3.5 h-3.5 ml-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ color: "#555555" }}
                  />
                </motion.a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
