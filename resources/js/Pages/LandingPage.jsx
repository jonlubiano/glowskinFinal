import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';

export default function LandingPage({ auth }) {
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const handleLogout = (e) => {
        e.preventDefault();
        router.post(route('logout'));
    };

    return (
        /* The main wrapper loads your background image from the public folder */
        <div
            className="min-h-screen font-sans bg-cover bg-center bg-no-repeat relative"
            style={{ backgroundImage: "url('/images/bg.png')" }}
        >
            <Head title="GlowSkin | Home" />

            {/* A semi-transparent overlay to ensure text is perfectly readable against the background photo */}
            <div className="absolute inset-0 bg-black/35 z-0"></div>

            {/* Content wrapper lifted above the overlay */}
            <div className="relative z-10 flex flex-col min-h-screen">

                {/* Navbar (Made transparent to let the image show through) */}
                <nav className="flex items-center justify-between px-12 py-6 border-b border-white/10 sticky top-0 bg-transparent backdrop-blur-sm">
                    {/* Logo in white */}
                    <Link href="/" className="text-2xl font-black italic tracking-tighter uppercase text-white">
                        GlowSkin
                    </Link>

                    {/* Center Links in white */}
                    <div className="hidden md:flex items-center space-x-8 text-[10px] font-black uppercase tracking-widest text-white/70">
                        <Link href="/shop" className="hover:text-white transition">Shop</Link>
                        <span className="cursor-pointer hover:text-white transition">Routines</span>
                        <span className="cursor-pointer hover:text-white transition">Tips</span>
                    </div>

                    {/* Right Icons */}
                    <div className="flex items-center space-x-6 relative">
                        {/* Cart Icon in white */}
                        <Link href={route('cart.index')} className="relative p-2 rounded-full hover:bg-white/10 transition">
                            <i className="ri-shopping-cart-2-line text-xl text-white"></i>
                        </Link>

                        {/* User Icon & Dropdown Container */}
                        <div className="relative">
                            <button
                                onClick={() => setDropdownOpen(!dropdownOpen)}
                                className="focus:outline-none flex items-center justify-center w-10 h-10 bg-white text-slate-900 rounded-full hover:bg-gray-100 transition"
                            >
                                <i className="ri-user-3-line text-lg"></i>
                            </button>

                            {/* Dropdown Menu */}
                            {dropdownOpen && (
                                <>
                                    <div
                                        className="fixed inset-0 z-10"
                                        onClick={() => setDropdownOpen(false)}
                                    ></div>

                                    <div className="absolute right-0 mt-3 w-48 bg-white border border-gray-100 rounded-2xl shadow-xl shadow-black/5 z-20 py-2">

                                        {auth?.user ? (
                                            <>
                                                <div className="px-4 py-2 border-b border-gray-50 text-slate-900">
                                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Logged in as</p>
                                                    <p className="text-xs font-black truncate">{auth.user.name}</p>
                                                </div>
                                                <button
                                                    onClick={handleLogout}
                                                    className="w-full text-left px-4 py-3 text-[10px] font-black uppercase tracking-wider text-red-500 hover:bg-red-50/50 transition"
                                                >
                                                    Log Out
                                                </button>
                                            </>
                                        ) : (
                                            <>
                                                <Link
                                                    href={route('login')}
                                                    onClick={() => setDropdownOpen(false)}
                                                    className="block px-4 py-3 text-[10px] font-black uppercase tracking-wider text-slate-700 hover:bg-gray-50 transition"
                                                >
                                                    Customer Login
                                                </Link>
                                                <Link
                                                    href={route('register')}
                                                    onClick={() => setDropdownOpen(false)}
                                                    className="block px-4 py-3 text-[10px] font-black uppercase tracking-wider text-slate-700 hover:bg-gray-50 transition"
                                                >
                                                    Create Account
                                                </Link>
                                            </>
                                        )}

                                        <div className="border-t border-gray-50 my-1"></div>

                                        {/* THE FIX: Added onClick to auto-close the menu upon navigating */}
                                        <Link
                                            href={route('admin.login')}
                                            onClick={() => setDropdownOpen(false)}
                                            className="block px-4 py-3 text-[10px] font-black uppercase tracking-wider text-slate-500 hover:bg-gray-50 transition"
                                        >
                                            Admin Portal
                                        </Link>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </nav>

                {/* Hero / Page Content */}
                <main className="flex-1 flex flex-col items-center justify-center max-w-7xl mx-auto px-12 text-center">
                    <h1 className="text-8xl font-black uppercase italic tracking-tighter mb-4 text-white">
                        Radiant Skin
                    </h1>
                    <p className="text-white/90 text-sm font-medium max-w-lg">
                        Welcome to GlowSkin. Click the user icon to log in as admin or test sessions.
                    </p>
                </main>
            </div>
        </div>
    );
}
