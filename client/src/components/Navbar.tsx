import { useState, useEffect } from "react";
import { Menu, X, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./ThemeProvider";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Analytics", href: "#analytics" },
  { name: "Achievements", href: "#achievements" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  /* Scroll progress (0-100) for the progress bar */
  const [scrollProgress, setScrollProgress] = useState(0);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      /* Calculate scroll progress percentage */
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(Math.min(progress, 100));

      const sections = navLinks.map((link) => link.href.replace("#", ""));
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? "ok-glass-card py-3"
          : "bg-transparent py-5"
        }`}
      data-testid="navbar"
    >
      {/* Warm scroll progress bar */}
      <div
        className="fixed top-0 left-0 h-1 z-50 transition-all duration-100 rounded-r-full"
        style={{ 
          width: `${scrollProgress}%`,
          background: 'linear-gradient(90deg, var(--soft-gold), var(--light-gold))'
        }}
      />
      <div className="ok-container">
        <div className="flex items-center justify-between gap-4">
          <motion.a
            href="#"
            className="text-xl md:text-2xl ok-display ok-gradient-text"
            whileHover={{ scale: 1.02 }}
            data-testid="link-logo"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Lakshana
          </motion.a>

          <div className="hidden md:flex items-center gap-1">
            {/* Desktop nav links with warm styling */}
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className={`px-4 py-2 rounded-full text-sm font-medium ok-body transition-all duration-300 nav-link-hover ${activeSection === link.href.replace("#", "")
                    ? "text-primary"
                    : "hover:text-foreground"
                  }`}
                style={{
                  color: activeSection === link.href.replace("#", "") 
                    ? 'var(--soft-gold)' 
                    : 'var(--warm-gray)',
                  backgroundColor: activeSection === link.href.replace("#", "") 
                    ? 'rgba(201, 169, 110, 0.1)' 
                    : 'transparent'
                }}
                data-testid={`link-nav-${link.name.toLowerCase()}`}
              >
                {link.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {/* Theme toggle with warm styling */}
            <Button
              size="icon"
              variant="ghost"
              onClick={toggleTheme}
              className="rounded-full icon-hover"
              style={{ color: 'var(--warm-gray)' }}
              data-testid="button-theme-toggle"
            >
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>

            <Button
              size="icon"
              variant="ghost"
              className="md:hidden rounded-full"
              style={{ color: 'var(--warm-gray)' }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden mt-4 ok-glass-card rounded-2xl p-4"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => scrollToSection(link.href)}
                    className={`px-4 py-3 rounded-xl text-left font-medium ok-body transition-all ${activeSection === link.href.replace("#", "")
                        ? "text-primary"
                        : "hover:text-foreground"
                      }`}
                    style={{
                      color: activeSection === link.href.replace("#", "") 
                        ? 'var(--soft-gold)' 
                        : 'var(--warm-gray)',
                      backgroundColor: activeSection === link.href.replace("#", "") 
                        ? 'rgba(201, 169, 110, 0.1)' 
                        : 'transparent'
                    }}
                    data-testid={`link-mobile-nav-${link.name.toLowerCase()}`}
                  >
                    {link.name}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
