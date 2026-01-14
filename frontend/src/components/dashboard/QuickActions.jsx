/**
 * Quick Actions Component
 * 
 * @description Dashboard quick action buttons
 * @author Cerletic Automation
 */

'use client';

import Link from 'next/link';

const founderActions = [
    { label: 'Create Project', href: '/projects/new', icon: 'folder-plus' },
    { label: 'Assign Task', href: '/tasks/new', icon: 'task-plus' },
    { label: 'Post Announcement', href: '/announcements/new', icon: 'megaphone' },
    { label: 'View Employees', href: '/employees', icon: 'users' },
];

const employeeActions = [
    { label: 'My Tasks', href: '/tasks', icon: 'tasks' },
    { label: 'View Projects', href: '/projects', icon: 'folder' },
    { label: 'Announcements', href: '/announcements', icon: 'megaphone' },
    { label: 'Company Info', href: '/company', icon: 'building' },
];

const icons = {
    'folder-plus': (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
    ),
    'task-plus': (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
    ),
    'megaphone': (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
    ),
    'users': (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    ),
    'tasks': (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    ),
    'folder': (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
    ),
    'building': (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    ),
};

export default function QuickActions({ role }) {
    const actions = role === 'founder' ? founderActions : employeeActions;

    return (
        <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-2">
                {actions.map((action) => (
                    <Link
                        key={action.href}
                        href={action.href}
                        className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg 
                       hover:bg-primary-50 hover:text-primary-600 transition-colors group"
                    >
                        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center 
                            shadow-sm group-hover:bg-primary-100 transition-colors">
                            <svg className="w-5 h-5 text-gray-600 group-hover:text-primary-600"
                                fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {icons[action.icon]}
                            </svg>
                        </div>
                        <span className="font-medium">{action.label}</span>
                    </Link>
                ))}
            </div>
        </div>
    );
}
