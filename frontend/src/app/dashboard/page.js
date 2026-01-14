/**
 * Dashboard Router
 * 
 * @description Redirects to appropriate dashboard based on role
 * @author Cerletic Automation
 */

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/context/UserContext';

export default function DashboardPage() {
    const router = useRouter();
    const { userRole } = useUser();

    useEffect(() => {
        // Redirect based on role
        if (userRole === 'founder') {
            router.replace('/dashboard/founder');
        } else if (userRole === 'employee') {
            router.replace('/dashboard/employee');
        } else {
            // No role set, redirect to home
            router.replace('/');
        }
    }, [userRole, router]);

    // Loading state while redirecting
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4" />
                <p className="text-gray-600">Redirecting to dashboard...</p>
            </div>
        </div>
    );
}
