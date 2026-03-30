"use client";

import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useRouter } from "next/navigation";

const plans = [
    {
        name: "Free Trial",
        price: "₹0",
        desc: "Try all features free for 7 days",
        features: [
            "Up to 10 Vehicles",
            "Basic Dashboard",
            "Sales & Purchase Tracking",
            "Limited Support",
        ],
        highlight: false,
        planId: "free",
    },
    {
        name: "Starter",
        price: "₹999",
        desc: "Perfect for small dealers getting started",
        features: [
            "Up to 50 Vehicles",
            "Basic Dashboard",
            "Sales & Purchase Tracking",
            "Expense Management",
            "Email Support",
        ],
        highlight: false,
        planId: "starter",
    },
    {
        name: "Pro",
        price: "₹2,499",
        desc: "Best for growing dealerships",
        features: [
            "Unlimited Vehicles",
            "Advanced Analytics",
            "Profit Tracking",
            "Multi Business Support",
            "Priority Support",
        ],
        highlight: true,
        planId: "pro",
    },
    {
        name: "Enterprise",
        price: "Custom",
        desc: "For large-scale operations",
        features: [
            "Everything in Pro",
            "Custom Integrations",
            "Dedicated Manager",
            "API Access",
            "White-label Solution",
        ],
        highlight: false,
        planId: "enterprise",
    },
];

export default function PricingPage() {
    const router = useRouter();

    return (
        <main className="min-h-screen bg-[#0b1b36] text-white selection:bg-orange-500/30">
            <Navbar />

            <div className="max-w-7xl mx-auto px-8 py-32">
                {/* Header */}
                <div className="text-center mb-24">
                    <h1 className="text-6xl font-bold tracking-tight mb-6">
                        Simple, Transparent Pricing
                    </h1>
                    <p className="text-zinc-400 max-w-xl mx-auto text-lg">
                        Choose the plan that fits your dealership. No hidden fees.
                    </p>
                </div>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {plans.map((plan, i) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className={`relative rounded-3xl p-8 border ${plan.highlight
                                    ? "bg-gradient-to-b from-orange-500/10 to-transparent border-orange-500/30 scale-105"
                                    : plan.planId === "free"
                                        ? "bg-blue-500/5 border-blue-500/30"
                                        : "bg-white/5 border-white/10"
                                } backdrop-blur-xl`}
                        >
                            {/* FREE BADGE */}
                            {plan.planId === "free" && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-500 text-xs px-4 py-1 rounded-full font-bold tracking-widest">
                                    FREE TRIAL
                                </div>
                            )}

                            {/* POPULAR BADGE */}
                            {plan.highlight && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-orange-500 text-xs px-4 py-1 rounded-full font-bold tracking-widest">
                                    MOST POPULAR
                                </div>
                            )}

                            {/* Plan Name */}
                            <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                            <p className="text-zinc-400 text-sm mb-6">{plan.desc}</p>

                            {/* Price */}
                            <div className="mb-8">
                                <span className="text-5xl font-bold tracking-tight">
                                    {plan.price}
                                </span>
                                {plan.price !== "Custom" && (
                                    <span className="text-zinc-400 text-sm ml-2">/month</span>
                                )}
                            </div>

                            {/* Features */}
                            <ul className="flex flex-col gap-4 mb-10">
                                {plan.features.map((feature) => (
                                    <li
                                        key={feature}
                                        className="flex items-center gap-3 text-sm"
                                    >
                                        <Check className="text-orange-500" size={18} />
                                        <span className="text-zinc-300">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* CTA */}
                            <button
                                onClick={() => {
                                    if (plan.planId === "enterprise") {
                                        router.push("/contact");
                                    } else {
                                        router.push(
                                            `/register?plan=${plan.planId}&name=${plan.name}`
                                        );
                                    }
                                }}
                                className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${plan.highlight
                                        ? "bg-orange-500 hover:bg-orange-600 text-white"
                                        : "bg-white/10 hover:bg-white/20 text-white"
                                    }`}
                            >
                                {plan.planId === "enterprise"
                                    ? "Contact Us"
                                    : plan.planId === "free"
                                        ? "Start Free Trial"
                                        : "Get Started"}
                            </button>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="mt-32 text-center">
                    <h2 className="text-3xl font-bold mb-4">
                        Not sure which plan fits you?
                    </h2>
                    <p className="text-zinc-400 mb-8">
                        Talk to our team and we’ll help you choose the best option.
                    </p>

                    <button
                        onClick={() => router.push("/contact")}
                        className="bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-full font-semibold transition-all"
                    >
                        Contact Sales →
                    </button>
                </div>
            </div>
        </main>
    );
}