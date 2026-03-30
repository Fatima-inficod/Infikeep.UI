"use client";

import { motion } from "framer-motion";

export default function LetterReveal({ text, className = "", delay = 0, speed = 0.02 }: { text: string; className?: string; delay?: number; speed?: number }) {
  const words = text.split(" ");

  const container = {
    hidden: { opacity: 0 },
    visible: (i: number = 1) => ({
      opacity: 1,
      transition: { staggerChildren: speed, delayChildren: delay * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  // Track global letter index for stagger continuity
  let letterIndex = 0;

  return (
    <motion.h2
      className={`flex flex-wrap gap-x-[0.3em] ${className}`}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-flex whitespace-nowrap">
          {Array.from(word).map((letter) => {
            const idx = letterIndex++;
            return (
              <motion.span key={idx} variants={child as any}>
                {letter}
              </motion.span>
            );
          })}
        </span>
      ))}
    </motion.h2>
  );
}
