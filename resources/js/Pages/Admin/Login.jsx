import React from 'react';
import { Head, useForm } from '@inertiajs/react';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.login.submit'));
    };

    return (
        <div className="min-h-screen bg-white flex flex-col items-center">
            <Head title="Admin Login" />
            <nav className="w-full flex justify-center py-8 border-b border-gray-100">
                <span className="text-2xl font-bold tracking-tighter">GlowSkin</span>
            </nav>

            <div className="flex-1 flex items-center justify-center w-full px-6">
                <div className="max-w-md w-full border border-gray-200 rounded-2xl p-12 shadow-sm">
                    <div className="text-center mb-10">
                        <h1 className="text-3xl font-bold mb-2 tracking-tight">Welcome Admin</h1>
                        <p className="text-gray-400 text-sm">Sign in to continue</p>
                    </div>

                    <form onSubmit={submit} className="space-y-6">
                        <div>
                            <label className="block text-[10px] uppercase tracking-widest font-bold mb-2 ml-1">Email</label>
                            <input
                                type="email"
                                value={data.email}
                                onChange={e => setData('email', e.target.value)}
                                className="w-full border-gray-200 rounded-xl px-4 py-3 focus:ring-black focus:border-black"
                            />
                            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                        </div>

                        <div>
                            <label className="block text-[10px] uppercase tracking-widest font-bold mb-2 ml-1">Password</label>
                            <input
                                type="password"
                                value={data.password}
                                onChange={e => setData('password', e.target.value)}
                                className="w-full border-gray-200 rounded-xl px-4 py-3 focus:ring-black focus:border-black"
                            />
                        </div>

                        <button
                            disabled={processing}
                            className="w-full bg-black text-white py-4 rounded-xl uppercase text-[11px] tracking-[0.3em] font-bold hover:bg-gray-800 transition mt-4"
                        >
                            Sign In
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
