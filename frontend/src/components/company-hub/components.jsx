/**
 * Company Hub Components
 * 
 * @description Reusable components for Company Hub page
 * @author Cerletic Automation
 */

'use client';

import Avatar from '@/components/ui/Avatar';
import { formatEventDate, getRelativeTime } from './data';

// Snapshot Card Component
export function SnapshotCard({ value, label, icon, color, trend }) {
    return (
        <div className={`relative overflow-hidden bg-gradient-to-br ${color} p-6 rounded-2xl text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] cursor-pointer`}>
            <div className="absolute top-0 right-0 opacity-20">
                <span className="text-7xl">{icon}</span>
            </div>
            <div className="relative z-10">
                <p className="text-4xl font-bold mb-1">{value}</p>
                <p className="text-white/80 font-medium">{label}</p>
                {trend && (
                    <p className="text-xs mt-2 bg-white/20 inline-block px-2 py-0.5 rounded-full">
                        {trend}
                    </p>
                )}
            </div>
        </div>
    );
}

// Project Card Component
export function ProjectCard({ project, employees, onClick }) {
    const assignedEmployees = employees.filter(e =>
        project.assignedTo?.includes(e.id)
    ).slice(0, 3);

    const statusColors = {
        active: 'bg-green-100 text-green-700 border-green-200',
        'on-hold': 'bg-yellow-100 text-yellow-700 border-yellow-200',
        completed: 'bg-blue-100 text-blue-700 border-blue-200',
        planning: 'bg-purple-100 text-purple-700 border-purple-200',
    };

    const progressColors = {
        active: 'from-green-500 to-emerald-500',
        'on-hold': 'from-yellow-500 to-amber-500',
        completed: 'from-blue-500 to-cyan-500',
        planning: 'from-purple-500 to-pink-500',
    };

    return (
        <div
            className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer hover:border-gray-200"
            onClick={() => onClick?.(project)}
        >
            <div className="flex items-start justify-between mb-3">
                <h3 className="font-bold text-gray-900 text-lg">{project.name}</h3>
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${statusColors[project.status] || statusColors.active}`}>
                    {project.status}
                </span>
            </div>

            {project.description && (
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">{project.description}</p>
            )}

            {/* Progress */}
            <div className="mb-4">
                <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5">
                    <span>Progress</span>
                    <span className="font-bold">{project.progress || 0}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                        className={`h-full rounded-full bg-gradient-to-r ${progressColors[project.status] || progressColors.active} transition-all duration-500`}
                        style={{ width: `${project.progress || 0}%` }}
                    />
                </div>
            </div>

            {/* Assigned Team */}
            <div className="flex items-center justify-between">
                <div className="flex -space-x-2">
                    {assignedEmployees.map((emp) => (
                        <div key={emp.id} className="ring-2 ring-white rounded-full">
                            <Avatar name={emp.name} size="sm" />
                        </div>
                    ))}
                    {project.assignedTo?.length > 3 && (
                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-600 ring-2 ring-white">
                            +{project.assignedTo.length - 3}
                        </div>
                    )}
                </div>
                <span className="text-xs text-gray-400">
                    {project.assignedTo?.length || 0} members
                </span>
            </div>
        </div>
    );
}

// Domain Card Component
export function DomainCard({ domain }) {
    return (
        <div className={`relative overflow-hidden bg-gradient-to-br ${domain.color} rounded-2xl p-5 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]`}>
            <div className="absolute top-3 right-3 text-5xl opacity-30">
                {domain.icon}
            </div>

            <div className="relative z-10">
                <span className="text-4xl mb-3 block">{domain.icon}</span>
                <h3 className="font-bold text-xl mb-1">{domain.name}</h3>
                <p className="text-white/70 text-sm mb-4">{domain.description}</p>

                <div className="flex items-center gap-2 mb-3">
                    <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs font-medium">
                        {domain.activeProjects} active projects
                    </span>
                </div>

                {domain.upcomingIdeas?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                        {domain.upcomingIdeas.slice(0, 2).map((idea, i) => (
                            <span key={i} className="bg-white/10 border border-white/20 px-2 py-0.5 rounded text-xs">
                                {idea}
                            </span>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

// Event Card Component
export function EventCard({ event }) {
    const typeColors = {
        Product: 'from-green-500 to-emerald-500',
        Tech: 'from-purple-500 to-pink-500',
        Company: 'from-blue-500 to-cyan-500',
    };

    return (
        <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${event.color || typeColors[event.type]} flex items-center justify-center text-white text-xl shadow-sm`}>
                {event.icon}
            </div>
            <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                    <h4 className="font-semibold text-gray-900 line-clamp-1">{event.title}</h4>
                    <span className={`shrink-0 px-2 py-0.5 rounded-full text-xs font-medium ${event.status === 'Upcoming'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                        {event.status}
                    </span>
                </div>
                <p className="text-sm text-gray-500 mt-0.5 line-clamp-1">{event.description}</p>
                <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs text-gray-400">📅 {formatEventDate(event.date)}</span>
                    <span className={`text-xs px-2 py-0.5 rounded bg-gradient-to-r ${typeColors[event.type] || typeColors.Company} text-white`}>
                        {event.type}
                    </span>
                </div>
            </div>
        </div>
    );
}

// Activity Item Component
export function ActivityItem({ activity }) {
    return (
        <div className="flex items-start gap-3 py-3 border-b border-gray-100 last:border-0">
            <div className={`w-9 h-9 rounded-lg ${activity.color} flex items-center justify-center text-white text-sm shadow-sm`}>
                {activity.icon}
            </div>
            <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 text-sm">{activity.title}</p>
                <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{activity.description}</p>
            </div>
            <span className="text-xs text-gray-400 shrink-0">
                {getRelativeTime(activity.timestamp)}
            </span>
        </div>
    );
}

// Section Header Component
export function SectionHeader({ title, icon, action, subtitle }) {
    return (
        <div className="flex items-center justify-between mb-4">
            <div>
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <span className="text-2xl">{icon}</span>
                    {title}
                </h2>
                {subtitle && <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>}
            </div>
            {action}
        </div>
    );
}

// Project Detail Modal
export function ProjectDetailModal({ project, employees, isOpen, onClose }) {
    if (!isOpen || !project) return null;

    const assignedEmployees = employees.filter(e =>
        project.assignedTo?.includes(e.id)
    );

    return (
        <>
            <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} />
            <div className="fixed inset-y-0 right-0 z-50 w-full max-w-lg">
                <div className="h-full bg-white shadow-2xl overflow-y-auto animate-slide-left">
                    {/* Header */}
                    <div className="p-6 bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        <h2 className="text-2xl font-bold">{project.name}</h2>
                        <p className="text-white/80 mt-1">{project.description}</p>
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-6">
                        {/* Status & Progress */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-gray-50 rounded-xl">
                                <p className="text-xs text-gray-500 uppercase">Status</p>
                                <p className="font-bold text-gray-900 capitalize">{project.status}</p>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-xl">
                                <p className="text-xs text-gray-500 uppercase">Progress</p>
                                <p className="font-bold text-gray-900">{project.progress || 0}%</p>
                            </div>
                        </div>

                        {/* Progress Bar */}
                        <div>
                            <div className="w-full bg-gray-100 rounded-full h-3">
                                <div
                                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"
                                    style={{ width: `${project.progress || 0}%` }}
                                />
                            </div>
                        </div>

                        {/* Team Members */}
                        <div>
                            <h3 className="font-semibold text-gray-900 mb-3">Team Members</h3>
                            <div className="space-y-2">
                                {assignedEmployees.map((emp) => (
                                    <div key={emp.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                        <Avatar name={emp.name} size="sm" />
                                        <div>
                                            <p className="font-medium text-gray-900">{emp.name}</p>
                                            <p className="text-xs text-gray-500">{emp.department}</p>
                                        </div>
                                    </div>
                                ))}
                                {assignedEmployees.length === 0 && (
                                    <p className="text-gray-500 text-sm">No team members assigned</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
