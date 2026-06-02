import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import {
  PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, AreaChart, Area, BarChart, Bar, Legend
} from "recharts";
import { Award, Target, Code, Trophy, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getQueryFn } from "@/lib/queryClient";

interface AnalyticsData {
  leetcode: {
    totalSolved: number;
    easySolved: number;
    mediumSolved: number;
    hardSolved: number;
    ranking: number;
    rating: number;
    contestRating: number;
    contestAttended: number;
  } | null;
  github: {
    contributions: number;
    repositories: number;
    stars: number;
    contributionsData: Array<{ week: number; day: number; value: number }>;
  } | null;
  codechef: {
    rating: number;
    stars: string;
    problemsSolved: number;
    contests: number;
  } | null;
  gfg: {
    problemsSolved: number;
  } | null;
  codeforces: {
    rating: number;
    rank: string;
    problemsSolved: number;
    contests: number;
  } | null;
  hackerrank: {
    problemsSolved: number;
    badges: Array<{ name: string; description: string }>;
    certificates: Array<{ name: string }>;
  } | null;
  codestudio: {
    problemsSolved: number;
    badges: Array<{ name: string; description: string }>;
    achievements: Array<{ name: string }>;
  } | null;
  totalProblems: number;
  platformComparison: Array<{ name: string; problems: number; color: string }>;
  leetcodeRatingProgression: Array<{ month: string; rating: number }> | null;
  codechefRatingProgression: Array<{ month: string; rating: number }> | null;
}

// Fallback data in case API fails - using correct values from actual LeetCode profile
const fallbackLeetcodeProblems = [
  { name: "Easy", value: 165, color: "hsl(142, 55%, 50%)" },
  { name: "Medium", value: 135, color: "hsl(45, 90%, 55%)" },
  { name: "Hard", value: 10, color: "hsl(0, 65%, 55%)" },
];

// Based on actual LeetCode profile: peak 1787, current 1671
const fallbackLeetcodeRating = [
  { month: "May", rating: 1331 },
  { month: "Jun", rating: 1450 },
  { month: "Jul", rating: 1520 },
  { month: "Aug", rating: 1650 },
  { month: "Sep", rating: 1750 },
  { month: "Oct", rating: 1787 },
  { month: "Nov", rating: 1720 },
  { month: "Dec", rating: 1671 },
];

// Based on actual CodeChef profile: current 1478
const fallbackCodechefRating = [
  { month: "Jun", rating: 1200 },
  { month: "Jul", rating: 1280 },
  { month: "Aug", rating: 1350 },
  { month: "Sep", rating: 1420 },
  { month: "Oct", rating: 1450 },
  { month: "Nov", rating: 1478 },
  { month: "Dec", rating: 1478 },
];

// Correct values from actual profiles: Total ~1081 problems
// LeetCode: 310, CodeChef: 572, GFG: 56, HackerRank: 66, CodeStudio: 45, Codeforces: 32
// Using consistent purple color for all platforms
const fallbackPlatformComparison = [
  { name: "LeetCode", problems: 310, color: "hsl(275, 60%, 55%)" },
  { name: "CodeChef", problems: 572, color: "hsl(275, 60%, 55%)" },
  { name: "GFG", problems: 56, color: "hsl(275, 60%, 55%)" },
  { name: "HackerRank", problems: 66, color: "hsl(275, 60%, 55%)" },
  { name: "CodeStudio", problems: 45, color: "hsl(275, 60%, 55%)" },
  { name: "Codeforces", problems: 32, color: "hsl(275, 60%, 55%)" },
];

// Correct contest counts from codolio.com
const contestData = [
  { name: "LeetCode", contests: 27, avgRank: 2500 },
  { name: "CodeChef", contests: 104, avgRank: 1800 },
  { name: "Codeforces", contests: 3, avgRank: 3500 },
];

// Badges will be dynamically generated from analytics data
interface BadgeItem {
  name: string;
  color: string;
  icon: React.ComponentType<any>;
  description?: string;
  platform?: string;
}

const defaultBadges: BadgeItem[] = [
  { name: "Gold in C", color: "#FFD700", icon: Award },
  { name: "Silver in Problem Solving", color: "#C0C0C0", icon: Target },
  { name: "Bronze in Python", color: "#CD7F32", icon: Code },
  { name: "Bronze in SQL", color: "#CD7F32", icon: Code },
];

const generateHeatmapData = (contributionsData?: Array<{ week: number; day: number; value: number }>) => {
  if (contributionsData && contributionsData.length > 0) {
    return contributionsData;
  }
  
  // Fallback: generate random data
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

function GitHubHeatmap({ contributionsData }: { contributionsData?: Array<{ week: number; day: number; value: number }> }) {
  const heatmapData = generateHeatmapData(contributionsData);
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

  // Fetch analytics data - force fresh data
  const { data: analyticsResponse, isLoading, error } = useQuery<{ success: boolean; data: AnalyticsData }>({
    queryKey: ["/api/analytics"],
    queryFn: getQueryFn<{ success: boolean; data: AnalyticsData }>({ on401: "throw" }),
    refetchInterval: 5 * 60 * 1000, // Refetch every 5 minutes
    staleTime: 0, // Always consider data stale to force fresh fetch
    refetchOnMount: true, // Always refetch on mount
    refetchOnWindowFocus: true, // Refetch when window gains focus
  });

  const analytics = (analyticsResponse as { success: boolean; data: AnalyticsData } | undefined)?.data;

  // Use data from API - no fallbacks
  const leetcodeEasy = analytics?.leetcode?.easySolved || 0;
  const leetcodeMedium = analytics?.leetcode?.mediumSolved || 0;
  const leetcodeHard = analytics?.leetcode?.hardSolved || 0;
  
  const leetcodeProblems = [
    { name: "Easy", value: leetcodeEasy, color: "hsl(142, 55%, 50%)" },
    { name: "Medium", value: leetcodeMedium, color: "hsl(45, 90%, 55%)" },
    { name: "Hard", value: leetcodeHard, color: "hsl(0, 65%, 55%)" },
  ];

  const leetcodeRating = analytics?.leetcodeRatingProgression || [];
  const codechefRating = analytics?.codechefRatingProgression || [];
  
  // Use scraped values from API
  const platformComparison = analytics?.platformComparison || [];
  const totalProblems = analytics?.totalProblems || 0;
  const codechefMaxRating = analytics?.codechef?.rating || 0;
  
  // Use scraped contest counts
  const leetcodeContests = analytics?.leetcode?.contestAttended || 0;
  const codechefContests = analytics?.codechef?.contests || 0;
  const codeforcesContests = analytics?.codeforces?.contests || 0;
  
  // Collect badges from all platforms (excluding HackerRank as requested)
  // Add CodeStudio DSA badges: 1 Master, 2 Specialist, 4 Achiever
  const codeStudioDSABadges: BadgeItem[] = [
    { name: "Master", color: "#9B59B6", icon: Trophy, description: "1 in DSA topics (Tries)", platform: "CodeStudio" },
    { name: "Specialist", color: "#F39C12", icon: Trophy, description: "2 in DSA topics (Hash Table, Tries)", platform: "CodeStudio" },
    { name: "Achiever", color: "#3498DB", icon: Trophy, description: "4 in DSA topics (Arrays, DFS, Hash Table)", platform: "CodeStudio" },
  ];
  
  const allBadges: BadgeItem[] = [
    ...defaultBadges,
    ...codeStudioDSABadges,
    // Removed HackerRank badges as requested - only include CodeStudio badges from API if they exist
    ...(analytics?.codestudio?.badges?.filter(b => !b.name.includes("HackerRank")).map((b, i) => ({
      name: b.name,
      color: i % 2 === 0 ? "#FF6B35" : "#F7931E",
      icon: Award,
      description: b.description,
      platform: "CodeStudio",
    })) || []),
  ];

  // Update contest data with real values
  const contestDataWithReal = [
    { name: "LeetCode", contests: leetcodeContests, avgRank: 2500 },
    { name: "CodeChef", contests: codechefContests, avgRank: 1800 },
    { name: "Codeforces", contests: codeforcesContests, avgRank: 3500 },
  ];

  if (isLoading) {
    return (
      <section
        id="analytics"
        className="py-20 md:py-32 bg-card/30"
        ref={ref}
        data-testid="section-analytics"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Performance <span className="gradient-text">Analytics</span>
            </h2>
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <Loader2 className="w-5 h-5 animate-spin" />
              <p>Loading real-time data...</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    console.error("Error loading analytics:", error);
    // Continue with fallback data - don't show error to user, just use fallback
  }

  return (
    <section
      id="analytics"
      className="py-20 md:py-32 bg-card/30"
      ref={ref}
      data-testid="section-analytics"
    >
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 80, scale: 0.85, filter: "blur(10px)" }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-analytics-title">
            Performance <span className="gradient-text">Analytics</span>
          </h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-muted-foreground max-w-xl mx-auto">
            Visualizing my coding journey with data
          </motion.p>
        </motion.div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 80, scale: 0.8, rotateX: 8 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1, rotateX: 0 } : {}}
            transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="lg:col-span-1"
          >
            <GlassCard>
              <h3 className="text-lg font-semibold mb-4" data-testid="chart-leetcode-problems">LeetCode Problems (All Accounts)</h3>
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
            initial={{ opacity: 0, y: 80, scale: 0.8, rotateX: 8 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1, rotateX: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8, scale: 1.02 }}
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
            initial={{ opacity: 0, y: 80, scale: 0.8, rotateX: 8 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1, rotateX: 0 } : {}}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8, scale: 1.02 }}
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
                <span className="text-2xl font-bold text-primary">{codechefMaxRating}</span>
                <span className="text-muted-foreground ml-2">Max Rating ({analytics?.codechef?.stars || "2★"})</span>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 80, scale: 0.8, rotateX: 8 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1, rotateX: 0 } : {}}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8, scale: 1.02 }}
          >
            <GlassCard>
              <h3 className="text-lg font-semibold mb-4" data-testid="chart-github-heatmap">GitHub Contributions</h3>
              <div className="flex justify-center py-4">
                <GitHubHeatmap contributionsData={analytics?.github?.contributionsData} />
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
            initial={{ opacity: 0, y: 80, scale: 0.8, rotateX: 8 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1, rotateX: 0 } : {}}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8, scale: 1.02 }}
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
                    <CountUpNumber end={totalProblems} />+
                  </span>
                  <span className="text-sm text-muted-foreground">Problems</span>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 80, scale: 0.8, rotateX: 8 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1, rotateX: 0 } : {}}
            transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="lg:col-span-2"
          >
            <GlassCard>
              <h3 className="text-lg font-semibold mb-4" data-testid="chart-platform-comparison">Platform Activity</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={platformComparison} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis dataKey="name" type="category" stroke="hsl(var(--muted-foreground))" fontSize={11} width={100} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="problems" name="Problems Solved" radius={[0, 8, 8, 0]} fill="hsl(275, 60%, 55%)">
                      {platformComparison.map((entry: { name: string; problems: number; color: string }, index: number) => (
                        <Cell key={`cell-${index}`} fill="hsl(275, 60%, 55%)" />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 80, scale: 0.8, rotateX: 8 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1, rotateX: 0 } : {}}
            transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8, scale: 1.02 }}
          >
            <GlassCard>
              <h3 className="text-lg font-semibold mb-4" data-testid="chart-badges">Skill Badges & Achievements</h3>
              <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                {allBadges.length > 0 ? (
                  allBadges.map((badge, index) => {
                    const Icon = badge.icon;
                    return (
                      <motion.div
                        key={`${badge.name}-${index}`}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.7 + index * 0.1 }}
                        className="flex items-center gap-3 p-3 rounded-xl bg-card/50 transition-all duration-300 hover:shadow-md hover:bg-card/70"
                        style={{
                          boxShadow: `0 0 15px ${badge.color}15`,
                        }}
                      >
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${badge.color}20` }}
                        >
                          <Icon className="w-5 h-5" style={{ color: badge.color }} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-sm truncate">{badge.name}</div>
                          {badge.description && (
                            <div className="text-xs text-muted-foreground truncate">{badge.description}</div>
                          )}
                          {badge.platform && (
                            <div className="text-xs text-muted-foreground/70 mt-0.5">from {badge.platform}</div>
                          )}
                        </div>
                      </motion.div>
                    );
                  })
                ) : (
                  <div className="text-center text-muted-foreground py-8">
                    <Award className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No badges available</p>
                  </div>
                )}
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 80, scale: 0.8, rotateX: 8 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1, rotateX: 0 } : {}}
            transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="lg:col-span-2"
          >
            <GlassCard>
              <h3 className="text-lg font-semibold mb-4" data-testid="chart-contests">Contest Participation</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={contestDataWithReal}>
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
                  <span className="text-2xl font-bold">{leetcodeContests + codechefContests + codeforcesContests}+</span>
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
