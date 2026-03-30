"use client";

import { motion, AnimatePresence } from "framer-motion";

const heroContent = [
  {
    title: "Find your dream",
    accent: "Car Deals",
    sub: "The ultimate platform to discover, compare, and reserve the best used cars in your area. Modern, fast, and secure."
  },
  {
    title: "Real-time Chat",
    accent: "with Dealers",
    sub: "Direct communication with verified sellers. Negotiate, ask for details, and get high-res multi-media instantly."
  },
  {
    title: "Reserve your",
    accent: "Favorite Deal",
    sub: "Don't miss out on the perfect machine. Book your car with a single tap and secure the current price."
  },
  {
    title: "Track your",
    accent: "Delivery Live",
    sub: "Watch your dream car travel from the showroom to your doorstep with real-time GPS tracking and updates."
  }
];

interface HeroSectionProps {
  activeSection: number;
}

export default function HeroSection({ activeSection }: HeroSectionProps) {
  const content = heroContent[activeSection] || heroContent[0];

  return (
    <div className="flex flex-col gap-8 max-w-xl">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-6xl md:text-7xl font-bold text-white leading-[1.1] tracking-tight">
            {content.title} <br /> 
            <span className="text-brand-blue">{content.accent}</span>
          </h1>
          <p className="mt-6 text-lg text-white/60 leading-relaxed max-w-md">
            {content.sub}
          </p>
        </motion.div>
      </AnimatePresence>

      <div className="mt-4">
        <p className="text-xs font-bold tracking-[0.2em] text-white/40 uppercase mb-4">Launching starts in</p>
        <div className="flex gap-8">
          <div className="flex flex-col">
            <span className="text-5xl font-bold text-white">32</span>
            <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest mt-1 text-center">Days</span>
          </div>
          <span className="text-5xl font-light text-white/20">:</span>
          <div className="flex flex-col">
            <span className="text-5xl font-bold text-white">12</span>
            <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest mt-1 text-center">Hours</span>
          </div>
          <span className="text-5xl font-light text-white/20">:</span>
          <div className="flex flex-col">
            <span className="text-5xl font-bold text-white">45</span>
            <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest mt-1 text-center">Minutes</span>
          </div>
        </div>
      </div>
    </div>
  );
}
