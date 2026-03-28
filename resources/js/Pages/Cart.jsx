import React from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Head, Link } from '@inertiajs/react';

export default function Cart({ cartItems = {}, subtotal = 0 }) {
    const items = Object.values(cartItems);

    return (
        <AppLayout>
            <Head title="Shopping Cart" />
            <div className="max-w-7xl mx-auto px-10 py-16">
                <div className="flex items-center space-x-4 mb-12">
                    <Link href="/shop" className="text-2xl"><i className="ri-arrow-left-line"></i></Link>
                    <h1 className="text-4xl font-bold tracking-tight">Cart</h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                    {/* Left: Cart Items */}
                    <div className="lg:col-span-2">
                        <p className="text-xs uppercase tracking-widest font-bold mb-8">{items.length} Item(s)</p>

                        {items.length > 0 ? (
                            <div className="border-t border-gray-100">
                                {items.map((item, index) => (
                                    <div key={index} className="flex items-center py-10 border-b border-gray-100">
                                        <div className="w-40 h-40 bg-white border border-gray-100 p-6 flex items-center justify-center">
                                            <img src={item.image} alt={item.name} className="max-h-full object-contain" />
                                        </div>
                                        <div className="ml-10 flex-1">
                                            <h3 className="text-sm font-black uppercase tracking-tight">{item.brand}</h3>
                                            <p className="text-gray-400 text-sm mt-1">{item.name}</p>
                                            <div className="mt-6 flex items-center border border-gray-200 w-fit">
                                                <button className="px-4 py-1 hover:bg-gray-50">-</button>
                                                <span className="px-6 py-1 border-x border-gray-200 text-sm font-bold">{item.quantity}</span>
                                                <button className="px-4 py-1 hover:bg-gray-50">+</button>
                                            </div>
                                        </div>
                                        <div className="text-2xl font-bold tracking-tighter">${item.price.toFixed(2)}</div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="py-20 text-center border-t border-gray-100">
                                <p className="text-gray-400">Your cart is empty.</p>
                                <Link href="/shop" className="text-black font-bold underline mt-4 inline-block">Start Shopping</Link>
                            </div>
                        )}
                    </div>

                    {/* Right: Order Summary */}
                    <div className="h-fit sticky top-32">
                        <div className="border border-gray-200 p-10">
                            <div className="flex justify-between items-center mb-10">
                                <h2 className="text-xl font-bold tracking-tight">Order Summary</h2>
                                <span className="text-xs text-gray-400">{items.length} Item</span>
                            </div>

                            <div className="space-y-6 text-sm mb-10 border-b border-gray-100 pb-10">
                                <div className="flex justify-between text-gray-500"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                                <div className="flex justify-between text-gray-500"><span>Estimated Shipping</span><span>$0.00</span></div>
                                <div className="flex justify-between text-gray-500"><span>Estimated Sales Tax</span><span>$0.00</span></div>
                            </div>

                            <div className="flex justify-between text-xl font-bold mb-10">
                                <span>Total</span><span>${subtotal.toFixed(2)}</span>
                            </div>

                            <Link
                                href={route('success')}
                                className="block w-full bg-black text-white py-5 text-center uppercase text-[11px] tracking-[0.3em] font-bold hover:bg-gray-800 transition shadow-lg"
                            >
                                Check Out
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
