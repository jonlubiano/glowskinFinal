import React from 'react';
import { Link, Head } from '@inertiajs/react';

export default function Success() {
    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 font-sans">
            <Head title="Order Confirmed | GlowSkin" />

            <div className="text-center space-y-8 animate-in fade-in zoom-in duration-1000">
                {/* Success Icon with a glow effect to match your brand */}
                <div className="flex justify-center">
                    <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center shadow-inner shadow-emerald-100">
                        {/* Ensure Remix Icon CSS is linked in your app.blade.php */}
                        <i className="ri-checkbox-circle-fill text-6xl text-emerald-500"></i>
                    </div>
                </div>

                <div className="space-y-3">
                    <h1 className="text-5xl font-black uppercase tracking-tighter italic text-slate-950">
                        Order Confirmed!
                    </h1>
                    <p className="text-slate-500 font-medium max-w-xs mx-auto leading-relaxed">
                        Thank you for choosing <span className="text-sky-500 font-bold">GlowSkin</span>. <br />
                        Your radiant journey starts now.
                    </p>
                </div>

                {/* Decorative Order Number (Static for now) */}
                <div className="py-4 border-y border-gray-50 max-w-[200px] mx-auto">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-300">
                        Order #GS-{Math.floor(Math.random() * 9000) + 1000}
                    </span>
                </div>

                <div className="pt-4 flex flex-col space-y-4 items-center">
                    <Link
                        href="/shop"
                        className="bg-black text-white px-12 py-5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] hover:bg-zinc-800 transition-all shadow-2xl shadow-zinc-100 active:scale-95"
                    >
                        Continue Shopping
                    </Link>

                    <Link
                        href="/"
                        className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-black transition"
                    >
                        Return Home
                    </Link>
                </div>
            </div>
        </div>
    );
}
