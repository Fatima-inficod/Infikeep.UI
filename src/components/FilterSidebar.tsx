"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FilterSidebar({ filters, setFilters }: any) {
    const [open, setOpen] = useState<any>({
        brand: true,
        year: false,
        km: false,
        fuel: false,
        body: false,
        transmission: false,
        color: true,
    });

    const [brandSearch, setBrandSearch] = useState("");

    const toggleSection = (key: string) => {
        setOpen((prev: any) => ({ ...prev, [key]: !prev[key] }));
    };

    const handleMulti = (key: string, value: string) => {
        setFilters((prev: any) => {
            const arr = prev[key] || [];
            return {
                ...prev,
                [key]: arr.includes(value)
                    ? arr.filter((v: string) => v !== value)
                    : [...arr, value],
            };
        });
    };

    return (
        <div className="w-72 hidden lg:block border-r border-white/10">
            <div className="sticky top-20 h-[calc(100vh-80px)] overflow-y-auto px-4 py-6 space-y-6 custom-scrollbar">
                {/* PRICE RANGE */}

                <div>
                    <h3 className="section-title">Price Range</h3>

                    <div className="flex justify-between text-xs text-zinc-400 mb-2">
                        <span>₹50,000</span>
                        <span>₹90,00,000</span>
                    </div>

                    <input
                        type="range"
                        min="50000"
                        max="9000000"
                        value={filters.price || 9000000}
                        onChange={(e) =>
                            setFilters((p: any) => ({
                                ...p,
                                price: Number(e.target.value),
                            }))
                        }
                        className="w-full"
                    />

                    {/* 👇 CURRENT VALUE */}
                    <p className="text-xs text-zinc-400 mt-2">
                        Up to ₹{(filters.price || 9000000).toLocaleString()}
                    </p>
                </div>

                {/* BRAND */}
                <div
                    className="section-header flex justify-between items-center"
                    onClick={() => toggleSection("brand")}
                >
                    <span>Brand & Model</span>
                    <ChevronDown
                        size={16}
                        className={`transition-transform ${open.brand ? "rotate-180" : ""
                            }`}
                    />
                </div>

                {open.brand && (
                    <div className="mt-3 space-y-3">

                        {/* 🔍 SEARCH INPUT */}
                        <input
                            type="text"
                            placeholder="Search brand"
                            value={brandSearch}
                            onChange={(e) => setBrandSearch(e.target.value)}
                            className="w-full px-3 py-2 text-sm rounded-md bg-white/5 border border-white/10 outline-none focus:border-blue-500"
                        />

                        {/* FILTERED LIST */}
                        <div className="space-y-2 max-h-40 overflow-y-auto custom-scrollbar pr-1">
                            {["Maruti Suzuki", "Tesla", "BMW", "Audi", "Mercedes"]
                                .filter((b) =>
                                    b.toLowerCase().includes(brandSearch.toLowerCase())
                                )
                                .map((b) => (
                                    <label key={b} className="checkbox">
                                        <input
                                            type="checkbox"
                                            checked={filters.brand?.includes(b)}
                                            onChange={() => handleMulti("brand", b)}
                                        />
                                        {b}
                                    </label>
                                ))}
                        </div>
                    </div>
                )}

                {/* YEAR */}
                <div>
                    <div
                        className="section-header flex justify-between items-center"
                        onClick={() => toggleSection("year")}
                    >
                        <span>Year</span>
                        <ChevronDown
                            size={16}
                            className={`transition-transform ${open.year ? "rotate-180" : ""
                                }`}
                        />
                    </div>
                    {open.year && (
                        <div className="space-y-2 mt-3">
                            {[
                                "2022 & above",
                                "2021 & above",
                                "2019 & above",
                                "2017 & above",
                            ].map((y) => (
                                <label key={y} className="radio">
                                    <input
                                        type="radio"
                                        name="year"
                                        onChange={() => setFilters((p: any) => ({ ...p, year: y }))}
                                    />
                                    {y}
                                </label>
                            ))}
                        </div>
                    )}
                </div>

                {/* KM DRIVEN */}
                <div>
                    <div
                        className="section-header flex justify-between items-center"
                        onClick={() => toggleSection("km")}
                    >
                        <span>Km Driven</span>
                        <ChevronDown
                            size={16}
                            className={`transition-transform ${open.km ? "rotate-180" : ""
                                }`}
                        />
                    </div>

                    {open.km && (
                        <div className="space-y-2 mt-3">
                            {[
                                "0-10,000",
                                "10,000-30,000",
                                "30,000-50,000",
                                "50,000+",
                            ].map((k) => (
                                <label key={k} className="radio">
                                    <input
                                        type="radio"
                                        name="km"
                                        onChange={() => setFilters((p: any) => ({ ...p, km: k }))}
                                    />
                                    {k} km
                                </label>
                            ))}
                        </div>
                    )}
                </div>

                {/* FUEL */}
                <div>
                    <div
                        className="section-header flex justify-between items-center"
                        onClick={() => toggleSection("fuel")}
                    >
                        <span>Fuel Type</span>
                        <ChevronDown
                            size={16}
                            className={`transition-transform ${open.fuel ? "rotate-180" : ""
                                }`}
                        />
                    </div>

                    {open.fuel && (
                        <div className="space-y-2 mt-3">
                            {["Petrol", "Diesel", "CNG", "Electric"].map((f) => (
                                <label key={f} className="checkbox">
                                    <input
                                        type="checkbox"
                                        onChange={() => handleMulti("fuel", f)}
                                    />
                                    {f}
                                </label>
                            ))}
                        </div>
                    )}
                </div>

                {/* COLOR */}
                <div>
                    <div
                        className="section-header flex justify-between items-center"
                        onClick={() => toggleSection("color")}
                    >
                        <span>Color</span>
                        <ChevronDown
                            size={16}
                            className={`transition-transform ${open.color ? "rotate-180" : ""
                                }`}
                        />
                    </div>

                    {open.color && (
                        <div className="flex flex-wrap gap-2 mt-3">
                            {[
                                { name: "Red", color: "#ef4444" },
                                { name: "Yellow", color: "#facc15" },
                                { name: "Black", color: "#000" },
                                { name: "White", color: "#fff" },
                                { name: "Blue", color: "#3b82f6" },
                                { name: "Green", color: "#22c55e" },
                            ].map((c) => (
                                <div
                                    key={c.name}
                                    onClick={() => handleMulti("color", c.name)}
                                    className={`w-6 h-6 rounded cursor-pointer border ${filters.color?.includes(c.name)
                                        ? "border-orange-500"
                                        : "border-white/20"
                                        }`}
                                    style={{ background: c.color }}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* TRANSMISSION */}
                <div>
                    <div
                        className="section-header flex justify-between items-center"
                        onClick={() => toggleSection("transmission")}
                    >
                        <span>Transmission</span>
                        <ChevronDown
                            size={16}
                            className={`transition-transform ${open.transmission ? "rotate-180" : ""
                                }`}
                        />
                    </div>

                    {open.transmission && (
                        <div className="space-y-2 mt-3">
                            {["Manual", "Automatic"].map((t) => (
                                <label key={t} className="checkbox">
                                    <input
                                        type="checkbox"
                                        onChange={() => handleMulti("transmission", t)}
                                    />
                                    {t}
                                </label>
                            ))}
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}