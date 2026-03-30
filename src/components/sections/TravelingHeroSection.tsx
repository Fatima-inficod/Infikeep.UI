"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, useMotionValue, useSpring } from "framer-motion";
import { useState, useEffect } from "react";
import PhoneFrame from "../PhoneFrame";
import { LineChart, Car, Users, LayoutDashboard, FileText, ArrowRight } from "lucide-react";
import LetterReveal from "../LetterReveal";
import Link from "next/link";

export default function TravelingHeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeInternalState, setActiveInternalState] = useState(-1);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    setIsMobile(window.innerWidth < 1024);
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Phone Position
  const phoneX = useTransform(scrollYProgress, [0.04, 0.14], [isMobile ? "0px" : "50px", isMobile ? "0px" : "550px"]);
  const phoneScale = useTransform(scrollYProgress, [0, 0.04, 0.12], [0.85, 1.15, isMobile ? 1 : 0.85]);
  const phoneY = useTransform(scrollYProgress, [0.85, 1], ["0%", isMobile ? "0%" : "-100%"]);

  // Section Transitions
  const bgOpacity = useTransform(scrollYProgress, [0.04, 0.12], [0, 1], { clamp: true });
  const heroOpacity = useTransform(scrollYProgress, [0.04, 0.12], [1, 0], { clamp: true });
  const heroVisibility = useTransform(heroOpacity, [0, 0.05], ["hidden", "visible"]);

  // Section 2 Content Visibility
  const chatContentOpacity = useTransform(scrollYProgress, [0.12, 0.16], [0, 1], { clamp: true });
  const chatVisibility = useTransform(chatContentOpacity, [0, 0.01], ["hidden", "visible"]);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const tiltX = useSpring(useTransform(mouseX, [0, 1], [-35, 35]), { damping: 20 });
  const tiltY = useSpring(useTransform(mouseY, [0, 1], [35, -35]), { damping: 20 });

  const handleGlobalMouseMove = (e: React.MouseEvent) => {
    if (scrollYProgress.get() > 0.25) {
      mouseX.set(0.5);
      mouseY.set(0.5);
      return;
    }
    mouseX.set(e.clientX / window.innerWidth);
    mouseY.set(e.clientY / window.innerHeight);
  };

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.16) setActiveInternalState(-1);
    else if (latest < 0.29) setActiveInternalState(0);
    else if (latest < 0.42) setActiveInternalState(1);
    else if (latest < 0.55) setActiveInternalState(2);
    else if (latest < 0.68) setActiveInternalState(3);
    else setActiveInternalState(4);
  });

  const scrollToStep = (index: number) => {
    if (!containerRef.current) return;
    const scrollable = containerRef.current.getBoundingClientRect().height - window.innerHeight;
    const absoluteTop = window.scrollY + containerRef.current.getBoundingClientRect().top;
    const offsets = [0.22, 0.35, 0.48, 0.61, 0.78];
    window.scrollTo({
      top: absoluteTop + (offsets[index] * scrollable),
      behavior: 'smooth'
    });
  };

  const steps = ["Business Dashboard", "Purchases Inventory", "Sales Returns", "Income Expenses", "Daily Cashflow"];
  const screenKeys: ("dashboard" | "purchases" | "sales" | "expenses" | "daybook")[] = ["dashboard", "purchases", "sales", "expenses", "daybook"];

  const stepDescriptions = [
    "Get a real-time overview of total stock, vehicles on sale, financial summaries, and payment dues.",
    "Manage vehicle purchases, record additional costs, assign agents, and handle purchase returns effortlessly.",
    "Record sold vehicles, auto-generate sale letters, and accurately track balance dues and profit splits.",
    "Add and organize operations easily. Track fuel costs, office salaries, repairs, and miscellaneous income.",
    "Maintain transparent daily cash flow records. Track total cash in and out by date, party, or vehicle."
  ];

  return (
    <div ref={containerRef} onMouseMove={handleGlobalMouseMove} className="h-[500vh] relative" style={{ position: "relative" }}>
      {/* Sticky Viewport - bg toggles via CSS transition based on React state */}
      <div className={`sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden transition-colors duration-700 ${activeInternalState >= 0 ? 'bg-[#0b1b36]' : 'bg-white'}`}>

        <div className="max-w-7xl w-full flex items-center justify-center relative px-8 md:px-24 h-full">

          {/* SECTION 1: HERO CONTENT */}
          <motion.div
            style={{
              opacity: heroOpacity,
              visibility: heroVisibility,
              zIndex: 10
            }}
            className="absolute left-8 lg:left-24 top-1/2 -translate-y-1/2 flex flex-col gap-12 max-w-sm pointer-events-none"
          >
            <p className="text-zinc-500 text-sm leading-relaxed font-medium">
              Track Your Business Effortlessly. Purchases, sales, payments, expenses, and vehicles — all in one powerful platform.
            </p>
            <div className="flex flex-col gap-4 mt-6">
              <div className="flex items-center gap-2 text-zinc-400">
                <span className="text-lg">⚡</span>
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-orange-500">Live Analytics Engine</span>
              </div>
              <div className="flex gap-8 items-baseline">
                <div className="flex flex-col"><span className="text-6xl font-bold text-zinc-800 tracking-tighter">10K<span className="text-orange-500 translate-y-[-4px] text-4xl leading-[0]">+</span></span><span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-2">Vehicles</span></div>
                <div className="flex flex-col"><span className="text-6xl font-bold text-zinc-800 tracking-tighter">99<span className="text-orange-500 translate-y-[-4px] text-4xl leading-[0]">%</span></span><span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-2">Accuracy</span></div>
                <div className="flex flex-col"><span className="text-6xl font-bold text-zinc-800 tracking-tighter">24<span className="text-orange-500 translate-y-[-4px] text-4xl leading-[0]">/</span>7</span><span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-2">Uptime</span></div>
              </div>
              <div className="flex items-center gap-4 mt-6 pointer-events-auto">

                {/* PRIMARY */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg shadow-orange-500/20 transition"
                >
                  <Link href="/register?plan=free&name=FREE" className="flex items-center gap-2 cursor-pointer">
                    Start Free Trial
                    <ArrowRight size={16} />
                  </Link>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* TRAVELING PHONE */}
          <motion.div
            style={{
              x: phoneX,
              y: phoneY,
              scale: phoneScale,
              rotateX: tiltY,
              rotateY: tiltX,
              perspective: 1500
            }}
            className="z-20 pointer-events-none transform-style-3d"
          >
            <PhoneFrame
              variant={activeInternalState >= 0 ? "dark" : "light"}
              screen={activeInternalState === -1 ? "onboarding" : screenKeys[activeInternalState]}
            />
          </motion.div>

          {/* SECTION 2: CONTENT GRID */}
          <div
            style={{ zIndex: 20 }}
            className={`absolute inset-0 flex items-center px-4 md:px-12 lg:px-8 xl:px-4 transition-opacity duration-500 ${activeInternalState >= 0 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 w-full gap-4 xl:gap-8 items-center h-full">
              {/* Left: Category Sidebar */}
              <div className="hidden lg:flex col-span-2 flex-col justify-center gap-8 pl-4 h-screen relative">
                {steps.map((step, i) => (
                  <div
                    key={step}
                    onClick={() => scrollToStep(i)}
                    className={`text-xs font-bold tracking-widest uppercase cursor-pointer transition-all duration-500 relative text-white ${i === activeInternalState ? "translate-x-4" : ""}`}
                  >                    {i === activeInternalState && (
                    <motion.div
                      layoutId="activeBar"
                      className="absolute -left-[49px] top-1/2 -translate-y-1/2 w-[2px] h-6 bg-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.5)]"
                    />
                  )}
                    {step}
                  </div>
                ))}

                {/* Mouse Icon from SS */}
                <div className="absolute bottom-20 left-12 w-6 h-10 border-2 border-zinc-700 rounded-full flex justify-center pt-2">
                  <motion.div
                    animate={{ y: [0, 15, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-1 h-2 bg-zinc-700 rounded-full"
                  />
                </div>
              </div>

              {/* Center: Large Content */}
              <div className="col-span-1 lg:col-span-6 flex flex-col justify-center h-full relative z-30 pt-32 lg:pt-0 lg:pr-8 xl:pr-4 lg:pl-12">
                <div className="h-[400px] w-full relative">
                  {steps.map((step, i) => (
                    <motion.div
                      key={step}
                      initial={false}
                      animate={{
                        opacity: i === activeInternalState ? 1 : 0,
                        y: i === activeInternalState ? 0 : 40,
                        scale: i === activeInternalState ? 1 : 0.95,
                        filter: i === activeInternalState ? "blur(0px)" : "blur(10px)"
                      }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 flex flex-col justify-center items-start text-left"
                    >
                      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[0.9] tracking-tight mb-8">
                        {step.split(' ')[0]} <br />
                        <span className="text-white">
                          {step.split(' ').slice(1).join(' ') || "Management"}
                        </span>
                      </h2>
                      <p className="text-white text-sm md:text-base leading-relaxed max-w-lg mt-2 font-medium">
                        {stepDescriptions[i]}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Right: Occupied by Phone (X trans) */}
              <div className="hidden lg:block col-span-4" />
            </div>
          </div>

          {/* Sidebar Features (Hero Mode) */}
          <motion.div
            style={{
              opacity: heroOpacity,
              visibility: heroVisibility
            }}
            className="absolute right-8 lg:right-24 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-6 items-start ml-12 pointer-events-none"
          >
            {[{ icon: LayoutDashboard, label: "DASHBOARD" }, { icon: Car, label: "VEHICLES" }, { icon: LineChart, label: "SALES" }, { icon: FileText, label: "DAYBOOK" }].map((item, i) => (
              <div key={item.label} className={`flex items-center gap-3 ${i === 0 ? "text-zinc-800" : "text-zinc-200"}`}>
                <item.icon size={20} />
                <span className="text-[10px] font-bold tracking-widest uppercase">{item.label}</span>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </div>
  );
}
