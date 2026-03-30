"use client";

import { motion } from "framer-motion";
import PhoneFrame from "../PhoneFrame";
import { Search, MessageSquare, Edit3, Eye } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="section-container bg-white overflow-hidden relative">
      <div className="max-w-7xl w-full flex flex-col md:flex-row items-center justify-between gap-12 py-20">
        {/* Left: Text & Countdown */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex-1 flex flex-col gap-12"
        >
          <div className="max-w-sm">
            <p className="text-zinc-500 text-sm leading-relaxed font-medium">
              Discover, apply, succeed – UVER makes college search effortless. Your future starts right here.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-zinc-400">
              <span className="text-lg">⏳</span>
              <span className="text-[10px] uppercase font-bold tracking-[0.2em]">Launching starts in</span>
            </div>
            <div className="flex gap-8 items-baseline">
              {[
                { val: "23", label: "days" },
                { val: "22", label: "hours" },
                { val: "4", label: "minutes", special: true },
              ].map((item, i) => (
                <motion.div 
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="flex flex-col"
                >
                  <span className="text-6xl font-bold text-zinc-800">
                    {item.val} {item.special && <span className="inline-block translate-y-[-4px]">⎴</span>}
                  </span>
                  <span className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest mt-1">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Center: Phone */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: "circOut" }}
          viewport={{ once: true }}
          className="flex-1 flex justify-center"
        >
          <PhoneFrame screen="dashboard" />
        </motion.div>

        {/* Right: Features */}
        <div className="hidden lg:flex flex-col gap-6 items-start ml-12">
          {[
            { icon: Search, label: "SEARCH", active: true },
            { icon: MessageSquare, label: "CHAT", active: false },
            { icon: Edit3, label: "APPLY", active: false },
            { icon: Eye, label: "TRACK", active: false },
          ].map((item, i) => (
            <div key={item.label} className={`flex items-center gap-3 group cursor-pointer ${item.active ? "text-zinc-800" : "text-zinc-300"}`}>
              <item.icon size={20} strokeWidth={item.active ? 2.5 : 2} />
              <span className="text-xs font-bold tracking-widest uppercase">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
