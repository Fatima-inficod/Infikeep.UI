"use client";

import { motion } from "framer-motion";
import { Car, Calculator, Users } from "lucide-react";

const cards = [
  {
    icon: <Car className="text-zinc-700" size={24} />,
    title: "Manage Multiple Businesses",
    text: "Create and switch between distinct business units easily. Each unit maintains independent vehicles, parties, and distinct financial flows."
  },
  {
    icon: <Calculator className="text-zinc-700" size={24} />,
    title: "Automate Financial Workflows",
    text: "Seamlessly connect vehicle purchases to final sales with precise cost tracking. Calculate bottom-line profits automatically per vehicle."
  },
  {
    icon: <Users className="text-zinc-700" size={24} />,
    title: "Distribute Partner Profits",
    text: "Track partner investments and equity types. The system automatically calculates precise profit cuts for each partner as sales complete."
  }
];

export default function StepsSection() {
  return (
    <section className="relative z-30 bg-white py-32 rounded-t-[5rem] -mt-20 shadow-[0_-20px_50px_rgba(0,0,0,0.1)]">
      <div className="max-w-7xl w-full mx-auto">
        <div className="flex justify-between items-start mb-20 px-8">
          <motion.div
            initial={{ opacity: 0, x: -5 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-[1px] h-6 bg-orange-500" />
            <span className="text-sm font-bold text-zinc-800">Advanced Modules</span>
          </motion.div>

        </div>

        <div className="overflow-hidden mb-24 px-8">
          <motion.h2
            initial={{ x: "-100%" }}
            whileInView={{ x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-bold text-zinc-800 leading-[0.9] tracking-tighter"
          >
            Powerful Features for
          </motion.h2>
          <motion.h2
            initial={{ x: "100%" }}
            whileInView={{ x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-bold text-zinc-800 leading-[0.9] tracking-tighter text-right mt-2"
          >
            Your Dealership
          </motion.h2>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.2 }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4"
        >
          {cards.map((card, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
              }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-[#0b1b36] rounded-[3rem] p-10 flex flex-col gap-8 text-white relative group cursor-pointer"
            >
              {/* Folder tab effect */}

              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg transition-transform group-hover:rotate-12">
                  {card.icon}
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="text-2xl font-bold leading-tight">{card.title}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{card.text}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
