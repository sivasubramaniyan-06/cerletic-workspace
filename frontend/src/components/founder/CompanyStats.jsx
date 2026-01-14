/**
 * Company Stats Component
 * 
 * @description Overview metrics for the General Founder page
 * @author Cerletic Automation
 */

'use client';

import { useAppData } from '@/context/AppDataContext';

export default function CompanyStats() {
    const { stats, employees, projects, tasks } = useAppData();

    const metrics = [
        {
            title: 'Total Employees',
            value: stats.totalEmployees,
            subtext: `${employees.filter(e => e.role === 'founder').length} founders`,
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
            ),
            color: 'bg-blue-100 text-blue-600',
        },
        {
            title: 'Active Projects',
            value: stats.activeProjects,
            subtext: `${projects.filter(p => p.status === 'completed').length} completed`,
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                </svg>
            ),
            color: 'bg-green-100 text-green-600',
        },
        {
            title: 'Open Tasks',
            value: stats.openTasks,
            subtext: `${tasks.filter(t => t.status === 'in-progress').length} in progress`,
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
            ),
            color: 'bg-purple-100 text-purple-600',
        },
        {
            title: 'Completed Tasks',
            value: stats.completedTasks,
            subtext: `${Math.round((stats.completedTasks / (stats.openTasks + stats.completedTasks)) * 100) || 0}% completion rate`,
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            color: 'bg-emerald-100 text-emerald-600',
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {metrics.map((metric, index) => (
                <div key={index} className="card">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-500">{metric.title}</p>
                            <p className="text-3xl font-bold text-gray-900 mt-1">{metric.value}</p>
                            <p className="text-sm text-gray-500 mt-1">{metric.subtext}</p>
                        </div>
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${metric.color}`}>
                            {metric.icon}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
