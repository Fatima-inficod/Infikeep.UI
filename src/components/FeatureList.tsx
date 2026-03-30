"use client";

import { Search, MessageSquare, Bookmark, Activity } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  { icon: Search, label: "SEARCH" },
  { icon: MessageSquare, label: "CHAT" },
  { icon: Bookmark, label: "RESERVE" },
  { icon: Activity, label: "TRACK" },
];

interface FeatureListProps {
  activeSection: number;
}

export default function FeatureList({ activeSection }: FeatureListProps) {
  return (
    <div className="flex flex-col gap-6 items-center">
      {features.map((item, i) => (
        <motion.div
          key={item.label}
          animate={{ 
            opacity: activeSection === i ? 1 : 0.3,
            scale: activeSection === i ? 1.1 : 1
          }}
          className={`flex flex-col items-center gap-2 p-3 rounded-2xl transition-all ${
            activeSection === i ? "bg-white/10 text-brand-blue" : "text-white/30 hover:text-white/60"
          }`}
        >
          <item.icon size={22} strokeWidth={activeSection === i ? 2.5 : 2} />
          <span className="text-[10px] font-bold tracking-widest">{item.label}</span>
        </motion.div>
      ))}
    </div>
  );
}
