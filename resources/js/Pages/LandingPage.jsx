import React from 'react';
import { Head, Link } from '@inertiajs/react';

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-white font-sans antialiased">
            <Head title="GlowSkin | Radiant Skin Starts Here" />

            {/* Navigation Bar */}
            <nav className="flex items-center justify-between px-12 py-6 border-b border-gray-50">
                <div className="text-2xl font-black tracking-tighter uppercase italic">
                    GlowSkin
                </div>

                <div className="hidden md:flex items-center space-x-10">
                    <Link href="/shop" className="text-[10px] font-bold uppercase tracking-[0.2em] hover:text-sky-500 transition">Shop</Link>
                    <Link href="#" className="text-[10px] font-bold uppercase tracking-[0.2em] hover:text-sky-500 transition">Routines</Link>
                    <Link href="#" className="text-[10px] font-bold uppercase tracking-[0.2em] hover:text-sky-500 transition">Tips</Link>
                    <Link href="#" className="text-[10px] font-bold uppercase tracking-[0.2em] hover:text-sky-500 transition">Newsletter</Link>
                </div>

                <div className="flex items-center space-x-6">
                    <button className="text-xl"><i className="ri-search-line"></i></button>
                    <Link href="/cart" className="text-xl relative">
                        <i className="ri-shopping-cart-line"></i>
                    </Link>
                    <Link href="/admin/login" className="text-xl">
                        <i className="ri-user-line"></i>
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="relative w-full h-[calc(100vh-80px)] overflow-hidden flex items-center">

                {/* Background Image: Ensure bg.png is in public/images/ */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="/images/bg.png"
                        alt="GlowSkin Models"
                        className="w-full h-full object-cover"
                    />
                    {/* Soft Overlay for Text Readability */}
                    <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]"></div>
                </div>

                {/* Content Overlay */}
                <div className="relative z-10 max-w-7xl mx-auto px-12 w-full">
                    <div className="max-w-2xl space-y-8 animate-in fade-in slide-in-from-left-10 duration-1000">
                        <div className="space-y-4">
                            <h1 className="text-8xl font-black tracking-tighter leading-[0.9] text-slate-950 uppercase italic">
                                Radiant Skin <br />
                                <span className="text-transparent border-t-0 bg-clip-text bg-gradient-to-r from-slate-950 to-slate-500">
                                    Starts Here
                                </span>
                            </h1>
                            <p className="text-lg text-slate-700 font-medium max-w-md leading-relaxed">
                                Discover the perfect skincare routine tailored to your unique skin type.
                                Expert-approved formulas for a glass-skin glow.
                            </p>
                        </div>

                        <div className="flex items-center space-x-6 pt-4">
                            <Link
                                href="/shop"
                                className="bg-black text-white px-14 py-5 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-zinc-800 transition-all shadow-2xl shadow-zinc-200 active:scale-95"
                            >
                                Shop Now
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Vertical Scroll Indicator */}
                <div className="absolute bottom-10 left-12 flex items-center space-x-4 rotate-90 origin-left">
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Scroll</span>
                    <div className="w-12 h-[1px] bg-slate-200"></div>
                </div>
            </main>
        </div>
    );
}
