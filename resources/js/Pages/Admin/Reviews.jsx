import React from 'react';
import { Head, Link } from '@inertiajs/react';

export default function Reviews({ reviews }) {
    return (
        <div className="min-h-screen bg-white font-sans text-slate-900 flex">
            <Head title="GlowSkin | Reviews" />

            {/* Sidebar Navigation */}
            <aside className="w-64 border-r border-gray-100 flex flex-col p-6 fixed h-full bg-white">
                <Link href="/" className="text-2xl font-black italic tracking-tighter uppercase mb-10">
                    GlowSkin
                </Link>

                <nav className="space-y-2 flex-1">
                    <Link href={route('admin.dashboard')} className="flex items-center space-x-3 text-xs font-black uppercase tracking-wider text-gray-400 hover:text-black p-3 rounded-xl transition">
                        <span>Dashboard</span>
                    </Link>
                    <Link href={route('admin.products')} className="flex items-center space-x-3 text-xs font-black uppercase tracking-wider text-gray-400 hover:text-black p-3 rounded-xl transition">
                        <span>Products</span>
                    </Link>
                    <Link href={route('admin.orders')} className="flex items-center space-x-3 text-xs font-black uppercase tracking-wider text-gray-400 hover:text-black p-3 rounded-xl transition">
                        <span>Orders</span>
                    </Link>
                    <Link href={route('admin.reviews')} className="flex items-center space-x-3 text-xs font-black uppercase tracking-wider bg-slate-900 text-white p-3 rounded-xl transition shadow-lg shadow-black/5">
                        <span>Reviews</span>
                    </Link>
                </nav>

                <div className="pt-6 border-t border-gray-50">
                    <Link href={route('admin.logout')} method="post" as="button" className="w-full text-left text-[10px] font-black uppercase tracking-wider text-gray-400 hover:text-red-500 transition px-3">
                        Logout
                    </Link>
                </div>
            </aside>

            {/* Main Content (Shifted right to account for the fixed sidebar) */}
            <main className="flex-1 p-12 bg-gray-50/30 ml-64">
                <div className="max-w-7xl mx-auto">

                    {/* Header Section */}
                    <div className="mb-8">
                        <h1 className="text-xl font-black uppercase tracking-wider text-slate-900">User Reviews</h1>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Moderate customer feedback</p>
                    </div>

                    {/* Content Section */}
                    <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
                        {reviews.length === 0 ? (
                            <div className="text-center py-20">
                                <div className="text-4xl text-gray-200 mb-4">⭐</div>
                                <p className="text-xs font-black uppercase tracking-wider text-gray-400">No reviews submitted</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {reviews.map((review) => (
                                    <div key={review.id} className="p-6 border border-gray-50 rounded-2xl hover:bg-gray-50/50 transition">
                                        <div className="flex justify-between items-start mb-3">
                                            <div>
                                                <span className="text-sm font-black uppercase text-slate-900">{review.customer}</span>
                                                <div className="flex text-yellow-400 text-xs mt-0.5">
                                                    {Array.from({ length: review.rating }).map((_, i) => (
                                                        <span key={i}>★</span>
                                                    ))}
                                                    {Array.from({ length: 5 - review.rating }).map((_, i) => (
                                                        <span key={i} className="text-gray-200">★</span>
                                                    ))}
                                                </div>
                                            </div>
                                            <span className="text-[10px] font-bold text-gray-300 uppercase tracking-wider">{review.date}</span>
                                        </div>
                                        <p className="text-xs text-gray-500 leading-relaxed font-medium">"{review.comment}"</p>

                                        <div className="mt-4 flex justify-end space-x-3 pt-3 border-t border-gray-50">
                                            <button className="text-[10px] font-black uppercase tracking-wider text-gray-400 hover:text-black transition">Approve</button>
                                            <button className="text-[10px] font-black uppercase tracking-wider text-gray-400 hover:text-red-500 transition">Delete</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
