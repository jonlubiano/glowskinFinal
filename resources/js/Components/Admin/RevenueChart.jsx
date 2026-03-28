import React from 'react';

export default function RevenueChart() {
    const data = [
        { month: 'Jan', value: 40 }, { month: 'Feb', value: 70 },
        { month: 'Mar', value: 45 }, { month: 'Apr', value: 90 },
        { month: 'May', value: 65 }, { month: 'Jun', value: 80 },
        { month: 'Jul', value: 95 }, { month: 'Aug', value: 75 },
        { month: 'Sep', value: 60 }, { month: 'Oct', value: 85 },
        { month: 'Nov', value: 50 }, { month: 'Dec', value: 90 }
    ];

    return (
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm h-80 flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-sm font-bold tracking-tight uppercase">Revenue Trends (Last 12 Months)</h3>
                <span className="text-[10px] text-emerald-500 font-bold bg-emerald-50 px-2 py-1 rounded">+22% vs LY</span>
            </div>

            <div className="flex-1 flex items-end justify-between gap-2 px-2">
                {data.map((item, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center group">
                        <div
                            style={{ height: `${item.value}%` }}
                            className={`w-full rounded-t-md transition-all duration-500 cursor-pointer
                                ${i === 6 ? 'bg-sky-500 shadow-lg shadow-sky-100' : 'bg-slate-900 opacity-20 hover:opacity-100'}`}
                        ></div>
                        <span className="text-[10px] text-gray-400 mt-3 font-medium">{item.month}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
