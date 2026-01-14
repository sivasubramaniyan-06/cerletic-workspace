/**
 * Founder Card Component
 * 
 * @description Colorful founder box with metrics for Intelligence Center
 * @author Cerletic Automation
 */

'use client';

import Avatar from '@/components/ui/Avatar';

export default function FounderCard({ founder, onClick }) {
    return (
        <button
            onClick={() => onClick(founder)}
            className={`w-full text-left group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl ${founder.bgLight} border-2 ${founder.borderColor}`}
        >
            {/* Gradient Accent */}
            <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${founder.color}`} />

            {/* Status Indicator */}
            <div className="absolute top-4 right-4">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${founder.status === 'active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${founder.status === 'active' ? 'bg-green-500' : 'bg-yellow-500'
                        }`} />
                    {founder.status === 'active' ? 'Active' : 'Away'}
                </span>
            </div>

            {/* Founder Info */}
            <div className="flex items-center gap-4 mb-5">
                <div className={`p-1 rounded-full bg-gradient-to-r ${founder.color}`}>
                    <Avatar name={founder.name} size="lg" />
                </div>
                <div>
                    <h3 className="text-lg font-bold text-gray-900">{founder.name}</h3>
                    <p className={`text-sm font-medium ${founder.textColor}`}>{founder.title}</p>
                </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-3 gap-4">
                <MetricBox
                    value={founder.metrics.totalProducts}
                    label="Products"
                    color={founder.textColor}
                />
                <MetricBox
                    value={founder.metrics.activeTeamMembers}
                    label="Team"
                    color={founder.textColor}
                />
                <MetricBox
                    value={founder.metrics.upcomingEvents}
                    label="Events"
                    color={founder.textColor}
                />
            </div>

            {/* Milestones Progress */}
            <div className="mt-4 pt-4 border-t border-gray-200/50">
                <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="text-gray-600">Milestones</span>
                    <span className={`font-medium ${founder.textColor}`}>
                        {founder.metrics.completedMilestones} completed
                    </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                        className={`h-full rounded-full bg-gradient-to-r ${founder.color} transition-all duration-500`}
                        style={{ width: `${Math.min(founder.metrics.completedMilestones * 8, 100)}%` }}
                    />
                </div>
            </div>

            {/* Hover Arrow */}
            <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <svg className={`w-5 h-5 ${founder.textColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </div>
        </button>
    );
}

function MetricBox({ value, label, color }) {
    return (
        <div className="text-center p-3 bg-white/60 rounded-xl">
            <p className={`text-2xl font-bold ${color}`}>{value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{label}</p>
        </div>
    );
}
