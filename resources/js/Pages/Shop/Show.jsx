import React from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Head, useForm } from '@inertiajs/react';

export default function Show({ product }) {
    const { post, processing } = useForm({
        product_id: product.id,
    });

    const addToCart = (e) => {
        e.preventDefault();
        post(route('cart.store'));
    };

    return (
        <AppLayout>
            <Head title={`${product.brand} - ${product.name}`} />
            <div className="max-w-7xl mx-auto px-10 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
                    {/* Left: Product Image */}
                    <div className="aspect-square bg-white border border-gray-100 p-12 flex items-center justify-center">
                        <img
                            src={product.image_path}
                            alt={product.name}
                            className="max-h-full object-contain hover:scale-105 transition duration-500"
                        />
                    </div>

                    {/* Right: Product Info */}
                    <div>
                        <h1 className="text-4xl font-bold tracking-tight mb-2 uppercase">{product.brand}</h1>
                        <h2 className="text-2xl text-gray-500 mb-4 font-light">{product.name}</h2>

                        <div className="flex items-center space-x-2 text-yellow-400 mb-6">
                            <i className="ri-star-fill"></i>
                            <i className="ri-star-fill"></i>
                            <i className="ri-star-fill"></i>
                            <i className="ri-star-fill"></i>
                            <i className="ri-star-fill"></i>
                            <span className="text-gray-400 text-xs ml-2 uppercase tracking-widest font-bold">6070 Ratings</span>
                        </div>

                        <p className="text-3xl font-medium mb-10">${product.price}</p>

                        <div className="flex space-x-4">
                            <form onSubmit={addToCart} className="flex-1">
                                <button
                                    disabled={processing}
                                    className="w-full bg-black text-white py-4 uppercase text-[11px] tracking-[0.3em] font-bold hover:bg-gray-800 transition"
                                >
                                    {processing ? 'Adding...' : 'Add to Cart'}
                                </button>
                            </form>
                            <button className="flex-1 border border-black py-4 uppercase text-[11px] tracking-[0.3em] font-bold hover:bg-black hover:text-white transition">
                                Buy Now
                            </button>
                        </div>

                        <div className="mt-12 pt-12 border-t border-gray-100">
                            <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-4">Description</h3>
                            <p className="text-gray-500 leading-relaxed italic">
                                {product.description}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
