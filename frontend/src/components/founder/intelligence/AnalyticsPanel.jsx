/**
 * Analytics Panel Component
 * 
 * @description Company-wide performance analytics for Intelligence Center
 * @author Cerletic Automation
 */

'use client';

import { companyAnalytics, productsData, foundersData } from './data';

export default function AnalyticsPanel() {
    const analytics = companyAnalytics;

    // Calculate product health distribution
    const healthCounts = {
        healthy: productsData.filter(p => p.progress >= 60).length,
        warning: productsData.filter(p => p.progress >= 30 && p.progress < 60).length,
        critical: productsData.filter(p => p.progress < 30).length,
    };

    return (
        <div className="space-y-6">
            {/* Main KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <KPICard
                    title="Overall Progress"
                    value={`${analytics.overallProgress}%`}
                    subtitle="Across all products"
                    color="from-blue-500 to-indigo-600"
                    icon="📊"
                />
                <KPICard
                    title="Task Completion"
                    value={`${analytics.taskCompletionRate}%`}
                    subtitle="This quarter"
                    color="from-green-500 to-emerald-600"
                    icon="✅"
                />
                <KPICard
                    title="Active Products"
                    value={analytics.activeProducts}
                    subtitle={`of ${analytics.totalProducts} total`}
                    color="from-purple-500 to-pink-600"
                    icon="🚀"
                />
                <KPICard
                    title="Team Members"
                    value={analytics.totalTeamMembers}
                    subtitle="Across all teams"
                    color="from-orange-500 to-red-600"
                    icon="👥"
                />
            </div>

            {/* Progress & Health Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Product Progress */}
                <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Progress</h3>
                    <div className="space-y-4">
                        {productsData.slice(0, 5).map((product) => {
                            const founder = foundersData.find(f => f.id === product.founderId);
                            return (
                                <div key={product.id} className="group">
                                    <div className="flex items-center justify-between mb-1.5">
                                        <div className="flex items-center gap-2">
                                            <span className="font-medium text-gray-900">{product.name}</span>
                                            <span className={`text-xs px-2 py-0.5 rounded-full ${product.status === 'active' ? 'bg-green-100 text-green-700' :
                                                    product.status === 'on-hold' ? 'bg-yellow-100 text-yellow-700' :
                                                        'bg-blue-100 text-blue-700'
                                                }`}>
                                                {product.status}
                                            </span>
                                        </div>
                                        <span className="text-sm font-medium text-gray-600">{product.progress}%</span>
                                    </div>
                                    <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                                        <div
                                            className={`h-full rounded-full transition-all duration-500 bg-gradient-to-r ${product.progress >= 70 ? 'from-green-400 to-emerald-500' :
                                                    product.progress >= 40 ? 'from-yellow-400 to-orange-500' :
                                                        'from-red-400 to-pink-500'
                                                }`}
                                            style={{ width: `${product.progress}%` }}
                                        />
                                    </div>
                                    <p className="text-xs text-gray-500 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        Owner: {founder?.name || 'Unassigned'}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Health Status */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Health Status</h3>

                    {/* Donut-style visualization */}
                    <div className="flex items-center justify-center mb-6">
                        <div className="relative w-32 h-32">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle
                                    cx="64"
                                    cy="64"
                                    r="56"
                                    stroke="#e5e7eb"
                                    strokeWidth="12"
                                    fill="none"
                                />
                                <circle
                                    cx="64"
                                    cy="64"
                                    r="56"
                                    stroke="url(#healthGradient)"
                                    strokeWidth="12"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeDasharray={`${analytics.taskCompletionRate * 3.5} 350`}
                                />
                                <defs>
                                    <linearGradient id="healthGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="#10b981" />
                                        <stop offset="100%" stopColor="#059669" />
                                    </linearGradient>
                                </defs>
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-2xl font-bold text-gray-900">{analytics.taskCompletionRate}%</span>
                                <span className="text-xs text-gray-500">Healthy</span>
                            </div>
                        </div>
                    </div>

                    {/* Health breakdown */}
                    <div className="space-y-3">
                        <HealthBar label="Healthy" count={healthCounts.healthy} total={productsData.length} color="bg-green-500" />
                        <HealthBar label="Needs Attention" count={healthCounts.warning} total={productsData.length} color="bg-yellow-500" />
                        <HealthBar label="At Risk" count={healthCounts.critical} total={productsData.length} color="bg-red-500" />
                    </div>
                </div>
            </div>

            {/* Team Utilization */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Founder Contribution</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {foundersData.map((founder) => {
                        const productsCount = productsData.filter(p => p.founderId === founder.id).length;
                        const avgProgress = productsData
                            .filter(p => p.founderId === founder.id)
                            .reduce((acc, p) => acc + p.progress, 0) / Math.max(productsCount, 1);

                        return (
                            <div
                                key={founder.id}
                                className={`relative overflow-hidden rounded-xl p-4 ${founder.bgLight} border ${founder.borderColor}`}
                            >
                                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${founder.color}`} />
                                <div className="flex items-center gap-3 mb-3">
                                    <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${founder.color} flex items-center justify-center text-white font-bold text-sm`}>
                                        {founder.name.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900">{founder.name}</p>
                                        <p className={`text-xs ${founder.textColor}`}>{productsCount} products</p>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-gray-600">Avg. Progress</span>
                                    <span className={`font-bold ${founder.textColor}`}>{Math.round(avgProgress)}%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                                    <div
                                        className={`h-full rounded-full bg-gradient-to-r ${founder.color}`}
                                        style={{ width: `${avgProgress}%` }}
                                    />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

function KPICard({ title, value, subtitle, color, icon }) {
    return (
        <div className="relative overflow-hidden bg-white rounded-2xl p-5 shadow-sm border border-gray-100 group hover:shadow-md transition-shadow">
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${color}`} />
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm text-gray-500 mb-1">{title}</p>
                    <p className="text-3xl font-bold text-gray-900">{value}</p>
                    <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
                </div>
                <span className="text-2xl opacity-70 group-hover:scale-110 transition-transform">{icon}</span>
            </div>
        </div>
    );
}

function HealthBar({ label, count, total, color }) {
    const percentage = (count / total) * 100;

    return (
        <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${color}`} />
            <div className="flex-1">
                <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-600">{label}</span>
                    <span className="font-medium text-gray-900">{count}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-1">
                    <div className={`h-full rounded-full ${color}`} style={{ width: `${percentage}%` }} />
                </div>
            </div>
        </div>
    );
}
