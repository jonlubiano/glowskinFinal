import React from 'react';
import { Head } from '@inertiajs/react';

export default function Settings() {
    return (
        <div className="min-h-screen bg-white font-sans text-slate-900 flex">
            <Head title="GlowSkin | Settings" />

            <main className="flex-1 p-12 bg-gray-50/30">
                <div className="max-w-7xl mx-auto">

                    <div className="mb-8">
                        <h1 className="text-xl font-black uppercase tracking-wider text-slate-900">Portal Settings</h1>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Adjust your admin dashboard preferences</p>
                    </div>

                    <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
                        <div className="text-center py-20">
                            <i className="ri-settings-3-line text-5xl text-gray-200"></i>
                            <p className="text-xs font-black uppercase tracking-wider text-gray-400 mt-4">Settings are at default</p>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
}
