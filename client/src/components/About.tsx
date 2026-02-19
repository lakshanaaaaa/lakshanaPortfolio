import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { User } from "lucide-react";
import myPhoto from "../assets/laksss.jpg";

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      className="py-20 md:py-32 bg-background"
      ref={ref}
      data-testid="section-about"
    >
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-about-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Get to know me better
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass-card rounded-3xl p-8 md:p-12 transition-all duration-500 hover:shadow-lg">
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={isInView ? { scale: 1, opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="relative flex-shrink-0"
              >
                <div className="w-48 h-48 md:w-56 md:h-56 rounded-full bg-gradient-to-br from-primary/20 to-purple-400/20 flex items-center justify-center glow-border animate-glow-pulse">
                  <div className="w-44 h-44 md:w-52 md:h-52 rounded-full bg-card flex items-center justify-center border-4 border-primary/30">
                    {/* <User className="w-20 h-20 md:w-24 md:h-24 text-primary/60" /> */}
                    <img
                      src={myPhoto}
                      alt="Lakshana Sampath"
                      className="w-full h-full rounded-full object-cover"
                    />    
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 w-16 h-16 rounded-full bg-primary/20 blur-xl" />
              </motion.div>

              <div className="flex-1 text-center md:text-left">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  <h3 className="text-2xl font-semibold mb-4 gradient-text" data-testid="text-about-name">
                    Lakshana Sampath
                  </h3>
                  <div className="space-y-4 text-muted-foreground leading-relaxed" data-testid="text-about-bio">
                    <p>
                      I'm Lakshana Sampath, a CSBS student who enjoys creating simple, thoughtful digital experiences while understanding the business logic behind them.
                    </p>
                    <p>
                      I love blending creativity with problem-solving — building clean interfaces and also exploring how technology supports real-world processes and decision-making.
                    </p>
                    <p>
                      I learn by doing, improving, and connecting tech with practical outcomes.
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
