import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';

export default function LandingPage({ auth }) {
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const handleLogout = (e) => {
        e.preventDefault();
        router.post(route('logout'));
    };

    return (
        <div
            className="min-h-screen font-sans bg-cover bg-center bg-no-repeat relative overflow-hidden"
            style={{ backgroundImage: "url('/images/bg.png')" }}
        >
            <Head title="GlowSkin | Home" />

            {/* Gradient overlay to ensure text pops against the background */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-0"></div>

            <div className="relative z-10 flex flex-col min-h-screen">

                {/* Navbar */}
                <nav className="flex items-center justify-between px-12 py-6 sticky top-0 bg-transparent backdrop-blur-sm z-50">
                    <Link href="/" className="text-2xl font-black italic tracking-tighter uppercase text-white">
                        GlowSkin
                    </Link>

                    <div className="hidden md:flex items-center space-x-8 text-[10px] font-black uppercase tracking-widest text-white/70">
                        <Link href="/shop" className="hover:text-white transition">Shop</Link>
                    </div>

                    <div className="flex items-center space-x-6 relative">
                        <Link href={route('cart.index')} className="relative p-2 rounded-full hover:bg-white/10 transition">
                            <i className="ri-shopping-cart-2-line text-xl text-white"></i>
                        </Link>

                        <div className="relative">
                            <button
                                onClick={() => setDropdownOpen(!dropdownOpen)}
                                className="focus:outline-none flex items-center justify-center w-10 h-10 bg-white text-slate-900 rounded-full hover:bg-gray-100 transition"
                            >
                                <i className="ri-user-3-line text-lg"></i>
                            </button>

                            {dropdownOpen && (
                                <>
                                    <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen(false)}></div>
                                    <div className="absolute right-0 mt-3 w-48 bg-white border border-gray-100 rounded-2xl shadow-xl z-20 py-2">
                                        {auth?.user ? (
                                            <>
                                                <div className="px-4 py-2 border-b border-gray-50 text-slate-900">
                                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Logged in as</p>
                                                    <p className="text-xs font-black truncate">{auth.user.name}</p>
                                                </div>
                                                <button onClick={handleLogout} className="w-full text-left px-4 py-3 text-[10px] font-black uppercase tracking-wider text-red-500 hover:bg-red-50/50 transition">
                                                    Log Out
                                                </button>
                                            </>
                                        ) : (
                                            <>
                                                <Link href={route('login')} onClick={() => setDropdownOpen(false)} className="block px-4 py-3 text-[10px] font-black uppercase tracking-wider text-slate-700 hover:bg-gray-50 transition">
                                                    Customer Login
                                                </Link>
                                                <Link href={route('register')} onClick={() => setDropdownOpen(false)} className="block px-4 py-3 text-[10px] font-black uppercase tracking-wider text-slate-700 hover:bg-gray-50 transition">
                                                    Create Account
                                                </Link>
                                            </>
                                        )}
                                        <div className="border-t border-gray-50 my-1"></div>
                                        <Link href={route('admin.login')} onClick={() => setDropdownOpen(false)} className="block px-4 py-3 text-[10px] font-black uppercase tracking-wider text-slate-500 hover:bg-gray-50 transition">
                                            Admin Portal
                                        </Link>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </nav>

                {/* Hero Content aligned to your red line */}
                <main className="flex-1 flex flex-col items-start justify-center w-full px-12 lg:px-32 xl:px-44">
                    
                    <h1 className="text-6xl md:text-8xl lg:text-[100px] font-serif text-white leading-[1.1] mb-6 max-w-4xl text-left">
                        Radiant Skin <br /> 
                        Starts Here
                    </h1>

                    <p className="text-white/90 text-lg md:text-xl font-medium max-w-xl mb-12 leading-relaxed text-left">
                        Discover the perfect skincare routine tailored to your unique skin type.
                    </p>

                    <Link 
                        href="/shop" 
                        className="bg-white text-slate-900 px-12 py-5 rounded-full text-sm font-black uppercase tracking-widest hover:scale-105 transition-transform duration-300 shadow-2xl shadow-black/40"
                    >
                        Shop now
                    </Link>
                </main>
            </div>
        </div>
    );
}