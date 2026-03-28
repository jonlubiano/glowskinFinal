import React from 'react';
import { Head, Link } from '@inertiajs/react';

export default function Welcome() {
    return (
        <div className="min-h-screen bg-white">
            <Head title="GlowSkin | Radiant Skin Starts Here" />

            {/* 1. YOUR NAV BAR WOULD GO HERE */}
            <nav className="flex items-center justify-between px-12 py-6">
                <div className="text-2xl font-black italic uppercase">GlowSkin</div>
                <div className="space-x-8 text-[10px] font-bold uppercase tracking-widest">
                    <Link href="/">Home</Link>
                    <Link href="/shop">Shop</Link>
                </div>
            </nav>

            {/* 2. PLACE THE HERO SECTION CODE HERE */}
            <section className="relative w-full h-[600px] flex items-center px-12 overflow-hidden">
                {/* Background Image - ensure bg.png is in public/images/ */}
                <img
                    src="/images/bg.png"
                    alt="GlowSkin Models"
                    className="absolute inset-0 w-full h-full object-cover -z-10"
                />

                <div className="max-w-2xl space-y-6">
                    <h1 className="text-7xl font-black uppercase tracking-tighter italic leading-none">
                        Radiant Skin <br /> Starts Here
                    </h1>
                    <p className="text-gray-600 font-medium text-lg">
                        Discover the perfect skincare routine tailored to your unique skin type.
                    </p>
                    <Link href="/shop" className="inline-block bg-black text-white px-10 py-4 font-bold uppercase tracking-widest hover:bg-gray-800 transition">
                        Shop Now
                    </Link>
                </div>
            </section>

            {/* 3. OTHER SECTIONS (Featured Products, etc.) GO BELOW */}
        </div>
    );
}
