import React from 'react';
import { Head, Link } from '@inertiajs/react';

export default function Orders({ orders }) {
    return (
        <div className="min-h-screen bg-white font-sans text-slate-900 flex">
            <Head title="GlowSkin | Orders" />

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
                    <Link href={route('admin.orders')} className="flex items-center space-x-3 text-xs font-black uppercase tracking-wider bg-slate-900 text-white p-3 rounded-xl transition shadow-lg shadow-black/5">
                        <span>Orders</span>
                    </Link>
                    <Link href={route('admin.reviews')} className="flex items-center space-x-3 text-xs font-black uppercase tracking-wider text-gray-400 hover:text-black p-3 rounded-xl transition">
                        <span>Reviews</span>
                    </Link>
                </nav>

                <div className="pt-6 border-t border-gray-50">
                    <Link href={route('admin.logout')} method="post" as="button" className="w-full text-left text-[10px] font-black uppercase tracking-wider text-gray-400 hover:text-red-500 transition px-3">
                        Logout
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-12 bg-gray-50/30 ml-64">
                <div className="max-w-7xl mx-auto">

                    <div className="mb-8">
                        <h1 className="text-xl font-black uppercase tracking-wider text-slate-900">Customer Orders</h1>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Track and manage incoming purchases</p>
                    </div>

                    <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
                        {orders.length === 0 ? (
                            <div className="text-center py-20">
                                <div className="text-4xl text-gray-200 mb-4">🛒</div>
                                <p className="text-xs font-black uppercase tracking-wider text-gray-400">No orders placed yet</p>
                            </div>
                        ) : (
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-gray-50 text-[10px] font-black uppercase tracking-widest text-gray-400">
                                        <th className="pb-4 px-4">Order ID</th>
                                        <th className="pb-4 px-4">Customer</th>
                                        <th className="pb-4 px-4">Products Ordered</th>
                                        <th className="pb-4 px-4">Total</th>
                                        <th className="pb-4 px-4">Status</th>
                                        <th className="pb-4 px-4">Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map((order) => (
                                        <tr key={order.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition">
                                            <td className="py-5 px-4 font-black text-sm">#{order.id}</td>
                                            <td className="py-5 px-4 text-sm font-bold text-slate-700">{order.customer_name || order.customer}</td>

                                            {/* Loops through linked products if they exist */}
                                            <td className="py-5 px-4 text-xs font-medium text-slate-600">
                                                {order.products && order.products.length > 0 ? (
                                                    <ul className="list-disc list-inside space-y-1">
                                                        {order.products.map((product, index) => (
                                                            <li key={index}>
                                                                <span className="font-bold">{product.name}</span>
                                                                <span className="text-gray-400"> (x{product.pivot?.quantity || 1})</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                ) : (
                                                    <span className="text-gray-300 italic">No items listed</span>
                                                )}
                                            </td>

                                            <td className="py-5 px-4 font-black text-sm">${parseFloat(order.total).toFixed(2)}</td>
                                            <td className="py-5 px-4">
                                                <span className={`text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-full ${
                                                    order.status === 'Paid'
                                                        ? 'bg-green-50 text-green-600'
                                                        : 'bg-yellow-50 text-yellow-600'
                                                }`}>
                                                    {order.status}
                                                </span>
                                            </td>
                                            <td className="py-5 px-4 text-xs text-gray-400 font-bold">
                                                {order.created_at ? new Date(order.created_at).toLocaleDateString() : order.date}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
