/**
 * Header Component
 * 
 * @description Top navigation header
 * @author Cerletic Automation
 */

'use client';

import { useRouter } from 'next/navigation';
import { useUser } from '@/context/UserContext';
import Avatar from '@/components/ui/Avatar';

/**
 * Header component
 */
export default function Header() {
    const router = useRouter();
    const { userRole, clearUser } = useUser();

    const handleLogout = () => {
        clearUser();
        router.push('/');
    };

    return (
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-gray-200">
            <div className="h-full px-6 flex items-center justify-between">
                {/* Search (placeholder) */}
                <div className="flex-1 max-w-xl">
                    <div className="relative">
                        <svg
                            className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input
                            type="search"
                            placeholder="Search..."
                            className="w-full pl-10 pr-4 py-2 bg-gray-50 border-0 rounded-lg 
                         focus:ring-2 focus:ring-primary-500 focus:bg-white
                         transition-colors"
                        />
                    </div>
                </div>

                {/* Right side */}
                <div className="flex items-center gap-4 ml-4">
                    {/* Notifications (placeholder) */}
                    <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                        </svg>
                    </button>

                    {/* User Menu */}
                    <div className="flex items-center gap-3">
                        <Avatar
                            name={userRole === 'founder' ? 'Alex Cerletic' : 'John Developer'}
                            size="sm"
                        />
                        <div className="hidden sm:block">
                            <p className="text-sm font-medium text-gray-900">
                                {userRole === 'founder' ? 'Alex Cerletic' : 'John Developer'}
                            </p>
                            <p className="text-xs text-gray-500 capitalize">{userRole}</p>
                        </div>
                    </div>

                    {/* Logout */}
                    <button
                        onClick={handleLogout}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Switch Role"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                    </button>
                </div>
            </div>
        </header>
    );
}
