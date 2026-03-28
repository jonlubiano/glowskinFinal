import React from 'react';

export default function CategoryChart() {
    return (
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center justify-center h-80">
            <h3 className="text-sm font-bold tracking-tight uppercase mb-8 self-start">Revenue by Category</h3>

            <div className="relative w-40 h-40">
                <svg className="w-full h-full" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15.9" fill="transparent" stroke="#f3f4f6" strokeWidth="4"></circle>
                    <circle
                        cx="18" cy="18" r="15.9"
                        fill="transparent"
                        stroke="#0ea5e9"
                        strokeWidth="4"
                        strokeDasharray="65 100"
                    ></circle>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-black">65%</span>
                    <span className="text-[8px] uppercase tracking-widest text-gray-400 font-bold">Serums</span>
                </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 w-full">
                <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-sky-500"></div>
                    <span className="text-[10px] font-bold text-gray-500 uppercase">Serums</span>
                </div>
                <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-gray-200"></div>
                    <span className="text-[10px] font-bold text-gray-500 uppercase">Others</span>
                </div>
            </div>
        </div>
    );
}
