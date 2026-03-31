import React from 'react';
import { Head, Link, usePage, router } from '@inertiajs/react';

export default function Dashboard() {
    // 1. Get the current URL path to know which sidebar link is active
    const { url } = usePage();

    const handleLogout = () => {
        router.post(route('admin.logout'));
    };

    // 2. Helper function to dynamically style active sidebar links
    const getNavLinkClass = (path) => {
        // This checks if the current browser URL starts with the link's path
        const isActive = url.startsWith(path);

        return `flex items-center space-x-3 text-xs uppercase tracking-wider font-black py-3 px-4 rounded-xl transition ${
            isActive
            ? 'bg-slate-900 text-white'
            : 'text-gray-400 hover:text-slate-900 hover:bg-gray-50'
        }`;
    };

    return (
        <div className="min-h-screen bg-white font-sans text-slate-900 flex">
            <Head title="GlowSkin | Admin Dashboard" />

            {/* Sidebar Navigation */}
            <aside className="w-64 border-r border-gray-100 flex flex-col justify-between p-8 min-h-screen">
                <div>
                    {/* Logo */}
                    <Link href="/" className="text-xl font-black italic tracking-tighter uppercase mb-16 block">
                        GlowSkin
                    </Link>

                    {/* Sidebar Links (Now using functional Inertia Links) */}
                    <nav className="space-y-2">
                        <Link href="/admin/dashboard" className={getNavLinkClass('/admin/dashboard')}>
                            <i className="ri-dashboard-line text-lg"></i>
                            <span>Dashboard</span>
                        </Link>

                        <Link href="/admin/products" className={getNavLinkClass('/admin/products')}>
                            <i className="ri-shopping-bag-line text-lg"></i>
                            <span>Products</span>
                        </Link>

                        <Link href="/admin/orders" className={getNavLinkClass('/admin/orders')}>
                            <i className="ri-file-list-3-line text-lg"></i>
                            <span>Orders</span>
                        </Link>

                        <Link href="/admin/reviews" className={getNavLinkClass('/admin/reviews')}>
                            <i className="ri-star-line text-lg"></i>
                            <span>Reviews</span>
                        </Link>

                        <Link href="/admin/settings" className={getNavLinkClass('/admin/settings')}>
                            <i className="ri-settings-3-line text-lg"></i>
                            <span>Settings</span>
                        </Link>
                    </nav>
                </div>

                {/* Log Out Button */}
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center space-x-2 bg-black text-white text-[10px] font-black uppercase tracking-wider py-4 rounded-xl hover:bg-slate-800 transition"
                >
                    <i className="ri-logout-box-r-line text-base"></i>
                    <span>Log-out</span>
                </button>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 p-12 bg-gray-50/30">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Main Analytics Chart Card */}
                    <div className="lg:col-span-2 bg-white border border-gray-100/50 rounded-3xl p-8 shadow-sm">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-[10px] font-black uppercase tracking-widest text-slate-900">Revenue Trends (Last 12 Months)</h2>
                            <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 px-2.5 py-1 rounded-full">+22% vs LY</span>
                        </div>

                        {/* Placeholder for future Chart.js/Recharts canvas */}
                        <div className="h-64 flex items-end justify-between px-4 border-b border-gray-100 pb-2">
                            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((month) => (
                                <div key={month} className="flex flex-col items-center space-y-2">
                                    <div className="w-4 bg-gray-100 rounded-t-sm" style={{ height: `${Math.random() * 150 + 20}px` }}></div>
                                    <span className="text-[9px] font-bold text-gray-400 uppercase">{month}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Donut Chart Card */}
                    <div className="bg-white border border-gray-100/50 rounded-3xl p-8 shadow-sm">
                        <h2 className="text-[10px] font-black uppercase tracking-widest text-slate-900 mb-8">Revenue By Category</h2>

                        <div className="relative flex justify-center items-center h-48 mb-6">
                            {/* Visual mockup of circular donut ring */}
                            <div className="w-40 h-40 border-[16px] border-gray-100 rounded-full flex flex-col justify-center items-center relative">
                                <div className="absolute top-[-16px] left-[-16px] w-40 h-40 border-[16px] border-transparent border-t-cyan-400 border-l-cyan-400 rounded-full rotate-45"></div>
                                <span className="text-3xl font-black text-slate-900">65%</span>
                                <span className="text-[9px] font-black uppercase text-gray-400 tracking-wider">Serums</span>
                            </div>
                        </div>

                        <div className="flex justify-center space-x-6 text-[9px] font-black uppercase tracking-wider">
                            <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                                <span className="text-slate-900">Serums</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-gray-100 rounded-full"></div>
                                <span className="text-gray-400">Others</span>
                            </div>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
}
