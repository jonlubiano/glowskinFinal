import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';

export default function ProductDetail({ product, auth }) {
    // Local state to track if the product image failed to load
    const [imageError, setImageError] = useState(false);

    const handleAddToCart = () => {
        if (!auth.user) {
            router.get(route('login'));
            return;
        }

        router.post(route('cart.store'), {
            product_id: product.id,
            quantity: 1
        }, {
            onSuccess: () => {
                alert('Success! Item added to cart.');
            }
        });
    };

    // Construct image URL (assuming image strings stored in DB look like "laroche-effaclar.png")
    const imageSrc = product.image ? `/images/${product.image}` : '/images/moisturizing-cream.png';

    return (
        <div className="min-h-screen bg-white font-sans text-slate-900">
            <Head title={`GlowSkin | ${product.name || 'Product'}`} />

            {/* Navbar */}
            <nav className="flex items-center justify-between px-12 py-6 border-b border-gray-50">
                <Link href="/" className="text-2xl font-black italic tracking-tighter uppercase">
                    GlowSkin
                </Link>
                <div className="flex items-center space-x-6 relative">
                    <Link href={route('cart.index')} className="p-2 hover:bg-gray-50 rounded-full transition">
                        <i className="ri-shopping-cart-2-line text-xl text-slate-900"></i>
                    </Link>
                    <Link href={route('dashboard')} className="p-2 hover:bg-gray-50 rounded-full transition">
                        <i className="ri-user-3-line text-xl text-slate-900"></i>
                    </Link>
                </div>
            </nav>

            {/* Main Product Layout */}
            <main className="max-w-7xl mx-auto px-12 py-16 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                {/* Left Side: Product Image with Fallback */}
                <div className="bg-gray-50/50 rounded-3xl p-12 flex items-center justify-center h-[500px]">
                    {!imageError ? (
                        <img
                            src={imageSrc}
                            alt={product.name || 'Product'}
                            className="max-h-full object-contain"
                            onError={() => setImageError(true)}
                        />
                    ) : (
                        /* Graceful fallback text if the image asset goes missing */
                        <div className="text-center text-gray-400">
                            <i className="ri-image-line text-4xl mb-2 block"></i>
                            <p className="text-xs font-black uppercase tracking-widest">Image Coming Soon</p>
                        </div>
                    )}
                </div>

                {/* Right Side: Product Details */}
                <div>
                    <h1 className="text-5xl font-black uppercase italic tracking-tighter mb-4 text-slate-900">
                        {product.name || 'Product Name'}
                    </h1>

                    <span className="text-4xl font-black text-slate-900 block mb-6">
                        ${parseFloat(product.price || 0).toFixed(2)}
                    </span>

                    <p className="text-gray-500 text-sm font-medium max-w-md mb-8 leading-relaxed">
                        {product.description || 'GlowSkin high-performance formula. Perfectly balanced for all skin types.'}
                    </p>

                    <div className="flex items-center space-x-4">
                        <button
                            onClick={handleAddToCart}
                            className="flex-1 bg-slate-900 text-white text-[10px] font-black uppercase tracking-wider py-4 rounded-full hover:bg-slate-800 transition shadow-xl shadow-black/5"
                        >
                            Add To Cart
                        </button>

                        <Link
                            href={route('order.summary', { product: product.id })}
                            className="flex-1 border-2 border-slate-900 text-slate-900 text-[10px] font-black uppercase tracking-wider py-4 rounded-full hover:bg-slate-900 hover:text-white transition text-center"
                        >
                            Buy Now
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}
