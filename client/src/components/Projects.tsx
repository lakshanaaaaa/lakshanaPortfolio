import { motion, AnimatePresence } from "framer-motion";
import { useState, useCallback } from "react";
import { ExternalLink, Github, X, ChevronRight, ChevronUp, ChevronDown } from "lucide-react";

interface Project {
  id: number;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  techStack: string[];
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
  image: string;
  caseStudy: {
    overview: string;
    problem: string;
    solution: string;
    challenges: string;
    learnings: string;
  };
}

const projects: Project[] = [
  {
    id: 1,
    number: "01",
    title: "AUCTION PLATFORM",
    subtitle: "Real-Time Bidding for Collectibles",
    description:
      "A real-time online auction platform for collectibles, antiques, and rare items. Built with React and Firebase, enabling live auctions with countdown urgency and transparent bidding.",
    techStack: ["React 19", "Vite", "Tailwind CSS", "Firebase Auth", "Firestore", "Firebase Storage"],
    features: [
      "Real-time bidding with instant price updates",
      "Auction countdown timers creating urgency",
      "Firebase-powered secure authentication",
      "Category-based browsing (Antiques, Coins, etc.)",
      "Seller dashboard with image uploads",
      "Fully responsive mobile & desktop design",
    ],
    githubUrl: "https://github.com/lakshanaaaaa/AuctionPlatform-",
    liveUrl: "https://auction-platform-six.vercel.app/",
    image: "/auction.png",
    caseStudy: {
      overview:
        "A digital auction platform that eliminates the friction of traditional auction houses, providing accessible real-time bidding for collectors and sellers — anytime, anywhere.",
      problem:
        "Traditional auction houses are inaccessible, time-bound, and lack transparency. Online alternatives often suffer from latency and poor real-time feedback.",
      solution:
        "Implemented real-time bidding with Firestore listeners, authentication with Firebase Auth, countdown timers using Day.js, and responsive UI with Tailwind CSS. Built as a 3-developer team project.",
      challenges:
        "Managing concurrent bid updates across multiple users required careful Firestore listener management and optimistic UI patterns to prevent race conditions. Ensuring timers synced with server time rather than client clocks.",
      learnings:
        "Learned about real-time state synchronization, handling edge cases like expired auctions and last-second bids, and balancing security with seamless UX in authentication flows.",
    },
  },
  {
    id: 2,
    number: "02",
    title: "AURA CONNECT",
    subtitle: "Professional Networking Platform",
    description:
      "A full-stack professional networking platform with real-time connections, social feeds, and integrated coding contest tracking — deployed with CI/CD and Slack monitoring.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "TanStack Query", "Tailwind CSS"],
    features: [
      "JWT cookies & Google OAuth 2.0 authentication",
      "Real-time social feed with likes & comments",
      "Connection request system with accept/reject",
      "In-app notification center",
      "Coding contest calendar (Codeforces, LeetCode)",
      "CI/CD pipeline with Slack alerts",
    ],
    githubUrl: "https://github.com/lakshanaaaaa/Aura_Connect",
    liveUrl: "https://aura-connectt.onrender.com",
    image: "/aura_connect.png",
    caseStudy: {
      overview:
        "Aura Connect bridges professional networking and developer productivity by combining LinkedIn-style social features with coding contest tracking in a unified platform.",
      problem:
        "Developers juggle between networking platforms and contest calendars, with no single tool connecting professional growth to competitive programming progress.",
      solution:
        "Built a full-stack app with Express.js and MongoDB backend, secure JWT + Google OAuth auth via Passport.js, Cloudinary media uploads, and a React frontend with TanStack Query. Deployed on Render with GitHub Actions CI/CD.",
      challenges:
        "Implementing secure cookie-based JWT auth with proper CORS for production vs development required deep understanding of browser security policies. Building the contest calendar with timezone handling taught effective date normalization.",
      learnings:
        "Setting up a multi-job CI/CD pipeline with conditional Slack notifications provided hands-on DevOps experience with artifact management and workflow orchestration.",
    },
  },
  {
    id: 3,
    number: "03",
    title: "TODO APP",
    subtitle: "Desktop Task Management",
    description:
      "A full-featured CRUD desktop application built with Java Swing and MySQL for efficient daily productivity — persistent, filterable, and distributable as a single JAR.",
    techStack: ["Java 11", "Java Swing", "MySQL 8.0", "JDBC", "Maven"],
    features: [
      "Create, update, and delete tasks with live refresh",
      "Filter tasks by status (All, Completed, Pending)",
      "Automatic timestamp tracking for creation & updates",
      "Mark-as-complete workflow with checkbox toggle",
      "Persistent MySQL storage across restarts",
      "Single executable JAR with Maven Shade plugin",
    ],
    githubUrl: "https://github.com/lakshanaaaaa/TodoApp",
    image: "/todo_java.png",
    caseStudy: {
      overview:
        "A structured, persistent, and filterable task management system on the desktop — eliminating the chaos of sticky notes and scattered reminders.",
      problem:
        "Simple task tracking tools lack persistence and filtering. Complex project management apps are overkill for daily personal productivity.",
      solution:
        "Designed and implemented the full application end-to-end — database schema, JDBC DAO layer with parameterized queries, complete Swing GUI with GridBagLayout, and Maven Shade plugin for standalone distribution.",
      challenges:
        "Managed Swing's Event Dispatch Thread to avoid UI freezing during database operations. Implemented proper resource management with try-with-resources to prevent connection leaks under all execution paths.",
      learnings:
        "Learned the trade-offs of layered architecture in desktop apps — balancing separation of concerns against over-engineering for a single-user context. Gained experience with JDBC connection pooling and GUI threading.",
    },
  },
  {
    id: 4,
    number: "04",
    title: "CUBE SOLVER",
    subtitle: "Computer Vision Rubik's Cube Solver",
    description:
      "A C++ application using OpenCV to scan a physical Rubik's Cube via webcam, detect facelet colors through HSV clustering, and solve it using the Kociemba two-phase algorithm.",
    techStack: ["C++17", "OpenCV 4.x", "CMake", "Python", "Kociemba Algorithm"],
    features: [
      "Real-time webcam scanning with 3×3 grid overlay",
      "HSV color clustering with balanced assignment",
      "Compact notation & step-by-step guided instructions",
      "Bilingual support (English / Polish)",
      "Automatic invalid state detection with rescan",
      "Handles lighting variance via HSV distance metrics",
    ],
    githubUrl: "https://github.com/lakshanaaaaa/CubeSolver",
    image: "/cube_solver.png",
    caseStudy: {
      overview:
        "Eliminates the need to manually input cube states into solvers — just point your camera, scan, and get an optimal solution in seconds.",
      problem:
        "Existing Rubik's Cube solvers require manual state input using confusing notation, making them inaccessible to casual users.",
      solution:
        "Built a full pipeline: webcam capture, grid overlay UI, HSV color sampling with mirrored grid correction, greedy capacity-aware color clustering, Kociemba string builder, and dual-mode solution display.",
      challenges:
        "Color detection under variable lighting — HSV distance with hue wraparound handling proved far more reliable than RGB thresholds. Enforcing exactly 9 stickers per color required a greedy sorted-distance assignment with capacity constraints.",
      learnings:
        "Built a clean C++ to Python bridge via subprocess for the Kociemba solver. Deepened understanding of computer vision, color space theory, and cross-language integration patterns.",
    },
  },
  {
    id: 5,
    number: "05",
    title: "STUDENT ANALYTICS",
    subtitle: "Coding Performance Tracking Platform",
    description:
      "A centralized platform to track, analyze, and visualize student coding performance across LeetCode, CodeChef, and CodeForces with automated data collection and role-based dashboards.",
    techStack: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    features: [
      "Multi-platform scraping (LeetCode, CodeChef, CodeForces)",
      "Role-based dashboards (Student, Faculty, Admin)",
      "Contest rating progression charts",
      "Google OAuth with session management",
      "Achievement badge system with milestone detection",
      "Automated weekly data snapshots",
    ],
    githubUrl: "https://github.com/lakshanaaaaa/Stude",
    liveUrl: "https://stude-mvnf.onrender.com/",
    image: "/stude.png",
    caseStudy: {
      overview:
        "Built for educational institutions to monitor student coding progress in real-time, providing actionable insights and fostering competitive coding culture with leaderboards and badges.",
      problem:
        "Faculty manually track student coding activity across fragmented platforms with no single source of truth for performance monitoring and intervention.",
      solution:
        "Built an automated web scraping pipeline with retry logic and rate limiting, role-based access control with three permission tiers, interactive React dashboards with Recharts, and deployed on AWS EC2.",
      challenges:
        "Handling inconsistent API responses across three coding platforms required resilient scrapers with fallback strategies. Optimizing bulk refresh for 100+ students without hitting rate limits taught effective queue management and exponential backoff.",
      learnings:
        "Implementing real-time WebSocket updates alongside REST APIs deepened understanding of hybrid communication architectures. Gained experience with Cheerio-based scraping and TanStack Query for efficient server-state management.",
    },
  },
  {
    id: 6,
    number: "06",
    title: "BRAINFLEX",
    subtitle: "AI-Powered Test Generation CLI",
    description:
      "A local-first CLI tool that auto-generates unit tests, explains failing tests in plain English, and identifies untested functions ranked by risk. Built on Ollama, Tree-sitter, and ChromaDB.",
    techStack: ["Python", "Ollama", "LangChain", "Tree-sitter", "ChromaDB", "Typer"],
    features: [
      "Auto-generates unit tests with RAG-augmented context",
      "Self-correction loop validates and fixes output",
      "Explains failing tests in plain English",
      "Scans untested functions ranked by risk score",
      "100% local — no data leaves your machine",
      "Language-agnostic pluggable parser architecture",
    ],
    githubUrl: "https://github.com/lakshanaaaaa/BrainFlex",
    image: "/brainflex.png",
    caseStudy: {
      overview:
        "BrainFlex eliminates test-writing boilerplate using contextually-aware local AI with zero cloud dependency.",
      problem:
        "Writing unit tests is tedious and time-consuming. Developers often skip tests or write shallow ones, leaving critical code paths untested.",
      solution:
        "Built a CLI tool that uses Ollama for local LLM inference, Tree-sitter for AST parsing, and ChromaDB for RAG context — generating meaningful tests without any data leaving the machine.",
      challenges:
        "Designing a self-correction loop that validates generated tests and fixes them automatically, while keeping the entire pipeline local and performant.",
      learnings:
        "Gained deep experience with RAG pipelines, AST-based code analysis, and building developer tools that prioritize privacy and local-first architecture.",
    },
  },
];

// Transition direction: even index transitions = horizontal, odd = vertical
// 0→1 horizontal, 1→2 vertical, 2→3 horizontal, 3→4 vertical, 4→5 horizontal
function getDirection(fromIndex: number): "horizontal" | "vertical" {
  return fromIndex % 2 === 0 ? "horizontal" : "vertical";
}

function getVariants(direction: "horizontal" | "vertical", isForward: boolean) {
  if (direction === "horizontal") {
    return {
      enter: { x: isForward ? "100%" : "-100%", y: 0, opacity: 0 },
      center: { x: 0, y: 0, opacity: 1 },
      exit: { x: isForward ? "-100%" : "100%", y: 0, opacity: 0 },
    };
  }
  return {
    enter: { x: 0, y: isForward ? "100%" : "-100%", opacity: 0 },
    center: { x: 0, y: 0, opacity: 1 },
    exit: { x: 0, y: isForward ? "-100%" : "100%", opacity: 0 },
  };
}

/* ─── Case Study Modal ─── */
function CaseStudyModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      <motion.div
        className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl p-8 md:p-12"
        style={{
          backgroundColor: "#141414",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
        initial={{ scale: 0.9, y: 40 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 40 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full transition-colors duration-200 hover:bg-white/10"
          style={{ color: "#999999" }}
          aria-label="Close case study"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-8">
          <span
            className="text-sm font-medium tracking-widest mb-2 block"
            style={{ fontFamily: "'Inter', sans-serif", color: "#555555" }}
          >
            PROJECT {project.number}
          </span>
          <h3
            className="text-3xl md:text-4xl font-bold mb-2"
            style={{ fontFamily: "'Poppins', sans-serif", color: "#ffffff" }}
          >
            {project.title}
          </h3>
          <p
            className="text-lg"
            style={{ fontFamily: "'Inter', sans-serif", color: "#999999" }}
          >
            {project.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 rounded-full text-xs font-medium"
              style={{
                backgroundColor: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#cccccc",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="space-y-8">
          {[
            { title: "Overview", content: project.caseStudy.overview },
            { title: "Problem Statement", content: project.caseStudy.problem },
            { title: "Solution", content: project.caseStudy.solution },
            { title: "Challenges Faced", content: project.caseStudy.challenges },
            { title: "Key Learnings", content: project.caseStudy.learnings },
          ].map((section) => (
            <div key={section.title}>
              <h4
                className="text-lg font-semibold mb-3"
                style={{ fontFamily: "'Poppins', sans-serif", color: "#ffffff" }}
              >
                {section.title}
              </h4>
              <p
                className="text-base leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif", color: "#999999" }}
              >
                {section.content}
              </p>
            </div>
          ))}
        </div>

        <div className="flex gap-4 mt-10 pt-8 border-t border-white/10">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 hover:bg-white/10"
              style={{
                border: "1px solid rgba(255,255,255,0.2)",
                color: "#ffffff",
                fontFamily: "'Poppins', sans-serif",
              }}
            >
              <Github className="w-4 h-4" />
              View Code
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105"
              style={{
                backgroundColor: "#ffffff",
                color: "#111111",
                fontFamily: "'Poppins', sans-serif",
              }}
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Project Slide ─── */
function ProjectSlide({
  project,
  onOpenCaseStudy,
}: {
  project: Project;
  onOpenCaseStudy: () => void;
}) {
  const isEven = project.id % 2 === 0;

  return (
    <div
      className={`w-full h-full flex flex-col ${isEven ? "lg:flex-row-reverse" : "lg:flex-row"} items-center`}
    >
      {/* Content Side */}
      <div className="flex-1 flex flex-col justify-center p-6 md:p-10 lg:p-14">
        <motion.span
          className="text-sm font-medium tracking-widest mb-4 block"
          style={{ fontFamily: "'Inter', sans-serif", color: "#444444" }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          PROJECT {project.number}
        </motion.span>

        <motion.h3
          className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3"
          style={{ fontFamily: "'Poppins', sans-serif", color: "#ffffff" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {project.title}
        </motion.h3>

        <motion.p
          className="text-base md:text-lg mb-5"
          style={{ fontFamily: "'Inter', sans-serif", color: "#9CA3AF" }}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          {project.subtitle}
        </motion.p>

        <motion.p
          className="text-sm leading-relaxed mb-6 max-w-md"
          style={{ fontFamily: "'Inter', sans-serif", color: "#777777" }}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {project.description}
        </motion.p>

        {/* Tech Stack */}
        <motion.div
          className="flex flex-wrap gap-2 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
        >
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 rounded-full text-xs font-medium"
              style={{
                backgroundColor: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#bbbbbb",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              {tech}
            </span>
          ))}
        </motion.div>

        {/* Features */}
        <motion.ul
          className="space-y-2 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {project.features.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-2 text-sm"
              style={{ fontFamily: "'Inter', sans-serif", color: "#888888" }}
            >
              <ChevronRight className="w-3 h-3 flex-shrink-0" style={{ color: "#555555" }} />
              {feature}
            </li>
          ))}
        </motion.ul>

        {/* Buttons */}
        <motion.div
          className="flex flex-wrap gap-3"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
        >
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 hover:bg-white/10 hover:shadow-lg hover:shadow-white/5"
              style={{
                border: "1px solid rgba(255,255,255,0.15)",
                color: "#ffffff",
                fontFamily: "'Poppins', sans-serif",
              }}
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-white/10"
              style={{
                backgroundColor: "#ffffff",
                color: "#111111",
                fontFamily: "'Poppins', sans-serif",
              }}
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </a>
          )}
          <button
            onClick={onOpenCaseStudy}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 hover:bg-white/5"
            style={{
              border: "1px solid rgba(255,255,255,0.08)",
              color: "#999999",
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            Case Study
            <ChevronRight className="w-3 h-3" />
          </button>
        </motion.div>
      </div>

      {/* Image Side */}
      <div className="w-full lg:w-[55%] h-48 md:h-64 lg:h-full relative overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
          style={{ filter: "grayscale(30%) contrast(1.05)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/60 via-transparent to-transparent" />
        <div
          className={`absolute inset-0 bg-gradient-to-${isEven ? "l" : "r"} from-[#0A0A0A] via-transparent to-transparent opacity-50`}
        />
      </div>
    </div>
  );
}

/* ─── Main Projects Section ─── */
export function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isForward, setIsForward] = useState(true);
  const [caseStudyProject, setCaseStudyProject] = useState<Project | null>(null);

  const currentProject = projects[currentIndex];

  // Direction for the CURRENT transition (based on which index we came from)
  const direction = getDirection(isForward ? Math.max(0, currentIndex - 1) : currentIndex);
  const variants = getVariants(direction, isForward);

  const goNext = useCallback(() => {
    if (currentIndex < projects.length - 1) {
      setIsForward(true);
      setCurrentIndex((prev) => prev + 1);
    }
  }, [currentIndex]);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) {
      setIsForward(false);
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex]);

  // Handle swipe / wheel - only downward scroll triggers next, upward triggers prev
  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      // Only respond to vertical scroll (downward = next, upward = prev)
      if (Math.abs(e.deltaY) > 30) {
        if (e.deltaY > 0) {
          goNext();
        } else {
          goPrev();
        }
      }
    },
    [goNext, goPrev]
  );

  // Touch swipe support - only vertical swipe (down = next, up = prev)
  const touchStartRef = useState<{ x: number; y: number } | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartRef[1]({ x: e.touches[0].clientX, y: e.touches[0].clientY });
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef[0]) return;
    const dy = e.changedTouches[0].clientY - touchStartRef[0].y;

    // Swipe up (finger moves up) = next, swipe down = prev
    if (dy < -50) goNext();
    else if (dy > 50) goPrev();
    touchStartRef[1](null);
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden"
      style={{ backgroundColor: "#0A0A0A", height: "100vh" }}
      data-testid="section-projects"
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Header - fixed at top */}
      <div className="absolute top-0 left-0 right-0 z-20 pt-8 pb-4 px-6 md:px-12">
        <div className="max-w-6xl mx-auto flex items-center justify-end">
          {/* Progress indicator */}
          <div className="flex items-center gap-3">
            <span
              className="text-sm font-medium"
              style={{ fontFamily: "'Inter', sans-serif", color: "#ffffff" }}
            >
              {String(currentIndex + 1).padStart(2, "0")}
            </span>
            <div className="w-20 h-[2px] rounded-full overflow-hidden" style={{ backgroundColor: "#333333" }}>
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: "#ffffff" }}
                animate={{ width: `${((currentIndex + 1) / projects.length) * 100}%` }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            </div>
            <span
              className="text-sm font-medium"
              style={{ fontFamily: "'Inter', sans-serif", color: "#555555" }}
            >
              {String(projects.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>

      {/* Project Slides */}
      <div className="absolute inset-0 pt-20">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentProject.id}
            className="absolute inset-0"
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProjectSlide
              project={currentProject}
              onOpenCaseStudy={() => setCaseStudyProject(currentProject)}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4">
        <button
          onClick={goPrev}
          disabled={currentIndex === 0}
          className="p-3 rounded-full transition-all duration-300 hover:bg-white/10 disabled:opacity-20 disabled:cursor-not-allowed"
          style={{ border: "1px solid rgba(255,255,255,0.15)", color: "#ffffff" }}
          aria-label="Previous project"
        >
          <ChevronUp className="w-5 h-5" />
        </button>

        {/* Dot indicators */}
        <div className="flex items-center gap-2">
          {projects.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setIsForward(idx > currentIndex);
                setCurrentIndex(idx);
              }}
              className="transition-all duration-300"
              style={{
                width: idx === currentIndex ? "24px" : "8px",
                height: "8px",
                borderRadius: "4px",
                backgroundColor: idx === currentIndex ? "#ffffff" : "#444444",
              }}
              aria-label={`Go to project ${idx + 1}`}
            />
          ))}
        </div>

        <button
          onClick={goNext}
          disabled={currentIndex === projects.length - 1}
          className="p-3 rounded-full transition-all duration-300 hover:bg-white/10 disabled:opacity-20 disabled:cursor-not-allowed"
          style={{ border: "1px solid rgba(255,255,255,0.15)", color: "#ffffff" }}
          aria-label="Next project"
        >
          <ChevronDown className="w-5 h-5" />
        </button>
      </div>

      {/* Direction hint */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-10">
        <motion.p
          key={currentIndex}
          className="text-xs tracking-wider uppercase"
          style={{ fontFamily: "'Inter', sans-serif", color: "#444444" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          {currentIndex < projects.length - 1
            ? "scroll down ↓"
            : ""}
        </motion.p>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {caseStudyProject && (
          <CaseStudyModal
            project={caseStudyProject}
            onClose={() => setCaseStudyProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
