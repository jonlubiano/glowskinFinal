import React from 'react';
import { Link } from '@inertiajs/react';
import 'remixicon/fonts/remixicon.css'; // This imports the icons

export default function AppLayout({ children }) {
    return (
        <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white">
            <nav className="flex justify-between items-center px-10 py-6 border-b border-gray-50 sticky top-0 bg-white z-50">
                <Link href="/" className="text-2xl font-bold tracking-tighter">GlowSkin</Link>
                <div className="hidden md:flex space-x-12 text-[10px] uppercase tracking-[0.3em] font-semibold text-gray-400">
                    <Link href="/shop" className="hover:text-black transition">Shop</Link>
                    <Link href="#" className="hover:text-black transition">Routines</Link>
                    <Link href="#" className="hover:text-black transition">Tips</Link>
                    <Link href="#" className="hover:text-black transition">Newsletter</Link>
                </div>
                <div className="flex items-center space-x-6 text-xl">
                    <button className="hover:opacity-50"><i className="ri-search-line"></i></button>
                    <Link href="/cart" className="hover:opacity-50 relative">
                        <i className="ri-shopping-cart-line"></i>
                    </Link>
                    <Link href="/login" className="hover:opacity-50"><i className="ri-user-line"></i></Link>
                </div>
            </nav>
            <main className="animate-in fade-in duration-700">{children}</main>
        </div>
    );
}
