import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, ReactNode } from "react";

type AnimationType = 
  | "slideLeft" 
  | "slideRight" 
  | "slideUp" 
  | "slideDown"
  | "flip3D" 
  | "rotateIn" 
  | "zoomTwist"
  | "perspectiveLeft"
  | "perspectiveRight"
  | "curtainReveal";

interface AnimatedSectionProps {
  children: ReactNode;
  animation: AnimationType;
  className?: string;
  delay?: number;
}

const animations: Record<AnimationType, { initial: any; animate: any; transition: any }> = {
  slideLeft: {
    initial: { opacity: 0, x: -200, rotateY: 25, scale: 0.85, filter: "blur(12px)" },
    animate: { opacity: 1, x: 0, rotateY: 0, scale: 1, filter: "blur(0px)" },
    transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1] },
  },
  slideRight: {
    initial: { opacity: 0, x: 200, rotateY: -25, scale: 0.85, filter: "blur(12px)" },
    animate: { opacity: 1, x: 0, rotateY: 0, scale: 1, filter: "blur(0px)" },
    transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1] },
  },
  slideUp: {
    initial: { opacity: 0, y: 150, rotateX: 15, scale: 0.8, filter: "blur(10px)" },
    animate: { opacity: 1, y: 0, rotateX: 0, scale: 1, filter: "blur(0px)" },
    transition: { duration: 1.3, ease: [0.22, 1, 0.36, 1] },
  },
  slideDown: {
    initial: { opacity: 0, y: -150, rotateX: -15, scale: 0.8, filter: "blur(10px)" },
    animate: { opacity: 1, y: 0, rotateX: 0, scale: 1, filter: "blur(0px)" },
    transition: { duration: 1.3, ease: [0.22, 1, 0.36, 1] },
  },
  flip3D: {
    initial: { opacity: 0, rotateY: 90, scale: 0.6, filter: "blur(15px)" },
    animate: { opacity: 1, rotateY: 0, scale: 1, filter: "blur(0px)" },
    transition: { duration: 1.6, ease: [0.22, 1, 0.36, 1] },
  },
  rotateIn: {
    initial: { opacity: 0, rotate: -8, scale: 0.7, y: 100, filter: "blur(12px)" },
    animate: { opacity: 1, rotate: 0, scale: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 1.5, ease: [0.22, 1, 0.36, 1] },
  },
  zoomTwist: {
    initial: { opacity: 0, scale: 0.3, rotate: 15, rotateX: 30, filter: "blur(20px)" },
    animate: { opacity: 1, scale: 1, rotate: 0, rotateX: 0, filter: "blur(0px)" },
    transition: { duration: 1.6, ease: [0.22, 1, 0.36, 1] },
  },
  perspectiveLeft: {
    initial: { opacity: 0, x: -300, rotateY: 45, z: -200, filter: "blur(15px)" },
    animate: { opacity: 1, x: 0, rotateY: 0, z: 0, filter: "blur(0px)" },
    transition: { duration: 1.5, ease: [0.22, 1, 0.36, 1] },
  },
  perspectiveRight: {
    initial: { opacity: 0, x: 300, rotateY: -45, z: -200, filter: "blur(15px)" },
    animate: { opacity: 1, x: 0, rotateY: 0, z: 0, filter: "blur(0px)" },
    transition: { duration: 1.5, ease: [0.22, 1, 0.36, 1] },
  },
  curtainReveal: {
    initial: { opacity: 0, scaleY: 0, transformOrigin: "top", filter: "blur(10px)" },
    animate: { opacity: 1, scaleY: 1, transformOrigin: "top", filter: "blur(0px)" },
    transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1] },
  },
};

export function AnimatedSection({ children, animation, className = "", delay = 0 }: AnimatedSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const config = animations[animation];

  return (
    <div ref={ref} style={{ perspective: "1500px", overflow: "hidden" }} className={className}>
      <motion.div
        initial={config.initial}
        animate={isInView ? config.animate : config.initial}
        transition={{ ...config.transition, delay }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {children}
      </motion.div>
    </div>
  );
}

// Parallax wrapper for depth effect on scroll
export function ParallaxLayer({ children, speed = 0.5, className = "" }: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [100 * speed, -100 * speed]);

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}
