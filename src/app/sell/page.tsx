import Navbar from "@/components/Navbar";
import { ArrowRight } from "lucide-react";

export default function SellPage() {
  return (
    <main className="min-h-screen bg-white text-zinc-900 selection:bg-blue-500/30">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-8 py-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h1 className="text-[80px] font-bold tracking-tighter leading-[0.9] mb-8">
            Sell Your <br />
            <span className="text-zinc-400">Premium Car</span>
          </h1>
          <p className="text-zinc-500 text-lg max-w-md mb-12">
            Get the best market value for your vehicle. Fast valuation, completely transparent process, and zero hidden fees.
          </p>
          
          <form className="flex flex-col gap-6 max-w-sm">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Vehicle Registration / VIN</label>
              <input type="text" className="border-b border-zinc-200 pb-2 outline-none focus:border-blue-500 transition-colors bg-transparent text-lg font-medium placeholder:text-zinc-300" placeholder="e.g. WA20 ABC" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Mileage</label>
              <input type="number" className="border-b border-zinc-200 pb-2 outline-none focus:border-blue-500 transition-colors bg-transparent text-lg font-medium placeholder:text-zinc-300" placeholder="e.g. 25000" />
            </div>
            
            <button type="button" className="mt-8 bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-full font-bold transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-blue-500/20 flex items-center justify-center gap-2">
              Get Valuation
              <ArrowRight size={18} />
            </button>
          </form>
        </div>
        
        <div className="hidden lg:block">
            <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden">
                <img 
                    src="https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&q=80&w=1000" 
                    alt="Luxury Car Interior" 
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-12 left-12 text-white">
                    <p className="font-bold text-2xl mb-2">"Highest appraisal value locally."</p>
                    <p className="text-white/70 text-sm">Top Rated on Trustpilot</p>
                </div>
            </div>
        </div>
      </div>
    </main>
  );
}
