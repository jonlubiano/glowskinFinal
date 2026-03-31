import React from 'react';
import { Head, Link, router } from '@inertiajs/react';

export default function Cart({ cartItems = [], summary = { subtotal: 0, shipping: 0, tax: 0, total: 0 } }) {

    const handleRemove = (id) => {
        router.delete(route('cart.destroy', id), {
            onBefore: () => confirm('Are you sure you want to remove this item?')
        });
    };

    const handleCheckout = () => {
        router.post(route('checkout.process'));
    };

    return (
        <div className="min-h-screen bg-white font-sans text-slate-900">
            <Head title="GlowSkin | Shopping Cart" />

            {/* Navbar */}
            <nav className="flex items-center justify-between px-12 py-6 border-b border-gray-50">
                <Link href="/" className="text-2xl font-black italic tracking-tighter uppercase">
                    GlowSkin
                </Link>
                <Link href="/shop" className="text-[10px] font-black uppercase tracking-wider text-gray-400 hover:text-black transition">
                    Shop
                </Link>
            </nav>

            <main className="max-w-7xl mx-auto px-12 py-16 grid grid-cols-1 lg:grid-cols-3 gap-16">

                {/* Left Side: Items List */}
                <div className="lg:col-span-2">
                    <div className="flex items-center justify-between mb-8">
                        <h1 className="text-4xl font-black uppercase italic tracking-tighter">Cart</h1>
                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-300">
                            {cartItems.length} Item(s)
                        </span>
                    </div>

                    {cartItems.length === 0 ? (
                        <div className="text-center py-20 border-t border-gray-50">
                            <p className="text-gray-400 text-sm font-medium mb-4">Your cart is empty.</p>
                            <Link href="/shop" className="text-[10px] font-black uppercase tracking-wider underline">
                                Start Shopping
                            </Link>
                        </div>
                    ) : (
                        <div className="divide-y divide-gray-50 border-t border-b border-gray-50">
                            {cartItems.map((item) => (
                                <div key={item.id} className="flex items-center justify-between py-6">
                                    <div className="flex items-center space-x-6">
                                        <div className="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center p-4">
                                            <img
                                                src={`/images/${item.image}`}
                                                alt={item.name}
                                                className="max-h-full object-contain"
                                                onError={(e) => { e.target.src = '/images/moisturizing-cream.png' }}
                                            />
                                        </div>
                                        <div>
                                            <h3 className="font-black uppercase text-sm tracking-tight mb-1">{item.name}</h3>
                                            <p className="text-[10px] font-black uppercase tracking-wider text-gray-400">QTY: {item.quantity}</p>
                                            <button
                                                onClick={() => handleRemove(item.id)}
                                                className="text-[10px] font-black uppercase tracking-wider text-red-400 hover:text-red-500 mt-2 block"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="font-black text-sm">${parseFloat(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Right Side: Order Summary */}
                <div>
                    <div className="bg-gray-50/50 rounded-3xl p-8 sticky top-32 border border-gray-100/50">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-[10px] font-black uppercase tracking-widest text-slate-900">Order Summary</h2>
                            <span className="text-[10px] font-bold text-gray-400">{cartItems.length} Item</span>
                        </div>

                        <div className="space-y-4 border-b border-gray-100 pb-6 text-xs">
                            <div className="flex justify-between items-center">
                                <span className="font-bold text-gray-400">Subtotal</span>
                                <span className="font-black text-slate-900">${parseFloat(summary.subtotal).toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-bold text-gray-400">Estimated Shipping</span>
                                <span className="font-black text-slate-900">${parseFloat(summary.shipping).toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-bold text-gray-400">Estimated Sales Tax</span>
                                <span className="font-black text-slate-900">${parseFloat(summary.tax).toFixed(2)}</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-center py-6">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">Total</span>
                            <span className="text-2xl font-black text-slate-900">${parseFloat(summary.total).toFixed(2)}</span>
                        </div>

                        <button
                            onClick={handleCheckout}
                            disabled={cartItems.length === 0}
                            className={`w-full text-[10px] font-black uppercase tracking-wider py-4 rounded-full transition shadow-xl shadow-black/5 ${
                                cartItems.length === 0
                                ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                                : 'bg-slate-900 text-white hover:bg-slate-800'
                            }`}
                        >
                            Check Out
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
}
