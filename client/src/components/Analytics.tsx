import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import {
  PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, AreaChart, Area, BarChart, Bar, Legend
} from "recharts";
import { Award, Target, Code, Trophy } from "lucide-react";

const leetcodeProblems = [
  { name: "Easy", value: 380, color: "hsl(142, 55%, 50%)" },
  { name: "Medium", value: 520, color: "hsl(45, 90%, 55%)" },
  { name: "Hard", value: 200, color: "hsl(0, 65%, 55%)" },
];

const leetcodeRating = [
  { month: "Jan", rating: 1450 },
  { month: "Feb", rating: 1520 },
  { month: "Mar", rating: 1580 },
  { month: "Apr", rating: 1620 },
  { month: "May", rating: 1680 },
  { month: "Jun", rating: 1720 },
  { month: "Jul", rating: 1750 },
  { month: "Aug", rating: 1787 },
];

const codechefRating = [
  { month: "Jan", rating: 1200 },
  { month: "Feb", rating: 1280 },
  { month: "Mar", rating: 1320 },
  { month: "Apr", rating: 1380 },
  { month: "May", rating: 1420 },
  { month: "Jun", rating: 1450 },
  { month: "Jul", rating: 1477 },
];

const platformComparison = [
  { name: "LeetCode", problems: 450, color: "hsl(275, 60%, 55%)" },
  { name: "CodeChef", problems: 180, color: "hsl(260, 55%, 58%)" },
  { name: "GFG", problems: 280, color: "hsl(285, 50%, 55%)" },
  { name: "HackerRank", problems: 120, color: "hsl(250, 48%, 60%)" },
  { name: "Codeforces", problems: 70, color: "hsl(295, 52%, 58%)" },
];

const contestData = [
  { name: "LeetCode", contests: 45, avgRank: 2500 },
  { name: "CodeChef", contests: 25, avgRank: 1800 },
  { name: "Codeforces", contests: 15, avgRank: 3500 },
];

const badges = [
  { name: "Gold in C", color: "#FFD700", icon: Award },
  { name: "Silver in Problem Solving", color: "#C0C0C0", icon: Target },
  { name: "Bronze in Python", color: "#CD7F32", icon: Code },
];

const generateHeatmapData = () => {
  const weeks = 12;
  const days = 7;
  const data = [];
  for (let w = 0; w < weeks; w++) {
    for (let d = 0; d < days; d++) {
      data.push({
        week: w,
        day: d,
        value: Math.floor(Math.random() * 10),
      });
    }
  }
  return data;
};

function CountUpNumber({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    
    let startTime: number;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}</span>;
}

function GlassCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`glass-card rounded-2xl p-6 transition-all duration-300 hover:shadow-lg ${className}`}>
      {children}
    </div>
  );
}

function GitHubHeatmap() {
  const heatmapData = generateHeatmapData();
  const dayLabels = ["S", "M", "T", "W", "T", "F", "S"];

  const getColor = (value: number) => {
    if (value === 0) return "hsl(var(--muted))";
    if (value <= 2) return "hsl(275, 60%, 85%)";
    if (value <= 4) return "hsl(275, 60%, 72%)";
    if (value <= 6) return "hsl(275, 60%, 58%)";
    return "hsl(275, 60%, 45%)";
  };

  return (
    <div className="flex gap-1">
      <div className="flex flex-col gap-1 mr-1">
        {dayLabels.map((day, i) => (
          <div key={i} className="text-xs text-muted-foreground h-3 flex items-center">
            {i % 2 === 0 ? day : ""}
          </div>
        ))}
      </div>
      <div className="flex gap-1">
        {Array.from({ length: 12 }).map((_, weekIndex) => (
          <div key={weekIndex} className="flex flex-col gap-1">
            {Array.from({ length: 7 }).map((_, dayIndex) => {
              const dataPoint = heatmapData.find(
                (d) => d.week === weekIndex && d.day === dayIndex
              );
              return (
                <motion.div
                  key={dayIndex}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: weekIndex * 0.02 + dayIndex * 0.01 }}
                  className="w-3 h-3 rounded-sm cursor-pointer transition-all duration-200 hover:ring-2 hover:ring-primary/50"
                  style={{ backgroundColor: getColor(dataPoint?.value || 0) }}
                  title={`${dataPoint?.value || 0} contributions`}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card rounded-lg p-3 text-sm">
        <p className="font-medium">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} style={{ color: entry.color }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function Analytics() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="analytics"
      className="py-20 md:py-32 bg-card/30"
      ref={ref}
      data-testid="section-analytics"
    >
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-analytics-title">
            Performance <span className="gradient-text">Analytics</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Visualizing my coding journey with data
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <GlassCard>
              <h3 className="text-lg font-semibold mb-4" data-testid="chart-leetcode-problems">LeetCode Problems</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={leetcodeProblems}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {leetcodeProblems.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <GlassCard>
              <h3 className="text-lg font-semibold mb-4" data-testid="chart-rating-progression">Rating Progression</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={leetcodeRating}>
                    <defs>
                      <linearGradient id="colorRating" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(275, 60%, 55%)" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(275, 60%, 55%)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} domain={[1400, 1900]} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="rating"
                      name="LeetCode Rating"
                      stroke="hsl(275, 60%, 55%)"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#colorRating)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <GlassCard>
              <h3 className="text-lg font-semibold mb-4" data-testid="chart-codechef-rating">CodeChef Rating</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={codechefRating}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} domain={[1100, 1600]} />
                    <Tooltip content={<CustomTooltip />} />
                    <Line
                      type="monotone"
                      dataKey="rating"
                      name="CodeChef Rating"
                      stroke="hsl(260, 55%, 58%)"
                      strokeWidth={3}
                      dot={{ fill: "hsl(260, 55%, 58%)", strokeWidth: 2 }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 text-center">
                <span className="text-2xl font-bold text-primary">1477</span>
                <span className="text-muted-foreground ml-2">Max Rating (2★)</span>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <GlassCard>
              <h3 className="text-lg font-semibold mb-4" data-testid="chart-github-heatmap">GitHub Contributions</h3>
              <div className="flex justify-center py-4">
                <GitHubHeatmap />
              </div>
              <div className="flex items-center justify-center gap-2 mt-4 text-sm text-muted-foreground">
                <span>Less</span>
                {[0, 2, 4, 6, 8].map((level) => (
                  <div
                    key={level}
                    className="w-3 h-3 rounded-sm"
                    style={{
                      backgroundColor:
                        level === 0
                          ? "hsl(var(--muted))"
                          : `hsl(275, 60%, ${85 - level * 5}%)`,
                    }}
                  />
                ))}
                <span>More</span>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <GlassCard className="flex flex-col items-center justify-center h-full">
              <h3 className="text-lg font-semibold mb-6" data-testid="chart-total-problems">Total Problems Solved</h3>
              <div className="relative w-48 h-48">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="hsl(var(--muted))"
                    strokeWidth="8"
                  />
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="hsl(275, 60%, 55%)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={264}
                    initial={{ strokeDashoffset: 264 }}
                    animate={isInView ? { strokeDashoffset: 264 * 0.08 } : {}}
                    transition={{ duration: 2, ease: "easeOut" }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold gradient-text">
                    <CountUpNumber end={1100} />+
                  </span>
                  <span className="text-sm text-muted-foreground">Problems</span>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="lg:col-span-2"
          >
            <GlassCard>
              <h3 className="text-lg font-semibold mb-4" data-testid="chart-platform-comparison">Platform Activity</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={platformComparison} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis dataKey="name" type="category" stroke="hsl(var(--muted-foreground))" fontSize={12} width={80} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="problems" name="Problems Solved" radius={[0, 8, 8, 0]}>
                      {platformComparison.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <GlassCard>
              <h3 className="text-lg font-semibold mb-4" data-testid="chart-badges">Skill Badges</h3>
              <div className="space-y-4">
                {badges.map((badge, index) => {
                  const Icon = badge.icon;
                  return (
                    <motion.div
                      key={badge.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.7 + index * 0.1 }}
                      className="flex items-center gap-4 p-4 rounded-xl bg-card/50 transition-all duration-300 hover:shadow-md"
                      style={{
                        boxShadow: `0 0 20px ${badge.color}20`,
                      }}
                    >
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${badge.color}20` }}
                      >
                        <Icon className="w-6 h-6" style={{ color: badge.color }} />
                      </div>
                      <span className="font-medium">{badge.name}</span>
                    </motion.div>
                  );
                })}
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="lg:col-span-2"
          >
            <GlassCard>
              <h3 className="text-lg font-semibold mb-4" data-testid="chart-contests">Contest Participation</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={contestData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Bar dataKey="contests" name="Contests" fill="hsl(275, 60%, 55%)" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-8 mt-4">
                <div className="text-center">
                  <Trophy className="w-6 h-6 text-primary mx-auto mb-1" />
                  <span className="text-2xl font-bold">85+</span>
                  <p className="text-sm text-muted-foreground">Total Contests</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
