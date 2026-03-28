import React from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
// --- ADD THESE IMPORTS ---
import RevenueChart from '@/Components/Admin/RevenueChart';
import CategoryChart from '@/Components/Admin/CategoryChart';

export default function Dashboard() {
    return (
        <AdminLayout>
            {/* ... keep your Header and Summary Cards code here ... */}

            <div className="grid grid-cols-3 gap-8">
                {/* --- USE THE REVENUE CHART (Left side) --- */}
                <div className="col-span-2">
                    <RevenueChart />
                </div>

                {/* --- USE THE CATEGORY CHART (Right side) --- */}
                <div className="col-span-1">
                    <CategoryChart />
                </div>
            </div>
        </AdminLayout>
    );
}
