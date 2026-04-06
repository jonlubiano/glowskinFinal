import React from 'react';
import { Head, Link, router } from '@inertiajs/react';

export default function OrderSummary({ cartItems = [], summary = { subtotal: 0, shipping: 0, tax: 0, total: 0 } }) {

    const handlePlaceOrder = () => {
        const orderData = {
            customer_name: "Jon Nemesis Lubiano",
            total: summary.total,
            cart_items: cartItems.map(item => ({
                id: item.id,
                qty: item.quantity
            }))
        };

        router.post(route('checkout.process'), orderData, {
            onBefore: () => confirm('Ready to place your order?'),
            onSuccess: () => {
                window.location.href = '/order-confirmed';
            },
            onError: (errors) => {
                console.error('Order Error:', errors);
                alert('There was an issue placing your order. Please check the console.');
            }
        });
    };

    return (
        <div className="min-h-screen bg-white font-sans text-slate-900">
            <Head title="GlowSkin | Order Summary" />

            <nav className="flex items-center justify-between px-12 py-6 border-b border-gray-50">
                <Link href="/" className="text-2xl font-black italic tracking-tighter uppercase">
                    GlowSkin
                </Link>
                <Link href="/cart" className="text-[10px] font-black uppercase tracking-wider text-gray-400 hover:text-black transition">
                    Back to Cart
                </Link>
            </nav>

            <main className="max-w-7xl mx-auto px-12 py-16 grid grid-cols-1 lg:grid-cols-3 gap-16">

                <div className="lg:col-span-2">
                    <div className="flex items-center justify-between mb-8">
                        <h1 className="text-2xl font-black uppercase italic tracking-tighter">Order Summary</h1>
                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-300">
                            {cartItems.length} Item(s)
                        </span>
                    </div>

                    <div className="divide-y divide-gray-50 border-t border-b border-gray-50">
                        {cartItems.map((item) => (
                            <div key={item.id} className="flex items-center justify-between py-6">
                                <div className="flex items-center space-x-6">
                                    <div className="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center p-4">
                                        <img
                                            src={`/images/${item.image}`}
                                            alt={item.name}
                                            className="max-h-full object-contain"
                                            onError={(e) => { e.target.src = '/images/moisturizing-cream.png'; }}
                                        />
                                    </div>

                                    <div>
                                        <h3 className="font-black uppercase text-sm tracking-tight mb-1">
                                            {item.name}
                                        </h3>
                                        <p className="text-[10px] font-black uppercase tracking-wider text-gray-400">
                                            QTY: {item.quantity}
                                        </p>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <span className="font-black text-sm">
                                        ${parseFloat(item.price * item.quantity).toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <div className="bg-gray-50/50 rounded-3xl p-8 sticky top-32 border border-gray-100/50">
                        <h2 className="text-[10px] font-black uppercase tracking-widest text-slate-900 mb-6">Total Breakdown</h2>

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
                            onClick={handlePlaceOrder}
                            className="w-full bg-slate-900 text-white text-[10px] font-black uppercase tracking-wider py-4 rounded-full hover:bg-slate-800 transition shadow-xl shadow-black/5"
                        >
                            Place Order
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
}
