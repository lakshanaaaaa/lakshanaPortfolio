import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowRight, Download } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 1, ease: "easeOut" },
  },
};

const imageReveal = {
  hidden: { opacity: 0, scale: 1.05 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero() {
  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative h-screen w-full flex overflow-hidden"
      style={{ backgroundColor: "#111111" }}
      data-testid="section-hero"
    >
      {/* Left Column - Image */}
      <motion.div
        className="hidden md:flex w-[45%] h-full relative items-center justify-center"
        variants={imageReveal}
        initial="hidden"
        animate="visible"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#111111]/40 z-10" />
        <img
          src="/lakshanabandw.JPG"
          alt="Lakshana Sampath"
          className="w-full h-full object-cover object-center rounded-r-3xl"
          style={{ filter: "grayscale(20%) contrast(1.05)" }}
        />
      </motion.div>

      {/* Right Column - Content */}
      <motion.div
        className="flex-1 flex items-center justify-center px-8 md:px-16 lg:px-20"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-xl w-full">
          {/* Heading with divider line */}
          <div className="flex items-start gap-6 mb-8">
            {/* Vertical divider line */}
            <motion.div
              className="hidden sm:block w-[2px] mt-2 rounded-full"
              style={{ backgroundColor: "#ffffff", height: "80px" }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />

            <div>
              <motion.h1
                variants={fadeUp}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight"
                style={{ fontFamily: "'Poppins', sans-serif", color: "#ffffff" }}
              >
                Hi, I'm Lakshana
                <br />
                <span style={{ color: "#cccccc" }}>Final Year Student</span>
              </motion.h1>
            </div>
          </div>

          {/* Introduction paragraph */}
          <motion.p
            variants={fadeUp}
            className="text-base lg:text-lg leading-relaxed mb-10 max-w-md"
            style={{ fontFamily: "'Inter', sans-serif", color: "#999999" }}
          >
            A final-year Computer Science and Business Systems student who loves
            technology, enjoys learning about business, and believes there's
            always something new to discover.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mb-12">
            <button
              onClick={scrollToProjects}
              className="group flex items-center gap-2 px-7 py-3.5 rounded-full font-medium text-sm transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-white/10"
              style={{
                fontFamily: "'Poppins', sans-serif",
                backgroundColor: "#ffffff",
                color: "#111111",
              }}
            >
              View Projects
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <a
              href="/LakshanaSampath-711523BCB031.pdf"
              download
              className="group flex items-center gap-2 px-7 py-3.5 rounded-full font-medium text-sm transition-all duration-300 hover:scale-105 hover:bg-white/10"
              style={{
                fontFamily: "'Poppins', sans-serif",
                border: "1px solid #444444",
                color: "#ffffff",
              }}
            >
              Download Resume
              <Download className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </motion.div>

          {/* Social Icons */}
          <motion.div variants={fadeIn} className="flex items-center gap-5">
            <a
              href="https://github.com/lakshanasampath"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full transition-all duration-300 hover:bg-white/10 hover:scale-110"
              style={{ color: "#999999" }}
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/in/lakshanasampath"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full transition-all duration-300 hover:bg-white/10 hover:scale-110"
              style={{ color: "#999999" }}
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:lakshana@example.com"
              className="p-2.5 rounded-full transition-all duration-300 hover:bg-white/10 hover:scale-110"
              style={{ color: "#999999" }}
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Mobile: Show image as background on small screens */}
      <div
        className="md:hidden absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/lakshanabandw.JPG')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.15,
        }}
      />
    </section>
  );
}
