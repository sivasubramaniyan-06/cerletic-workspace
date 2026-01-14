/**
 * Enhanced Employee Card Component
 * 
 * @description Colorful employee card for Founder's Employees page
 * @author Cerletic Automation
 */

'use client';

import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';
import { useAppData } from '@/context/AppDataContext';

export default function EnhancedEmployeeCard({ employee, onClick }) {
    const { getEmployeeTasks, getEmployeeProjects } = useAppData();

    const taskCount = getEmployeeTasks(employee.id).length;
    const projectCount = getEmployeeProjects(employee.id).length;
    const inProgressTasks = getEmployeeTasks(employee.id).filter(t => t.status === 'in-progress').length;

    const isActive = employee.status === 'active';
    const isFounder = employee.role === 'founder';

    return (
        <button
            onClick={() => onClick(employee)}
            className={`w-full text-left group relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl ${employee.bgLight || 'bg-gray-50'} border-2 ${employee.borderColor || 'border-gray-200'}`}
        >
            {/* Top Gradient Accent */}
            <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${employee.color || 'from-gray-400 to-gray-500'}`} />

            {/* Status Badge */}
            <div className="absolute top-4 right-4 flex flex-col gap-1 items-end">
                {isFounder && (
                    <span className="px-2.5 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold">
                        Founder
                    </span>
                )}
                <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium ${isActive
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-200 text-gray-600'
                    }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
                    {isActive ? 'Active' : 'Inactive'}
                </span>
            </div>

            {/* Employee Info */}
            <div className="flex items-center gap-4 mb-4">
                <div className={`p-1 rounded-full bg-gradient-to-r ${employee.color || 'from-gray-400 to-gray-500'}`}>
                    <Avatar name={employee.name} size="lg" />
                </div>
                <div className="min-w-0">
                    <h3 className="text-lg font-bold text-gray-900 truncate">{employee.name}</h3>
                    <p className={`text-sm font-medium ${employee.textColor || 'text-gray-600'}`}>
                        {employee.department}
                    </p>
                    <p className="text-xs text-gray-500">{employee.email}</p>
                </div>
            </div>

            {/* Profile Completion Bar */}
            {employee.profileCompletion !== undefined && (
                <div className="mb-4">
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                        <span>Profile</span>
                        <span className="font-medium">{employee.profileCompletion}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                        <div
                            className={`h-full rounded-full bg-gradient-to-r ${employee.color || 'from-gray-400 to-gray-500'} transition-all duration-500`}
                            style={{ width: `${employee.profileCompletion}%` }}
                        />
                    </div>
                </div>
            )}

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-3">
                <StatBox
                    value={projectCount}
                    label="Projects"
                    color={employee.textColor}
                />
                <StatBox
                    value={taskCount}
                    label="Tasks"
                    color={employee.textColor}
                />
                <StatBox
                    value={inProgressTasks}
                    label="In Progress"
                    color={employee.textColor}
                />
            </div>

            {/* Skills Preview */}
            {employee.skills?.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-200/50">
                    <div className="flex flex-wrap gap-1.5">
                        {employee.skills.slice(0, 3).map((skill, i) => (
                            <span
                                key={i}
                                className={`px-2 py-0.5 rounded-full text-xs font-medium ${employee.bgLight || 'bg-gray-100'} ${employee.textColor || 'text-gray-700'} border ${employee.borderColor || 'border-gray-200'}`}
                            >
                                {skill}
                            </span>
                        ))}
                        {employee.skills.length > 3 && (
                            <span className="px-2 py-0.5 rounded-full text-xs text-gray-500">
                                +{employee.skills.length - 3}
                            </span>
                        )}
                    </div>
                </div>
            )}

            {/* Hover Arrow */}
            <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <svg className={`w-5 h-5 ${employee.textColor || 'text-gray-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </div>
        </button>
    );
}

function StatBox({ value, label, color }) {
    return (
        <div className="text-center p-2.5 bg-white/60 rounded-xl">
            <p className={`text-xl font-bold ${color || 'text-gray-900'}`}>{value}</p>
            <p className="text-[10px] text-gray-500 uppercase tracking-wide">{label}</p>
        </div>
    );
}
