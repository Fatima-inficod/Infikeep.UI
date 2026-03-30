"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function BackgroundText() {
  const { scrollYProgress } = useScroll();
  const x = useTransform(scrollYProgress, [0, 1], [0, -1000]);

  return (
    <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none opacity-[0.03]">
      <motion.div style={{ x }} className="whitespace-nowrap flex gap-20 items-center h-full">
        {["GERMANY", "USA", "UK", "FRANCE", "CANADA", "JAPAN", "AUSTRALIA"].map((country) => (
          <span key={country} className="text-[25rem] font-bold text-transparent stroke-black stroke-2" style={{ WebkitTextStroke: "2px #121212" }}>
            {country}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
