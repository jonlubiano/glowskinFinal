import React from 'react';
import { Head, Link } from '@inertiajs/react';

export default function Shop({ products }) {
    return (
        <div className="min-h-screen bg-white font-sans antialiased">
            <Head title="Shop All | GlowSkin" />

            {/* Navigation Bar */}
            <nav className="flex items-center justify-between px-12 py-6 border-b border-gray-50 sticky top-0 bg-white/80 backdrop-blur-md z-50">
                <Link href="/" className="text-2xl font-black tracking-tighter uppercase italic">
                    GlowSkin
                </Link>

                <div className="hidden md:flex items-center space-x-10">
                    <Link href="/" className="text-[10px] font-bold uppercase tracking-[0.2em] hover:text-sky-500 transition">Home</Link>
                    <Link href="/shop" className="text-[10px] font-bold uppercase tracking-[0.2em] text-sky-500 transition underline underline-offset-8">Shop</Link>
                    <Link href="#" className="text-[10px] font-bold uppercase tracking-[0.2em] hover:text-sky-500 transition">Routines</Link>
                </div>

                <div className="flex items-center space-x-6">
                    <button className="text-xl"><i className="ri-search-line"></i></button>
                    <Link href="/cart" className="text-xl relative">
                        <i className="ri-shopping-cart-line"></i>
                        <span className="absolute -top-1 -right-1 bg-sky-500 text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-bold">0</span>
                    </Link>
                </div>
            </nav>

            {/* Page Header */}
            <header className="px-12 py-16 text-center bg-slate-50">
                <h1 className="text-5xl font-black uppercase tracking-tighter italic mb-4">The Collection</h1>
                <p className="text-gray-500 font-medium max-w-lg mx-auto">
                    Clean formulas, visible results. Explore our curated selection of high-performance skincare.
                </p>
            </header>

            {/* Product Grid */}
            <main className="max-w-7xl mx-auto px-12 py-20">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
                    {products && products.length > 0 ? (
                        products.map((product) => (
                            <div key={product.id} className="group flex flex-col space-y-4">

                                {/* 1. CLICKABLE IMAGE CONTAINER */}
                                <Link href={route('product.show', product.id)} className="block">
                                    <div className="aspect-[4/5] bg-gray-50 overflow-hidden rounded-3xl relative flex items-center justify-center p-8 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-sky-100 group-hover:-translate-y-2">
                                        <img
                                            src={product.image.startsWith('http') ? product.image : `/images/${product.image}`}
                                            alt={product.name}
                                            className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition duration-700"
                                            onError={(e) => { e.target.src = 'https://via.placeholder.com/400x500?text=No+Image'; }}
                                        />

                                        {/* Quick Add Button */}
                                        <button className="absolute bottom-6 right-6 bg-black text-white w-12 h-12 rounded-full flex items-center justify-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-xl hover:bg-sky-500">
                                            <i className="ri-add-line text-xl"></i>
                                        </button>
                                    </div>
                                </Link>

                                {/* Product Info */}
                                <div className="space-y-1 px-2">
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-500/80">
                                        {product.brand || 'GlowSkin Exclusive'}
                                    </span>

                                    {/* 2. CLICKABLE PRODUCT NAME */}
                                    <Link href={route('product.show', product.id)}>
                                        <h2 className="text-sm font-bold text-slate-900 leading-tight h-10 overflow-hidden hover:text-sky-500 transition">
                                            {product.name}
                                        </h2>
                                    </Link>

                                    <div className="flex items-center justify-between pt-2">
                                        <p className="text-lg font-black italic tracking-tighter text-slate-950">
                                            ${parseFloat(product.price).toFixed(2)}
                                        </p>

                                        {/* 3. CLICKABLE "VIEW DETAILS" TEXT */}
                                        <Link
                                            href={route('product.show', product.id)}
                                            className="text-[9px] font-bold uppercase text-gray-400 hover:text-sky-500 transition"
                                        >
                                            View Details
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full py-32 flex flex-col items-center justify-center space-y-4">
                            <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">No products found</p>
                        </div>
                    )}
                </div>
            </main>

            <footer className="border-t border-gray-100 py-12 text-center">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400">
                    &copy; 2026 GlowSkin Skincare Lab. All Rights Reserved.
                </p>
            </footer>
        </div>
    );
}
