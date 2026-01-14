/**
 * Home Page
 * 
 * @description Landing page with role selection (redirects to appropriate dashboard)
 * @author Cerletic Automation
 */

'use client';

import { useRouter } from 'next/navigation';
import { useUser } from '@/context/UserContext';

export default function HomePage() {
    const router = useRouter();
    const { setUserRole, setCurrentUser } = useUser();

    /**
     * Handle role selection
     */
    const handleRoleSelect = (role, userId) => {
        setUserRole(role);
        setCurrentUser({ id: userId, role });

        // Redirect to appropriate dashboard
        if (role === 'founder') {
            router.push('/dashboard/founder');
        } else {
            router.push('/dashboard/employee');
        }
    };

    return (
        <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-primary-900">
            {/* Background pattern */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />

            <div className="relative z-10 w-full max-w-4xl mx-auto px-6">
                {/* Logo & Title */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-600 rounded-2xl mb-6 shadow-glow">
                        <span className="text-3xl font-bold text-white">C</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Cerletic <span className="text-gradient">Workspace</span>
                    </h1>
                    <p className="text-gray-400 text-lg max-w-md mx-auto">
                        Internal company management portal for Cerletic Automation
                    </p>
                </div>

                {/* Role Selection Cards */}
                <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                    {/* Founder Card */}
                    <button
                        onClick={() => handleRoleSelect('founder', 1)}
                        className="group relative bg-white/10 backdrop-blur-md rounded-2xl p-8 text-left
                       border border-white/20 hover:border-primary-500/50
                       transition-all duration-300 hover:scale-105 hover:shadow-glow"
                    >
                        <div className="absolute top-4 right-4">
                            <span className="badge-primary">Full Access</span>
                        </div>
                        <div className="w-14 h-14 bg-primary-600/20 rounded-xl flex items-center justify-center mb-4
                            group-hover:bg-primary-600/30 transition-colors">
                            <svg className="w-7 h-7 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                            </svg>
                        </div>
                        <h2 className="text-xl font-semibold text-white mb-2">Founder</h2>
                        <p className="text-gray-400 text-sm">
                            Manage projects, assign tasks, view all employees, and post announcements.
                        </p>
                    </button>

                    {/* Employee Card */}
                    <button
                        onClick={() => handleRoleSelect('employee', 2)}
                        className="group relative bg-white/10 backdrop-blur-md rounded-2xl p-8 text-left
                       border border-white/20 hover:border-accent-500/50
                       transition-all duration-300 hover:scale-105"
                    >
                        <div className="absolute top-4 right-4">
                            <span className="badge bg-accent-100/20 text-accent-300">Limited Access</span>
                        </div>
                        <div className="w-14 h-14 bg-accent-600/20 rounded-xl flex items-center justify-center mb-4
                            group-hover:bg-accent-600/30 transition-colors">
                            <svg className="w-7 h-7 text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </div>
                        <h2 className="text-xl font-semibold text-white mb-2">Employee</h2>
                        <p className="text-gray-400 text-sm">
                            View assigned tasks, update status, and read company announcements.
                        </p>
                    </button>
                </div>

                {/* Footer Note */}
                <p className="text-center text-gray-500 text-sm mt-12">
                    Select a role to continue. No authentication required in development mode.
                </p>
            </div>
        </main>
    );
}
