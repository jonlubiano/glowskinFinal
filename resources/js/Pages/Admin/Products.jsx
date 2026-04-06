import React, { useState } from 'react';
import { Head, useForm, Link } from '@inertiajs/react';

export default function Products({ products = [] }) {
    const [showModal, setShowModal] = useState(false);

    // useForm hook with delete method destructured as 'destroy'
    const { data, setData, post, delete: destroy, processing, errors, reset } = useForm({
        name: '',
        brand: '',
        category: '',
        price: '',
        description: '',
        image: '' // Keeping this as a simple text string
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('admin.products.store'), {
            onSuccess: () => {
                setShowModal(false);
                reset();
            }
        });
    };

    const handleDelete = (id, name) => {
        if (confirm(`Are you sure you want to delete "${name}"?`)) {
            destroy(route('admin.products.destroy', id));
        }
    };

    return (
        <div className="min-h-screen bg-white font-sans text-slate-900 flex">
            <Head title="GlowSkin | Products" />

            {/* Sidebar Navigation */}
            <aside className="w-64 border-r border-gray-100 flex flex-col p-6 fixed h-full bg-white">
                <Link href="/" className="text-2xl font-black italic tracking-tighter uppercase mb-10">
                    GlowSkin
                </Link>

                <nav className="space-y-2 flex-1">
                    <Link href={route('admin.dashboard')} className="flex items-center space-x-3 text-xs font-black uppercase tracking-wider text-gray-400 hover:text-black p-3 rounded-xl transition">
                        <span>Dashboard</span>
                    </Link>
                    <Link href={route('admin.products')} className="flex items-center space-x-3 text-xs font-black uppercase tracking-wider bg-slate-900 text-white p-3 rounded-xl transition shadow-lg shadow-black/5">
                        <span>Products</span>
                    </Link>
                    <Link href={route('admin.orders')} className="flex items-center space-x-3 text-xs font-black uppercase tracking-wider text-gray-400 hover:text-black p-3 rounded-xl transition">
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

                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h1 className="text-xl font-black uppercase tracking-wider text-slate-900">Manage Products</h1>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Add or edit your digital catalog</p>
                        </div>
                        <button
                            onClick={() => setShowModal(true)}
                            className="bg-black text-white text-[10px] font-black uppercase tracking-wider px-6 py-4 rounded-full hover:bg-slate-800 transition shadow-xl shadow-black/5"
                        >
                            + Add New Product
                        </button>
                    </div>

                    <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
                        {products.length === 0 ? (
                            <div className="text-center py-20">
                                <p className="text-xs font-black uppercase tracking-wider text-gray-400">No products in catalog</p>
                            </div>
                        ) : (
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-gray-50 text-[10px] font-black uppercase tracking-widest text-gray-400">
                                        <th className="pb-4 px-4">Image</th>
                                        <th className="pb-4 px-4">Product</th>
                                        <th className="pb-4 px-4">Brand</th>
                                        <th className="pb-4 px-4">Category</th>
                                        <th className="pb-4 px-4">Price</th>
                                        <th className="pb-4 px-4 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {products.map((product) => (
                                        <tr key={product.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition">
                                            <td className="py-4 px-4">
                                                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center p-2 border border-gray-100">
                                                    <img
                                                        src={`/images/${product.image}`}
                                                        alt={product.name}
                                                        className="max-h-full object-contain"
                                                    />
                                                </div>
                                            </td>
                                            <td className="py-4 px-4 font-bold text-slate-800 text-sm">{product.name}</td>
                                            <td className="py-4 px-4 font-bold text-gray-400 text-sm">{product.brand || '—'}</td>
                                            <td className="py-4 px-4 text-xs font-black uppercase tracking-wider text-gray-400">{product.category || '—'}</td>
                                            <td className="py-4 px-4 font-black text-sm">${parseFloat(product.price).toFixed(2)}</td>
                                            <td className="py-4 px-4 text-right space-x-3">
                                                <Link
                                                    href={route('admin.products.edit', product.id)}
                                                    className="text-[10px] font-black uppercase tracking-wider text-gray-400 hover:text-black transition"
                                                >
                                                    Edit
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(product.id, product.name)}
                                                    className="text-[10px] font-black uppercase tracking-wider text-gray-400 hover:text-red-500 transition"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </main>

            {/* Modal for Adding Product */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
                    <div className="bg-white rounded-3xl p-10 w-full max-w-md shadow-2xl max-h-[90vh] overflow-y-auto">
                        <h2 className="text-xl font-black uppercase tracking-wider text-slate-900 mb-1">Add New Product</h2>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Enter details for your new skincare item</p>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1">Product Name</label>
                                <input type="text" value={data.name} onChange={e => setData('name', e.target.value)} className="w-full border-gray-100 rounded-xl text-sm p-3 bg-gray-50/50 focus:border-black focus:ring-0" placeholder="e.g., Hydrating Serum" />
                                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                            </div>

                            <div>
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1">Brand</label>
                                <input type="text" value={data.brand} onChange={e => setData('brand', e.target.value)} className="w-full border-gray-100 rounded-xl text-sm p-3 bg-gray-50/50 focus:border-black focus:ring-0" placeholder="e.g., Skin1004" />
                                {errors.brand && <p className="text-xs text-red-500 mt-1">{errors.brand}</p>}
                            </div>

                            <div>
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1">Category</label>
                                <input type="text" value={data.category} onChange={e => setData('category', e.target.value)} className="w-full border-gray-100 rounded-xl text-sm p-3 bg-gray-50/50 focus:border-black focus:ring-0" placeholder="e.g., Sunscreen, Serum" />
                                {errors.category && <p className="text-xs text-red-500 mt-1">{errors.category}</p>}
                            </div>

                            <div>
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1">Price ($)</label>
                                <input type="text" value={data.price} onChange={e => setData('price', e.target.value)} className="w-full border-gray-100 rounded-xl text-sm p-3 bg-gray-50/50 focus:border-black focus:ring-0" placeholder="e.g., 24.99" />
                                {errors.price && <p className="text-xs text-red-500 mt-1">{errors.price}</p>}
                            </div>

                            <div>
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1">Image Filename</label>
                                <input type="text" value={data.image} onChange={e => setData('image', e.target.value)} className="w-full border-gray-100 rounded-xl text-sm p-3 bg-gray-50/50 focus:border-black focus:ring-0" placeholder="e.g., skin1004.png" />
                                {errors.image && <p className="text-xs text-red-500 mt-1">{errors.image}</p>}
                            </div>

                            <div>
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1">Description</label>
                                <textarea value={data.description} onChange={e => setData('description', e.target.value)} className="w-full border-gray-100 rounded-xl text-sm p-3 bg-gray-50/50 focus:border-black focus:ring-0 h-24" placeholder="Brief product description..."></textarea>
                                {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
                            </div>

                            <div className="flex space-x-3 pt-4">
                                <button type="button" onClick={() => { setShowModal(false); reset(); }} className="w-1/2 bg-gray-100 text-slate-900 text-[10px] font-black uppercase tracking-wider py-4 rounded-xl hover:bg-gray-200 transition">Cancel</button>
                                <button type="submit" disabled={processing} className="w-1/2 bg-black text-white text-[10px] font-black uppercase tracking-wider py-4 rounded-xl hover:bg-slate-800 transition">Save Product</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
