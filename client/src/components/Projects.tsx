import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Folder } from "lucide-react";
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
}

const projects: Project[] = [
  {
    id: 1,
    title: "CareTalk",
    description: "A healthcare communication platform designed to improve patient-doctor interactions with AI-powered insights.",
    techStack: ["React", "Node.js", "MongoDB", "AI/ML"],
    githubUrl: "https://github.com/lakshanaaaaa",
  },
  {
    id: 2,
    title: "Portfolio Website",
    description: "A modern, responsive portfolio website with glassmorphism design and smooth animations.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/lakshanaaaaa",
  },
  {
    id: 3,
    title: "Code Tracker",
    description: "Track and visualize your competitive programming journey across multiple platforms.",
    techStack: ["Next.js", "Firebase", "Chart.js", "REST APIs"],
    githubUrl: "https://github.com/lakshanaaaaa",
  },
  {
    id: 4,
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with payment integration and inventory management.",
    techStack: ["Spring Boot", "React", "MySQL", "Stripe"],
    githubUrl: "https://github.com/lakshanaaaaa",
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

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
        <div className="relative h-48 bg-gradient-to-br from-primary/20 via-purple-400/20 to-pink-300/20 flex items-center justify-center">
          <Folder className="w-16 h-16 text-primary/40 group-hover:scale-110 transition-transform duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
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
