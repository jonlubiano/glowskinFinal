import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';

export default function EditProduct({ product }) {
    // Fill the form immediately with the existing product's data
    const { data, setData, put, processing, errors } = useForm({
        name: product.name || '',
        brand: product.brand || '',
        category: product.category || '',
        price: product.price || '',
        description: product.description || '',
        image: product.image || ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Sends a PUT request to update the record in the database
        put(route('admin.products.update', product.id));
    };

    return (
        <div className="min-h-screen bg-white font-sans text-slate-900 flex">
            <Head title={`Edit | ${product.name}`} />

            {/* Simple Sidebar Navigation */}
            <aside className="w-64 border-r border-gray-100 flex flex-col p-6 fixed h-full bg-white">
                <Link href="/" className="text-2xl font-black italic tracking-tighter uppercase mb-10">
                    GlowSkin
                </Link>
                <nav className="space-y-2 flex-1">
                    <Link href={route('admin.products')} className="flex items-center space-x-3 text-xs font-black uppercase tracking-wider bg-slate-900 text-white p-3 rounded-xl transition shadow-lg shadow-black/5">
                        <span>← Back to Products</span>
                    </Link>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-12 bg-gray-50/30 ml-64">
                <div className="max-w-xl mx-auto">
                    <div className="bg-white border border-gray-100 rounded-3xl p-10 shadow-sm">
                        <h1 className="text-xl font-black uppercase tracking-wider text-slate-900 mb-1">Edit Product</h1>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-8">Update the details for this item</p>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1">Product Name</label>
                                <input type="text" value={data.name} onChange={e => setData('name', e.target.value)} className="w-full border-gray-100 rounded-xl text-sm p-3 bg-gray-50/50 focus:border-black focus:ring-0" />
                                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                            </div>

                            <div>
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1">Brand</label>
                                <input type="text" value={data.brand} onChange={e => setData('brand', e.target.value)} className="w-full border-gray-100 rounded-xl text-sm p-3 bg-gray-50/50 focus:border-black focus:ring-0" />
                                {errors.brand && <p className="text-xs text-red-500 mt-1">{errors.brand}</p>}
                            </div>

                            <div>
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1">Category</label>
                                <input type="text" value={data.category} onChange={e => setData('category', e.target.value)} className="w-full border-gray-100 rounded-xl text-sm p-3 bg-gray-50/50 focus:border-black focus:ring-0" />
                                {errors.category && <p className="text-xs text-red-500 mt-1">{errors.category}</p>}
                            </div>

                            <div>
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1">Price ($)</label>
                                <input type="text" value={data.price} onChange={e => setData('price', e.target.value)} className="w-full border-gray-100 rounded-xl text-sm p-3 bg-gray-50/50 focus:border-black focus:ring-0" />
                                {errors.price && <p className="text-xs text-red-500 mt-1">{errors.price}</p>}
                            </div>

                            <div>
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1">Image Filename</label>
                                <input type="text" value={data.image} onChange={e => setData('image', e.target.value)} className="w-full border-gray-100 rounded-xl text-sm p-3 bg-gray-50/50 focus:border-black focus:ring-0" />
                                {errors.image && <p className="text-xs text-red-500 mt-1">{errors.image}</p>}
                            </div>

                            <div>
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1">Description</label>
                                <textarea value={data.description} onChange={e => setData('description', e.target.value)} className="w-full border-gray-100 rounded-xl text-sm p-3 bg-gray-50/50 focus:border-black focus:ring-0 h-24"></textarea>
                                {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
                            </div>

                            <div className="pt-4">
                                <button type="submit" disabled={processing} className="w-full bg-black text-white text-[10px] font-black uppercase tracking-wider py-4 rounded-xl hover:bg-slate-800 transition">
                                    Update Product Details
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    );
}
