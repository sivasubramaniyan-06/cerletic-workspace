/**
 * Profile Section Components
 * 
 * @description Reusable section components for employee profile
 * @author Cerletic Automation
 */

'use client';

// Profile Completion Indicator
export function ProfileCompletion({ percentage, color = 'from-blue-500 to-cyan-600' }) {
    const getStatus = () => {
        if (percentage >= 90) return { text: 'Complete', textColor: 'text-green-600' };
        if (percentage >= 70) return { text: 'Almost There', textColor: 'text-blue-600' };
        if (percentage >= 50) return { text: 'In Progress', textColor: 'text-yellow-600' };
        return { text: 'Just Started', textColor: 'text-orange-600' };
    };

    const status = getStatus();

    return (
        <div className="bg-white rounded-2xl p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Profile Completion</h3>
                <span className={`text-sm font-medium ${status.textColor}`}>{status.text}</span>
            </div>

            <div className="relative">
                {/* Circular Progress */}
                <div className="flex items-center justify-center">
                    <div className="relative w-32 h-32">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle
                                cx="64"
                                cy="64"
                                r="56"
                                stroke="#e5e7eb"
                                strokeWidth="10"
                                fill="none"
                            />
                            <circle
                                cx="64"
                                cy="64"
                                r="56"
                                stroke="url(#completionGradient)"
                                strokeWidth="10"
                                fill="none"
                                strokeLinecap="round"
                                strokeDasharray={`${percentage * 3.52} 352`}
                            />
                            <defs>
                                <linearGradient id="completionGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#3b82f6" />
                                    <stop offset="100%" stopColor="#06b6d4" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-3xl font-bold text-gray-900">{percentage}%</span>
                            <span className="text-xs text-gray-500">Complete</span>
                        </div>
                    </div>
                </div>

                {/* Completion Tips */}
                {percentage < 100 && (
                    <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                        <p className="text-sm text-blue-700">
                            💡 Complete your profile to help founders assign you to the right projects.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

// Section Card Wrapper
export function ProfileSection({ title, icon, children, action, color = 'text-gray-700' }) {
    return (
        <div className="bg-white rounded-2xl p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <span className="text-2xl">{icon}</span>
                    <h3 className={`text-lg font-semibold ${color}`}>{title}</h3>
                </div>
                {action}
            </div>
            {children}
        </div>
    );
}

// Info Row Component
export function InfoRow({ label, value, editable = false, icon }) {
    return (
        <div className="flex items-start justify-between py-3 border-b border-gray-100 last:border-0">
            <div className="flex items-center gap-2">
                {icon && <span className="text-lg">{icon}</span>}
                <span className="text-sm text-gray-500">{label}</span>
            </div>
            <span className="text-sm font-medium text-gray-900 text-right">
                {value || <span className="text-gray-400 italic">Not set</span>}
            </span>
        </div>
    );
}

// Skill Tag Component
export function SkillTag({ skill, variant = 'primary', onRemove }) {
    const variants = {
        primary: 'bg-blue-100 text-blue-700 border-blue-200',
        secondary: 'bg-gray-100 text-gray-700 border-gray-200',
        success: 'bg-green-100 text-green-700 border-green-200',
        custom: '',
    };

    return (
        <span className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium border ${variants[variant]}`}>
            {skill}
            {onRemove && (
                <button onClick={onRemove} className="ml-1 hover:opacity-70">
                    ×
                </button>
            )}
        </span>
    );
}

// Domain Badge Component
export function DomainBadge({ domain, color }) {
    return (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-gradient-to-r ${color} text-white shadow-sm`}>
            {domain}
        </span>
    );
}

// Career Timeline Entry
export function CareerEntry({ entry, color, onEdit, onDelete }) {
    const formatDuration = (from, to) => {
        const fromDate = new Date(from);
        const toDate = to ? new Date(to) : new Date();
        const months = (toDate.getFullYear() - fromDate.getFullYear()) * 12 + (toDate.getMonth() - fromDate.getMonth());
        const years = Math.floor(months / 12);
        const remainingMonths = months % 12;

        if (years === 0) return `${remainingMonths} months`;
        if (remainingMonths === 0) return `${years} years`;
        return `${years} yrs ${remainingMonths} mos`;
    };

    return (
        <div className={`relative pl-8 pb-6 border-l-2 ${color?.replace('from-', 'border-').split(' ')[0] || 'border-gray-300'} last:pb-0`}>
            {/* Timeline Dot */}
            <div className={`absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-gradient-to-r ${color || 'from-gray-400 to-gray-500'} border-4 border-white`} />

            <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-start justify-between mb-2">
                    <div>
                        <h4 className="font-semibold text-gray-900">{entry.role}</h4>
                        <p className="text-sm text-gray-600">{entry.company}</p>
                    </div>
                    <div className="flex items-center gap-2">
                        {onEdit && (
                            <button onClick={() => onEdit(entry)} className="text-gray-400 hover:text-gray-600">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                </svg>
                            </button>
                        )}
                        {onDelete && (
                            <button onClick={() => onDelete(entry.id)} className="text-gray-400 hover:text-red-600">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        )}
                    </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                    <span>{entry.duration?.from} - {entry.duration?.to || 'Present'}</span>
                    <span className="text-gray-300">•</span>
                    <span>{formatDuration(entry.duration?.from, entry.duration?.to)}</span>
                </div>

                {entry.description && (
                    <p className="text-sm text-gray-600 mb-2">{entry.description}</p>
                )}

                {entry.achievements?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                        {entry.achievements.map((achievement, i) => (
                            <span key={i} className="text-xs px-2 py-0.5 bg-green-100 text-green-700 rounded">
                                ✓ {achievement}
                            </span>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

// Last Updated Indicator
export function LastUpdated({ timestamp }) {
    if (!timestamp) return null;

    const date = new Date(timestamp);
    const formatted = date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });

    return (
        <p className="text-xs text-gray-400">
            Last updated: {formatted}
        </p>
    );
}
