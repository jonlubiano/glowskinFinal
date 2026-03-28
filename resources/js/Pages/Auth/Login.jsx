import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100/50 p-6">
            <Head title="Welcome Back | GlowSkin" />

            {/* The white login card from your Figma design */}
            <div className="w-full max-w-md bg-white rounded-[40px] shadow-sm p-12 space-y-8 text-center border border-gray-100 relative z-10">
                <div className="space-y-2">
                    <h1 className="text-2xl font-bold text-slate-900">Welcome Back</h1>
                    <p className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em]">Sign in to continue</p>
                </div>

                <form onSubmit={submit} className="space-y-6 text-left">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Email</label>
                        <input
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            className="w-full border-gray-200 rounded-xl focus:ring-black focus:border-black py-3 px-4 text-sm"
                            placeholder="your@email.com"
                        />
                        {errors.email && <div className="text-red-500 text-[10px] mt-1 font-bold uppercase">{errors.email}</div>}
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Password</label>
                        <input
                            type="password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            className="w-full border-gray-200 rounded-xl focus:ring-black focus:border-black py-3 px-4 text-sm"
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full bg-black text-white py-4 rounded-full font-black text-[10px] uppercase tracking-[0.2em] hover:bg-zinc-800 transition active:scale-95"
                    >
                        Sign In
                    </button>
                </form>

                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pt-4">
                    Don't have an account? <Link href={route('register')} className="text-black underline underline-offset-4">Sign up</Link>
                </p>
            </div>
        </div>
    );
}
