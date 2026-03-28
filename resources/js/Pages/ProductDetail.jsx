import React from 'react';
import { Head, Link, router } from '@inertiajs/react';

export default function ProductDetail({ product }) {

    // This function handles the logic for both buttons
    const handleAction = (e) => {
        e.preventDefault();

        // This POST request triggers the 'auth' middleware in web.php
        // If the user is NOT logged in, they are redirected to /login
        router.post(route('cart.store'), {
            product_id: product.id,
            quantity: 1,
        }, {
            // Optional: You can add logic here for when the request finishes
            onSuccess: () => console.log("Success!"),
        });
    };

    return (
        <div className="min-h-screen bg-white font-sans text-slate-900">
            <Head title={`${product.name} | GlowSkin`} />

            {/* Navigation Bar */}
            <nav className="flex items-center justify-between px-12 py-6 border-b border-gray-50 sticky top-0 bg-white/90 backdrop-blur-md z-50">
                <div className="flex items-center space-x-4">
                    <i className="ri-search-line text-lg text-gray-400"></i>
                    <input
                        type="text"
                        placeholder="Search product"
                        className="text-[10px] border-none focus:ring-0 w-32 placeholder:text-gray-300 font-bold uppercase tracking-widest bg-transparent"
                    />
                </div>

                <Link href="/" className="text-2xl font-black italic tracking-tighter uppercase">
                    GlowSkin
                </Link>

                <div className="flex items-center space-x-6">
                    <Link href={route('cart.index')} className="relative">
                        <i className="ri-shopping-cart-2-line text-xl"></i>
                    </Link>
                    <Link href={route('login')}>
                        <i className="ri-user-3-line text-xl"></i>
                    </Link>
                </div>
            </nav>

            {/* Category Filter Bar */}
            <div className="flex justify-center space-x-8 py-4 text-[9px] font-black uppercase tracking-[0.2em] text-gray-400 border-b border-gray-50 overflow-x-auto whitespace-nowrap px-6">
                <span className="text-black border-b border-black pb-1 cursor-pointer">Moisturizing care</span>
                <span className="hover:text-black cursor-pointer transition">Brightening care</span>
                <span className="hover:text-black cursor-pointer transition">Firming care</span>
                <span className="hover:text-black cursor-pointer transition">Anti-aging care</span>
                <span className="hover:text-black cursor-pointer transition">Soothing care</span>
                <span className="hover:text-black cursor-pointer transition">UV protection care</span>
            </div>

            {/* Product Section */}
            <main className="max-w-7xl mx-auto px-12 py-12 lg:py-20">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">

                    {/* Product Image Container */}
                    <div className="w-full lg:w-1/2 flex justify-center">
                        <div className="w-full max-w-md aspect-[4/5] bg-gray-50 rounded-[40px] flex items-center justify-center p-12 transition-all hover:scale-[1.02] duration-500">
                            <img
                                src={product.image.startsWith('http') ? product.image : `/images/${product.image}`}
                                alt={product.name}
                                className="w-full h-full object-contain mix-blend-multiply drop-shadow-2xl"
                                onError={(e) => { e.target.src = 'https://via.placeholder.com/400x500?text=GlowSkin'; }}
                            />
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="w-full lg:w-1/2 space-y-8">
                        <div className="space-y-4">
                            <h1 className="text-5xl lg:text-7xl font-black tracking-tighter text-slate-900 leading-[0.9] uppercase italic">
                                {product.name}
                            </h1>

                            <div className="flex items-center space-x-1">
                                {[...Array(5)].map((_, i) => (
                                    <i key={i} className="ri-star-fill text-[10px] text-black"></i>
                                ))}
                                <span className="text-[10px] font-bold text-gray-300 ml-3 uppercase tracking-widest">6070 Ratings</span>
                            </div>
                        </div>

                        <div className="text-5xl font-black tracking-tighter">
                            ${parseFloat(product.price).toFixed(2)}
                        </div>

                        <p className="text-gray-500 text-sm leading-relaxed max-w-sm font-medium">
                            Our signature formula designed for deep hydration and a natural glow. Perfectly balanced for all skin types.
                        </p>

                        {/* Redirection Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <button
                                onClick={handleAction}
                                className="flex-1 bg-black text-white py-5 rounded-full font-black text-[10px] uppercase tracking-[0.3em] hover:bg-zinc-800 transition-all active:scale-95 shadow-lg shadow-black/10"
                            >
                                Add to cart
                            </button>

                            <button
                                onClick={handleAction}
                                className="flex-1 border-2 border-black text-black py-5 rounded-full font-black text-[10px] uppercase tracking-[0.3em] hover:bg-gray-50 transition-all active:scale-95"
                            >
                                Buy Now
                            </button>
                        </div>

                        {/* Footer Info */}
                        <div className="pt-10 flex items-center space-x-4 text-[9px] font-bold uppercase tracking-widest text-gray-300">
                            <Link href="/shop" className="hover:text-black transition">The Collection</Link>
                            <span>/</span>
                            <span className="text-gray-400">{product.brand || 'GlowSkin'}</span>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
