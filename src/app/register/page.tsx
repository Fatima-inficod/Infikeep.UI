"use client";

import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import { Info } from "lucide-react";

export default function RegisterPage() {
    const params = useSearchParams();
    const plan = params.get("plan");

    return (
        <main className="min-h-screen bg-[#0b1b36] text-white">
            <Navbar />

            <div className="max-w-xl mx-auto px-6 py-32">
                <h1 className="text-4xl font-bold mb-4">
                    Create Your Account
                </h1>
                <div className="text-zinc-400 mb-8 border border-zinc-500 p-4 rounded-xl flex gap-2 items-top"><Info className="text-orange-500 mt-1.5" size={18} />you will recieve an email with your credentials and app link after registration</div>
                <p className="text-zinc-400 mb-8">
                    Selected Plan:{" "}
                    <span className="text-orange-500 font-semibold">
                        {plan?.toUpperCase()}
                    </span>
                </p>

                <div className="space-y-4">
                    <input className="input" placeholder="Full Name" />
                    <input className="input" placeholder="Business Name" />
                    <input className="input" placeholder="Mobile Number" />
                    <input className="input" placeholder="Email" />
                    <input className="input" placeholder="Password" type="password" />

                    <button className="w-full bg-orange-500 py-3 rounded-xl font-semibold">
                        Register & Continue →
                    </button>
                </div>
            </div>
        </main>
    );
}