"use client";

import { Smartphone } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto w-full mix-blend-difference pointer-events-auto">
      <Link href="/" className="text-xl font-bold tracking-tighter text-white">
        USED CAR DEALS
      </Link>

      <div className="absolute left-1/2 -translate-x-1/2 hidden lg:flex items-center gap-8 text-xs font-bold tracking-widest uppercase text-white/70">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <Link href="/catalog" className="hover:text-white transition-colors">Catalog</Link>
        <Link href="/sell" className="hover:text-white transition-colors">Sell</Link>
        <Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link>
        <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy</Link>
        <Link href="/terms-and-conditions" className="hover:text-white transition-colors">Terms</Link>
      </div>

      <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-full font-bold transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-orange-500/20 flex items-center gap-2 text-xs">
        Get Mobile App
        <Smartphone size={14} fill="currentColor" />
      </button>
    </nav>
  );
}

