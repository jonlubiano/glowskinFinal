import React from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Link, Head } from '@inertiajs/react';

export default function Index({ products }) {
    return (
        <AppLayout>
            <Head title="Shop All" />
            <div className="flex justify-center space-x-10 py-6 border-b text-[10px] uppercase tracking-widest text-gray-400">
                <span className="text-black font-bold cursor-pointer">Moisturizing care</span>
                <span className="hover:text-black cursor-pointer transition">Brightening care</span>
                <span className="hover:text-black cursor-pointer transition">Firming care</span>
                <span className="hover:text-black cursor-pointer transition">Anti-aging care</span>
            </div>

            <div className="max-w-7xl mx-auto px-10 py-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-16">
                    {products.map((product) => (
                        <Link key={product.id} href={`/shop/${product.id}`} className="group">
                            <div className="aspect-square bg-white border border-gray-100 p-8 flex items-center justify-center mb-6 overflow-hidden">
                                <img src={product.image_path} className="max-h-full object-contain group-hover:scale-110 transition duration-700" alt={product.name} />
                            </div>
                            <h3 className="text-[13px] font-bold uppercase tracking-tight">{product.brand} {product.name}</h3>
                            <div className="text-yellow-400 text-[10px] my-1">★★★★★ <span className="text-gray-300 ml-1">(423)</span></div>
                            <p className="font-medium text-lg">${product.price}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}
