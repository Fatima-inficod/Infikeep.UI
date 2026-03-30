"use client";

import { motion } from "framer-motion";
import LetterReveal from "../LetterReveal";

const images = [
  { src: "https://images.unsplash.com/photo-1549317661-bd32c8ce0be2?w=800", size: "col-span-1 md:col-span-2 row-span-1 md:row-span-2 min-h-[300px]" },
  { src: "https://images.unsplash.com/photo-1550355291-bbee04a92027?w=400", size: "col-span-1 md:col-span-1 row-span-1 md:row-span-1 min-h-[300px]" },
  { src: "https://images.unsplash.com/photo-1562223049-34dc517c385b?w=400", size: "col-span-1 md:col-span-1 row-span-1 md:row-span-2 min-h-[300px]" },
  { src: "https://images.unsplash.com/photo-1518987048-93e29699e79a?w=400", size: "col-span-1 md:col-span-1 row-span-1 md:row-span-1 min-h-[300px]" },
];

export default function ShowcaseSection() {
  return (
    <section className="bg-white py-32 px-8">
      <div className="max-w-7xl mx-auto">
        <LetterReveal 
          text="Centralize your automobile business operations. From purchase to sale, manage multiple businesses independently with Used Car Deals."
          className="text-4xl font-bold text-zinc-900 leading-tight mb-24 max-w-3xl"
          speed={0.015}
        />

        <div className="relative grid grid-cols-1 md:grid-cols-3 grid-rows-auto md:grid-rows-3 gap-6 h-auto md:h-[800px]">
          <div className="absolute inset-0 hidden md:flex items-center justify-center pointer-events-none -translate-y-12">
             <div className="text-[10rem] xl:text-[12rem] font-black text-[#0b1b36]/5 tracking-tighter select-none whitespace-nowrap">
                MANAGEMENT
             </div>
          </div>
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className={`relative overflow-hidden rounded-[3rem] shadow-2xl ${img.size}`}
            >
              <img src={img.src} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
