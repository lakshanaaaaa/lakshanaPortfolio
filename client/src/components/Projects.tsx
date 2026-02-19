import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Users, GraduationCap, Wallet, Gavel } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  icon: any;
  gradient: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Aura Connect",
    description: "A social networking platform that connects people through shared interests and meaningful conversations.",
    techStack: ["React", "Node.js", "MongoDB", "Socket.io"],
    githubUrl: "https://github.com/lakshanaaaaa/Aura_Connect",
    liveUrl: "https://aura-connect-ixxv.onrender.com/",
    icon: Users,
    gradient: "from-blue-500 via-purple-500 to-pink-500",
  },
  {
    id: 2,
    title: "Stude",
    description: "An educational platform designed to enhance student learning with interactive tools and resources.",
    techStack: ["React", "TypeScript", "Firebase", "Tailwind CSS"],
    githubUrl: "https://github.com/lakshanaaaaa/Stude",
    liveUrl: "https://stude-mvnf.onrender.com/",
    icon: GraduationCap,
    gradient: "from-green-500 via-teal-500 to-cyan-500",
  },
  {
    id: 3,
    title: "Expense Tracker",
    description: "A comprehensive expense management application to track spending, set budgets, and visualize financial data.",
    techStack: ["React", "Node.js", "Express", "PostgreSQL"],
    githubUrl: "https://github.com/lakshanaaaaa/ExpenseTracker",
    icon: Wallet,
    gradient: "from-orange-500 via-red-500 to-pink-500",
  },
  {
    id: 4,
    title: "Auction Platform",
    description: "A real-time online auction system with bidding functionality, user authentication, and payment integration.",
    techStack: ["React", "Spring Boot", "MySQL", "WebSocket"],
    githubUrl: "https://github.com/lakshanaaaaa/AuctionPlatform-",
    liveUrl: "https://auction-platform-six.vercel.app/",
    icon: Gavel,
    gradient: "from-violet-500 via-purple-500 to-fuchsia-500",
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const Icon = project.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group"
      data-testid={`card-project-${project.id}`}
    >
      <div className="glass-card rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-xl glass-card-hover h-full flex flex-col">
        <div className={`relative h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}>
          {/* Animated background pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
            <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.05)_25%,rgba(255,255,255,0.05)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.05)_75%)] bg-[length:60px_60px]" />
          </div>
          
          {/* Icon */}
          <div className="relative z-10">
            <Icon className="w-20 h-20 text-white drop-shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500" />
          </div>
          
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60" />
        </div>

        <div className="p-6 flex flex-col flex-1">
          <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors" data-testid={`text-project-title-${project.id}`}>
            {project.title}
          </h3>
          
          <p className="text-muted-foreground text-sm mb-4 flex-1" data-testid={`text-project-desc-${project.id}`}>
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            {project.techStack.map((tech) => (
              <Badge
                key={tech}
                variant="secondary"
                className="text-xs rounded-full"
              >
                {tech}
              </Badge>
            ))}
          </div>

          <div className="flex gap-2 mt-auto">
            {project.githubUrl && (
              <Button
                size="sm"
                variant="outline"
                className="flex-1 rounded-full gap-2"
                asChild
              >
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`link-github-${project.id}`}
                >
                  <Github className="w-4 h-4" />
                  Code
                </a>
              </Button>
            )}
            {project.liveUrl && (
              <Button
                size="sm"
                className="flex-1 rounded-full gap-2"
                asChild
              >
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`link-live-${project.id}`}
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
              </Button>
            )}
            {!project.liveUrl && (
              <Button
                size="sm"
                className="flex-1 rounded-full gap-2"
                asChild
              >
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`link-view-${project.id}`}
                >
                  <ExternalLink className="w-4 h-4" />
                  View Project
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="projects"
      className="py-20 md:py-32 bg-background"
      ref={ref}
      data-testid="section-projects"
    >
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-projects-title">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A collection of projects I've worked on
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
