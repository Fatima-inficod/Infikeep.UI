"use client";

import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import {
  DashboardScreen,
  PurchasesScreen,
  SalesScreen,
  ExpensesScreen,
  DaybookScreen,
  OnboardingScreen
} from "./MobileScreens";

interface PhoneFrameProps {
  children?: React.ReactNode;
  variant?: "light" | "dark";
  screen?: "dashboard" | "purchases" | "sales" | "expenses" | "daybook" | "onboarding";
  tilt?: boolean;
}

export default function PhoneFrame({ variant = "light", screen = "dashboard", tilt = false }: PhoneFrameProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!tilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: tilt ? rotateX : 0,
        rotateY: tilt ? rotateY : 0,
        perspective: 1000
      }}
      className="relative group transition-all duration-500 ease-out"
    >
      {/* Phone Case */}
      <motion.div
        animate={{ y: tilt ? [0, -10, 0] : 0 }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className={`w-[320px] h-[640px] rounded-[3.5rem] border-[12px] shadow-2xl ${variant === "light"
          ? "border-zinc-900 shadow-zinc-200"
          : "border-zinc-800 shadow-blue-900"
          } overflow-hidden relative bg-white`}
      >
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-zinc-900 rounded-b-3xl z-50 flex items-center justify-center gap-2">
          <div className="w-10 h-1.5 bg-zinc-800 rounded-full" />
        </div>

        {/* Content */}
        <div className="h-full w-full overflow-hidden relative bg-[#0b1b36]">
          <AnimatePresence>
            <motion.div
              key={screen}
              initial={{ y: -640 }}
              animate={{ y: 0 }}
              exit={{ y: 640 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute inset-0"
            >
              {screen === "dashboard" && <DashboardScreen />}
              {screen === "purchases" && <PurchasesScreen />}
              {screen === "sales" && <SalesScreen />}
              {screen === "expenses" && <ExpensesScreen />}
              {screen === "daybook" && <DaybookScreen />}
              {screen === "onboarding" && <OnboardingScreen />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Home Indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-24 h-1.5 bg-zinc-200 rounded-full" />
      </motion.div>
    </motion.div>
  );
}
