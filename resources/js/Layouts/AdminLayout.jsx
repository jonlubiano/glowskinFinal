import React from 'react';
import { Link } from '@inertiajs/react';

export default function AdminLayout({ children }) {
    const navItems = [
        { name: 'Dashboard', icon: 'ri-dashboard-line', href: '/admin/dashboard' },
        { name: 'Products', icon: 'ri-shopping-bag-line', href: '/admin/products' },
        { name: 'Orders', icon: 'ri-file-list-3-line', href: '/admin/orders' },
        { name: 'Reviews', icon: 'ri-star-line', href: '/admin/reviews' },
        { name: 'Settings', icon: 'ri-settings-3-line', href: '/admin/settings' },
    ];

    return (
        <div className="flex min-h-screen bg-white">
            {/* Sidebar */}
            <aside className="w-64 border-r border-gray-100 p-8 flex flex-col">
                <div className="text-2xl font-bold tracking-tighter mb-16">GlowSkin</div>

                <nav className="flex-1 space-y-4">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="flex items-center space-x-4 text-gray-400 hover:text-black transition group"
                        >
                            <i className={`${item.icon} text-xl`}></i>
                            <span className="text-sm font-medium">{item.name}</span>
                        </Link>
                    ))}
                </nav>

                <Link href="/logout" method="post" as="button" className="flex items-center space-x-4 text-gray-400 mt-auto bg-black text-white py-2 px-4 rounded-lg">
                    <i className="ri-logout-box-line"></i>
                    <span className="text-sm font-bold">Log-out</span>
                </Link>
            </aside>

            {/* Content */}
            <main className="flex-1 overflow-y-auto p-12">
                {children}
            </main>
        </div>
    );
}
