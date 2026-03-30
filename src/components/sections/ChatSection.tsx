"use client";

import { motion } from "framer-motion";
import PhoneFrame from "../PhoneFrame";

export default function ChatSection() {
  const steps = ["College Search", "Recommendations", "Tracker", "Chat", "Application"];

  return (
    <section className="section-container bg-[#121212] py-32 rounded-[4rem] mx-4 my-10 overflow-hidden relative">
      <div className="max-w-7xl w-full flex flex-col md:flex-row items-center justify-between gap-20">
        {/* Left: Navigation and Text */}
        <div className="flex-1 flex gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6 pl-6"
          >
            {steps.map((step) => (
              <div
                key={step}
                className={`text-sm font-semibold transition-colors relative ${step === "Chat" ? "text-white" : "text-zinc-600 hover:text-zinc-400"
                  }`}
              >
                {step === "Chat" && <div className="absolute -left-[25px] top-1/2 -translate-y-1/2 w-[2px] h-4 bg-blue-500" />}
                {step}
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center max-w-lg"
          >
            <h2 className="text-7xl font-bold text-white leading-tight tracking-tight">
              Engaging <br />
              <span className="flex items-baseline gap-4">
                Experts <span className="opacity-10">Chat</span>
              </span>
            </h2>
            <p className="mt-8 text-zinc-500 text-sm leading-relaxed max-w-sm ml-auto text-right">
              Feel free to inquire, seek counsel, and acquire valuable perspectives to assist you in making well-informed choices regarding your college applications. Receive tailored guidance and assistance every step of the way.
            </p>
          </motion.div>
        </div>

        {/* Right: Phone */}
        <motion.div
          initial={{ opacity: 0, x: 50, rotate: 5 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex-1 flex justify-center scale-110 translate-x-12"
        >
          <PhoneFrame variant="dark" screen="dashboard" />
        </motion.div>
      </div>

      {/* Scroll indicator overlay from SS 2 */}
      <div className="absolute left-10 bottom-10">
        <div className="w-5 h-8 border-2 border-zinc-700 rounded-full flex justify-center p-1.5">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-1 bg-zinc-700 rounded-full"
          />
        </div>
      </div>
    </section>
  );
}
