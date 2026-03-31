import React from 'react';
import { Head, Link, router } from '@inertiajs/react';

export default function OrderSummary({ product, summary }) {

    const handlePlaceOrder = () => {
        // We now pass the real data object to the backend instead of an empty one!
        const orderData = {
            customer_name: "Jon Nemesis Lubiano", // You can replace this later with auth.user.name if you have login setup
            total: summary.total,
            cart_items: [
                {
                    id: product.id,
                    qty: 1
                }
            ]
        };

        router.post(route('checkout.process'), orderData, {
            onBefore: () => confirm('Are you sure you want to place this order?'),
            onSuccess: () => {
                console.log('Order successfully placed!');
                // Redirect to the success page on completion!
                window.location.href = '/order-confirmed';
            },
            onError: (errors) => {
                console.error('Order failed:', errors);
                alert('Failed to place order. Please make sure you are logged in or check the console for errors.');
            }
        });
    };

    // Construct the absolute path to your public/images folder
    const getImagePath = (imageName) => {
        if (!imageName) return '/images/moisturizing-cream.png';
        return imageName.startsWith('/') ? imageName : `/images/${imageName}`;
    };

    return (
        <div className="min-h-screen bg-white font-sans text-slate-900">
            <Head title={`GlowSkin | Checkout ${product.name}`} />

            {/* Navbar */}
            <nav className="flex items-center justify-between px-12 py-6 border-b border-gray-50">
                <Link href="/" className="text-2xl font-black italic tracking-tighter uppercase">
                    GlowSkin
                </Link>
                <Link href="/shop" className="text-[10px] font-black uppercase tracking-wider text-gray-400 hover:text-black transition">
                    Continue Shopping
                </Link>
            </nav>

            {/* Main Content Grid */}
            <main className="max-w-7xl mx-auto px-12 py-16 grid grid-cols-1 lg:grid-cols-3 gap-16">

                {/* Left Side: Product Details */}
                <div className="lg:col-span-2">
                    <div className="flex items-center justify-between mb-8">
                        <h1 className="text-2xl font-black uppercase italic tracking-tighter">Order Summary</h1>
                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-300">Direct Checkout</span>
                    </div>

                    <div className="flex items-center justify-between py-6 border-t border-b border-gray-50">
                        <div className="flex items-center space-x-6">

                            {/* Product Image */}
                            <div className="w-24 h-24 bg-gray-50 rounded-2xl flex items-center justify-center p-4">
                                <img
                                    src={getImagePath(product.image)}
                                    alt={product.name}
                                    className="max-h-full object-contain"
                                    onError={(e) => { e.target.src = '/images/moisturizing-cream.png'; }}
                                />
                            </div>

                            {/* Product Info */}
                            <div>
                                <h3 className="font-black uppercase text-sm tracking-tight mb-1">
                                    {product.name}
                                </h3>
                                <p className="text-[10px] font-black uppercase tracking-wider text-gray-400">QTY: 1</p>
                            </div>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                            <span className="font-black text-sm">${parseFloat(summary.subtotal).toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                {/* Right Side: Total Breakdown Card */}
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

                        {/* Place Order Button */}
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
