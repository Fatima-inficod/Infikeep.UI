"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import LetterReveal from "../LetterReveal";

export default function MissionSection() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#0b1b36]">
      {/* Background Video placeholder logic - usually would be a <video> but I'll use a gif/high quality image with dark overlay for now */}
      <div className="absolute inset-0">
        <img
          src="/images/page-title-bg1.jpg"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b1b36]/70 via-[#0b1b36]/40 to-[#0b1b36]" />
      </div>

      <div className="max-w-7xl w-full px-8 flex flex-col items-center text-center z-10">
        <LetterReveal
          text="At Used Car Deals, we're on a mission to revolutionize automobile business management. We provide modern data-driven tools."
          className="text-5xl font-bold text-white leading-tight tracking-tight mb-12 max-w-4xl"
          speed={0.01}
        />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-zinc-500 text-lg max-w-2xl mb-12"
        >
          Reducing operation errors and maximizing returns.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          className="bg-orange-500 text-white px-10 py-5 rounded-full font-bold flex items-center gap-3 shadow-2xl shadow-orange-500/20"
        >
          Start Free Trial
          <ArrowRight size={20} />
        </motion.button>
      </div>
    </section>
  );
}
