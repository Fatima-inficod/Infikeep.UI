"use client";

import { useState } from "react";
import { X } from "lucide-react";

export default function InquireModal({ open, setOpen }: any) {
    const [form, setForm] = useState({
        name: "",
        phone: "",
        altPhone: "",
        email: "",
    });

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">

            {/* MODAL */}
            <div className="w-full max-w-md bg-[#111827] rounded-2xl p-6 relative">

                {/* CLOSE */}
                <button
                    onClick={() => setOpen(false)}
                    className="absolute top-4 right-4 text-zinc-400 hover:text-white"
                >
                    <X size={20} />
                </button>

                <h2 className="text-xl font-semibold mb-6">
                    Inquire About This Car
                </h2>

                {/* FORM */}
                <div className="space-y-4">

                    <input
                        type="text"
                        placeholder="Full Name"
                        value={form.name}
                        onChange={(e) =>
                            setForm({ ...form, name: e.target.value })
                        }
                        className="input"
                    />

                    <input
                        type="tel"
                        placeholder="Mobile Number"
                        value={form.phone}
                        onChange={(e) =>
                            setForm({ ...form, phone: e.target.value })
                        }
                        className="input"
                    />

                    <input
                        type="tel"
                        placeholder="Alternate Mobile Number"
                        value={form.altPhone}
                        onChange={(e) =>
                            setForm({ ...form, altPhone: e.target.value })
                        }
                        className="input"
                    />

                    <input
                        type="email"
                        placeholder="Email Address"
                        value={form.email}
                        onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                        }
                        className="input"
                    />

                    {/* SUBMIT */}
                    <button
                        onClick={() => {
                            console.log("Form Data:", form);
                            setOpen(false);
                        }}
                        className="w-full bg-orange-500 hover:bg-orange-600 py-3 rounded-xl font-semibold"
                    >
                        Submit Inquiry
                    </button>
                </div>
            </div>
        </div>
    );
}