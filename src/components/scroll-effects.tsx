"use client";

import { useRef, type ReactNode } from "react";
import { motion, useAnimationControls, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
  amount?: number;
  as?: "div" | "article";
};

export function ScrollReveal({
  children,
  className,
  delay = 0,
  direction = "up",
  amount = 0.16,
  as = "div",
}: RevealProps) {
  const Component = as === "article" ? motion.article : motion.div;
  const { initial, controls, onViewportEnter } = useScrollReplay({ direction, delay });

  return (
    <Component
      className={className}
      initial={initial}
      animate={controls}
      onViewportEnter={onViewportEnter}
      viewport={{ once: false, amount, margin: "0px 0px -8% 0px" }}
    >
      {children}
    </Component>
  );
}

export function useScrollReplay({ direction = "up", delay = 0 }: Pick<RevealProps, "direction" | "delay"> = {}) {
  const reduceMotion = useReducedMotion();
  const controls = useAnimationControls();
  const hasEntered = useRef(false);
  const lastReplayAt = useRef(0);
  const distance = reduceMotion ? 0 : 44;
  const initial = reduceMotion ? false : {
    opacity: 0,
    y: direction === "up" ? distance : 0,
    x: direction === "left" ? -distance : direction === "right" ? distance : 0,
  };

  const onViewportEnter = (entry: IntersectionObserverEntry) => {
    const visible = { opacity: 1, x: 0, y: 0 };
    if (reduceMotion) {
      controls.set(visible);
      return;
    }

    const now = Date.now();
    if (hasEntered.current && now - lastReplayAt.current < 520) return;
    lastReplayAt.current = now;

    if (!hasEntered.current) {
      hasEntered.current = true;
      void controls.start({
        ...visible,
        transition: { duration: 0.78, delay, ease: [0.22, 1, 0.36, 1] },
      });
      return;
    }

    controls.set({ opacity: 0.68, x: 0, y: entry.boundingClientRect.top < 0 ? -18 : 18 });
    void controls.start({
      ...visible,
      transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
    });
  };

  return { initial, controls, onViewportEnter };
}

export function ScrollParallax({ children, className }: { children: ReactNode; className?: string }) {
  const container = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: container, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-30, 30]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1.02]);

  return (
    <div ref={container} className={`scroll-parallax${className ? ` ${className}` : ""}`}>
      <motion.div className="scroll-parallax__layer" style={reduceMotion ? undefined : { y, scale }}>
        {children}
      </motion.div>
    </div>
  );
}

export function ScrollProgress() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const scaleX = reduceMotion ? scrollYProgress : smoothScaleX;

  return (
    <motion.div
      className="scroll-progress"
      aria-hidden="true"
      style={{ scaleX }}
    />
  );
}
