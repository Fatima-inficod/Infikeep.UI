"use client";

import { useState } from "react";
import InquireModal from "./InquireModal";

export default function CarDetailClient({ car }: any) {
    const [open, setOpen] = useState(false);

    return (
        <div className="max-w-7xl mx-auto px-6 py-36">

            {/* TOP SECTION */}
            <div className="grid md:grid-cols-2 gap-10">

                {/* LEFT */}
                <div className="space-y-4">
                    <div className="rounded-2xl overflow-hidden">
                        <img src={car.images[0]} className="w-full h-[400px] object-cover" />
                    </div>

                    <div className="flex gap-3">
                        {car.images.map((img: string, i: number) => (
                            <img
                                key={i}
                                src={img}
                                className="w-20 h-20 object-cover rounded-lg"
                            />
                        ))}
                    </div>
                </div>

                {/* RIGHT */}
                <div>
                    <h1 className="text-3xl font-bold mb-2">{car.name}</h1>

                    <div className="text-2xl font-bold text-orange-400 mb-4">
                        ₹{car.price.toLocaleString()}
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm text-zinc-300 mb-6">
                        <div>📅 {car.year}</div>
                        <div>🚗 {car.mileage.toLocaleString()} km</div>
                        <div>⛽ {car.fuel}</div>
                        <div>⚙️ {car.transmission}</div>
                        <div>👤 {car.owner}</div>
                        <div>🎨 {car.color}</div>
                    </div>

                    {/* ✅ SINGLE CTA */}
                    <button
                        onClick={() => setOpen(true)}
                        className="w-full bg-orange-500 hover:bg-orange-600 py-3 rounded-xl font-semibold"
                    >
                        Inquire Now
                    </button>

                    <div className="mt-6 text-xs text-zinc-400 space-y-1">
                        <p>✔ 200 Point Inspection</p>
                        <p>✔ 5 Day Money Back Guarantee</p>
                        <p>✔ 1 Year Warranty</p>
                    </div>
                </div>
            </div>

            {/* MODAL */}
            <InquireModal open={open} setOpen={setOpen} />
        </div>
    );
}