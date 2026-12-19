"use client";

import { motion, useReducedMotion } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

type MotionProjectCardProps = {
  children: ReactNode;
  className: string;
};

export default function MotionProjectCard({ children, className }: MotionProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();

  const updateSpotlight = (event: PointerEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
  };

  return (
    <motion.article
      className={className}
      onPointerMove={updateSpotlight}
      initial={false}
      whileHover={shouldReduceMotion ? undefined : { y: -7, rotateX: 1.2, rotateY: -1.2 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.995 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
    </motion.article>
  );
}
