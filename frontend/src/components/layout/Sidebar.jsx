/**
 * Sidebar Component
 * 
 * @description Navigation sidebar with role-based menu
 * @author Cerletic Automation
 */

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { clsx } from 'clsx';
import { useUser } from '@/context/UserContext';

/**
 * Navigation items configuration
 */
const navigationItems = [
    {
        name: 'Dashboard',
        href: '/dashboard',
        icon: 'home',
        roles: ['founder', 'employee']
    },
    {
        name: 'Company Hub',
        href: '/company-hub',
        icon: 'hub',
        roles: ['founder', 'employee']
    },
    {
        name: 'General Overview',
        href: '/founder/general',
        icon: 'chart',
        roles: ['founder']
    },
    {
        name: 'Projects',
        href: '/projects',
        icon: 'folder',
        roles: ['founder', 'employee']
    },
    {
        name: 'Tasks',
        href: '/tasks',
        icon: 'tasks',
        roles: ['founder', 'employee']
    },
    {
        name: 'Employees',
        href: '/employees',
        icon: 'users',
        roles: ['founder']
    },
    {
        name: 'Announcements',
        href: '/announcements',
        icon: 'megaphone',
        roles: ['founder', 'employee']
    },
    {
        name: 'Company',
        href: '/company',
        icon: 'building',
        roles: ['founder', 'employee']
    },
    {
        name: 'My Profile',
        href: '/profile',
        icon: 'profile',
        roles: ['founder', 'employee']
    },
];

/**
 * Icon components
 */
const icons = {
    home: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    ),
    chart: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    ),
    folder: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
    ),
    tasks: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    ),
    users: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    ),
    megaphone: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
    ),
    building: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    ),
    profile: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    ),
    hub: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4M12 3v2m6.364 1.636l-1.414 1.414M21 12h-2M17.95 17.95l-1.414-1.414" />
    ),
};

/**
 * Sidebar component
 */
export default function Sidebar() {
    const pathname = usePathname();
    const { userRole } = useUser();

    // Filter nav items by role
    const filteredNav = navigationItems.filter(
        item => item.roles.includes(userRole)
    );

    return (
        <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-gray-900 border-r border-gray-800">
            {/* Logo */}
            <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-800">
                <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
                    <span className="text-xl font-bold text-white">C</span>
                </div>
                <div>
                    <h1 className="text-lg font-semibold text-white">Cerletic</h1>
                    <p className="text-xs text-gray-400">Workspace</p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="p-4 space-y-1">
                {filteredNav.map((item) => {
                    const isActive = pathname.startsWith(item.href);

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={clsx(
                                'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
                                isActive
                                    ? 'bg-primary-600 text-white'
                                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                            )}
                        >
                            <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                {icons[item.icon]}
                            </svg>
                            <span className="font-medium">{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            {/* Role Badge */}
            <div className="absolute bottom-4 left-4 right-4">
                <div className="px-4 py-3 bg-gray-800 rounded-lg">
                    <p className="text-xs text-gray-400 mb-1">Logged in as</p>
                    <p className="text-sm font-medium text-white capitalize">{userRole}</p>
                </div>
            </div>
        </aside>
    );
}
