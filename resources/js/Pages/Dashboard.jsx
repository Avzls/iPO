import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage } from '@inertiajs/react';

// Stat Card Component
function StatCard({ title, value, icon, trend, trendUp }) {
    return (
        <div className="card-horizon">
            <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-brand-400 to-brand-500 rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/20">
                    {icon}
                </div>
                {trend && (
                    <span className={`text-sm font-medium px-2 py-1 rounded-lg ${trendUp ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                        {trendUp ? '+' : ''}{trend}%
                    </span>
                )}
            </div>
            <p className="text-sm text-gray-500 mb-1">{title}</p>
            <p className="text-2xl font-bold text-gray-800">{value}</p>
        </div>
    );
}

// Quick Action Card
function ActionCard({ title, description, icon, color }) {
    return (
        <div className="card-horizon hover:shadow-xl transition-shadow cursor-pointer group">
            <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                {icon}
            </div>
            <h3 className="font-semibold text-gray-800 mb-1">{title}</h3>
            <p className="text-sm text-gray-500">{description}</p>
        </div>
    );
}

export default function Dashboard() {
    const { auth } = usePage().props;

    return (
        <AuthenticatedLayout header="Dashboard">
            <Head title="Dashboard" />

            {/* Welcome Section */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    Welcome back, {auth.user.name}! 👋
                </h1>
                <p className="text-gray-500">
                    Here's what's happening with your account today.
                </p>
            </div>
            
        </AuthenticatedLayout>
    );
}
