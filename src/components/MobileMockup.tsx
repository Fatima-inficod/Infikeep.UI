"use client";

import { Search, Bell, Settings2, Star, MapPin, Send, ChevronLeft, Phone, MoreHorizontal, Calendar, Gauge, Fuel, Zap, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// --- MOCK DATA ---
const categories = ["All", "SUV", "Electric", "Luxury", "Sedan", "Sports"];
const cars = [
  {
    id: 1,
    name: "BMW M3 Sedan",
    rating: 4.8,
    location: "Munich, Germany",
    price: "$72,500",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800",
  },
];

// --- SUB-COMPONENTS ---

const SearchScreen = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full">
    {/* App Header */}
    <div className="px-6 mt-8 flex justify-between items-center">
      <div>
        <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Welcome back,</p>
        <h3 className="text-white font-bold text-lg">Alex Carter</h3>
      </div>
      <div className="w-10 h-10 rounded-full glass flex items-center justify-center text-white relative">
        <Bell size={18} />
        <span className="absolute top-2 right-2 w-2 h-2 bg-brand-blue rounded-full" />
      </div>
    </div>

    {/* Search */}
    <div className="px-6 mt-6">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
        <input 
          type="text" 
          placeholder="Search beautiful cars..." 
          className="w-full h-12 glass rounded-2xl pl-12 pr-4 text-sm text-white focus:outline-none placeholder:text-white/20"
        />
        <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl bg-brand-blue flex items-center justify-center text-white">
          <Settings2 size={14} />
        </button>
      </div>
    </div>

    {/* Categories */}
    <div className="mt-6 flex gap-3 px-6 overflow-x-auto no-scrollbar pb-2">
      {categories.map((cat, i) => (
        <button key={cat} className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap ${i === 0 ? "bg-brand-blue text-white" : "glass text-white/40"}`}>
          {cat}
        </button>
      ))}
    </div>

    {/* List Count */}
    <div className="px-6 mt-6">
      <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">214 cars found nearby</p>
    </div>

    {/* Car Cards */}
    <div className="px-6 mt-4 flex flex-col gap-4">
      {cars.map((car) => (
        <div key={car.id} className="glass rounded-3xl p-3 flex flex-col gap-3">
          <div className="relative h-32 w-full rounded-2xl overflow-hidden">
            <img src={car.image} alt={car.name} className="w-full h-full object-cover" />
            <div className="absolute top-2 right-2 glass px-2 py-1 rounded-lg flex items-center gap-1">
              <Star size={10} className="text-yellow-400 fill-yellow-400" />
              <span className="text-[10px] text-white font-bold">{car.rating}</span>
            </div>
          </div>
          <div className="px-1 pb-1">
            <h4 className="text-white font-bold text-sm tracking-tight">{car.name}</h4>
            <div className="flex justify-between items-end mt-1">
              <div className="flex items-center gap-1 text-white/30">
                <MapPin size={10} />
                <span className="text-[10px] font-bold">{car.location}</span>
              </div>
              <span className="text-brand-blue font-bold text-sm">{car.price}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  </motion.div>
);

const ChatScreen = () => (
  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="h-full flex flex-col">
    <div className="px-6 mt-8 flex justify-between items-center border-b border-white/5 pb-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full glass overflow-hidden border border-white/10">
          <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" alt="Seller" />
        </div>
        <div>
          <h3 className="text-white font-bold text-sm">Stefan BMW Munich</h3>
          <p className="text-[10px] text-brand-blue font-bold uppercase tracking-widest">Online</p>
        </div>
      </div>
      <div className="flex gap-2 text-white/40">
        <Phone size={18} />
        <MoreHorizontal size={18} />
      </div>
    </div>
    <div className="flex-1 p-6 flex flex-col gap-4 overflow-y-auto no-scrollbar">
      <div className="glass-dark p-4 rounded-2xl rounded-bl-none max-w-[80%] self-start border border-white/5">
        <p className="text-xs text-white/80 leading-relaxed">Hi Alex! The BMW M3 is still available. Would you like to schedule a virtual tour or test drive next week?</p>
      </div>
      <div className="bg-brand-blue p-4 rounded-2xl rounded-br-none max-w-[80%] self-end">
        <p className="text-xs text-white leading-relaxed">That sounds great, Stefan! Is it possible to see more interior photos first?</p>
      </div>
      <div className="glass-dark p-4 rounded-2xl rounded-bl-none max-w-[80%] self-start border border-white/5">
        <p className="text-xs text-white/80 leading-relaxed">Absolutely! I'm sending over the high-res gallery right now. It has the full Merino leather interior.</p>
      </div>
    </div>
    <div className="p-4 glass m-4 mb-8 rounded-2xl flex items-center gap-3">
      <input type="text" placeholder="Type a message..." className="bg-transparent text-xs text-white outline-none flex-1 placeholder:text-white/20" />
      <button className="w-8 h-8 rounded-xl bg-brand-blue flex items-center justify-center text-white"><Send size={14} /></button>
    </div>
  </motion.div>
);

const BookingScreen = () => (
  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.05 }} className="h-full flex flex-col">
    <div className="relative h-[45%] w-full">
      <img src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" />
      <div className="absolute top-6 left-6 w-10 h-10 rounded-full glass flex items-center justify-center text-white"><ChevronLeft size={20} /></div>
      <div className="absolute top-6 right-6 w-10 h-10 rounded-full glass flex items-center justify-center text-white"><Star size={20} className="fill-yellow-400 text-yellow-400" /></div>
    </div>
    <div className="flex-1 glass-dark -mt-10 rounded-t-[3rem] p-8 border-t border-white/10">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-white">BMW M3 Sedan</h2>
          <p className="text-white/40 text-xs mt-1">Limited Competition Edition</p>
        </div>
        <div className="text-right">
          <p className="text-brand-blue text-xl font-bold">$72,500</p>
          <p className="text-[10px] text-white/20 mt-1 uppercase font-bold tracking-widest">Excl. Taxes</p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 mt-8">
        <div className="glass p-3 rounded-2xl flex flex-col items-center gap-1">
          <Gauge size={16} className="text-brand-blue" />
          <span className="text-[10px] text-white font-bold">290 km/h</span>
        </div>
        <div className="glass p-3 rounded-2xl flex flex-col items-center gap-1">
          <Fuel size={16} className="text-brand-blue" />
          <span className="text-[10px] text-white font-bold">Hybrid</span>
        </div>
        <div className="glass p-3 rounded-2xl flex flex-col items-center gap-1">
          <Zap size={16} className="text-brand-blue" />
          <span className="text-[10px] text-white font-bold">510 HP</span>
        </div>
      </div>
      <button className="w-full bg-brand-blue text-white font-bold py-4 rounded-3xl mt-auto shadow-xl shadow-blue-500/20 active:scale-95 transition-transform">
        Reserve This Deal
      </button>
    </div>
  </motion.div>
);

const TrackingScreen = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex flex-col p-6">
    <div className="flex justify-between items-center mt-4">
      <div>
        <h3 className="text-xl font-bold text-white tracking-tight">Delivery Track</h3>
        <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-bold mt-1">Car Order ID: #BMW34921</p>
      </div>
      <div className="w-12 h-12 rounded-2xl glass overflow-hidden p-1 border border-white/10">
        <img src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=100" className="w-full h-full object-cover rounded-xl" />
      </div>
    </div>

    {/* Simple Map Visualization */}
    <div className="mt-8 flex-1 glass rounded-4xl relative overflow-hidden border border-white/5">
      <div className="absolute inset-0 bg-[#0f172a] opacity-50" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          <div className="w-32 h-32 border-2 border-dashed border-brand-blue/30 rounded-full animate-ping" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-4 h-4 bg-brand-blue rounded-full shadow-[0_0_20px_rgba(59,130,246,0.8)]" />
          </div>
        </div>
      </div>
      <div className="absolute bottom-4 left-4 right-4 glass p-3 rounded-2xl backdrop-blur-md flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-brand-blue/20 flex items-center justify-center text-brand-blue"><Gauge size={20} /></div>
        <div>
          <p className="text-[10px] text-white/40 font-bold uppercase">Estimated Arrival</p>
          <p className="text-xs text-white font-bold">Today, 2:45 PM</p>
        </div>
        <div className="ml-auto flex items-center gap-1.5 bg-brand-blue/20 text-brand-blue px-3 py-1.5 rounded-lg">
          <CheckCircle2 size={12} />
          <span className="text-[10px] font-bold">ON TRACK</span>
        </div>
      </div>
    </div>

    <div className="mt-8 mb-4">
      <h4 className="text-[10px] text-white/30 uppercase font-bold tracking-widest mb-6 px-2">Shipment details</h4>
      <div className="space-y-6">
        {[
          { label: "Vehicle Prepared", sub: "Munich Service Center", active: true, done: true },
          { label: "Out for Transit", sub: "A8 Highway Berlin", active: true, done: false },
        ].map((step, i) => (
          <div key={i} className="flex gap-4 px-2">
            <div className="flex flex-col items-center">
              <div className={`w-3 h-3 rounded-full ${step.done ? "bg-brand-blue" : "border-2 border-brand-blue"} shadow-[0_0_10px_rgba(59,130,246,0.3)]`} />
              {i === 0 && <div className="w-[1px] h-10 bg-brand-blue/20 mt-2" />}
            </div>
            <div>
              <p className={`text-xs font-bold ${step.active ? "text-white" : "text-white/20"}`}>{step.label}</p>
              <p className="text-[10px] text-white/30 font-bold mt-1">{step.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </motion.div>
);

// --- MAIN COMPONENT ---

interface MobileMockupProps {
  activeSection: number;
}

export default function MobileMockup({ activeSection }: MobileMockupProps) {
  const screens = [<SearchScreen key="0" />, <ChatScreen key="1" />, <BookingScreen key="2" />, <TrackingScreen key="3" />];

  return (
    <div className="relative group">
      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="w-[320px] h-[640px] rounded-[3.5rem] border-[10px] border-white/10 glass-dark overflow-hidden relative shadow-2xl shadow-blue-500/10 flex flex-col"
      >
        <AnimatePresence mode="wait">
          {screens[activeSection]}
        </AnimatePresence>
        
        {/* Home Indicator */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-24 h-1.5 bg-white/10 rounded-full" />
      </motion.div>
      
      {/* Decorative Blur */}
      <div className="absolute -z-10 -top-20 -left-20 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px]" />
      <div className="absolute -z-10 -bottom-20 -right-20 w-64 h-64 bg-blue-400/10 rounded-full blur-[100px]" />
    </div>
  );
}
