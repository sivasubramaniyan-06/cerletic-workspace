/**
 * Founder Dashboard
 * 
 * @description Main dashboard for founders with dynamic metrics
 * @author Cerletic Automation
 */

'use client';

import MainLayout from '@/components/layout/MainLayout';
import StatsCard from '@/components/dashboard/StatsCard';
import RecentActivity from '@/components/dashboard/RecentActivity';
import TaskSummary from '@/components/dashboard/TaskSummary';
import QuickActions from '@/components/dashboard/QuickActions';
import { useAppData } from '@/context/AppDataContext';

export default function FounderDashboard() {
    const { stats, announcements } = useAppData();

    // Dynamic stats from central state
    const dashboardStats = [
        {
            title: 'Total Employees',
            value: stats.totalEmployees.toString(),
            change: 'Active members',
            icon: 'users',
            trend: 'neutral'
        },
        {
            title: 'Active Projects',
            value: stats.activeProjects.toString(),
            change: 'In progress',
            icon: 'folder',
            trend: 'neutral'
        },
        {
            title: 'Open Tasks',
            value: stats.openTasks.toString(),
            change: `${stats.completedTasks} completed`,
            icon: 'tasks',
            trend: stats.openTasks > 10 ? 'down' : 'up'
        },
        {
            title: 'Announcements',
            value: stats.totalAnnouncements.toString(),
            change: 'Company-wide',
            icon: 'megaphone',
            trend: 'neutral'
        },
    ];

    return (
        <MainLayout>
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Founder Dashboard</h1>
                <p className="text-gray-600 mt-1">
                    Welcome back! Here's what's happening with your company.
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {dashboardStats.map((stat, index) => (
                    <StatsCard key={index} {...stat} />
                ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Task Summary - 2 columns */}
                <div className="lg:col-span-2">
                    <TaskSummary />
                </div>

                {/* Quick Actions */}
                <div>
                    <QuickActions role="founder" />
                </div>
            </div>

            {/* Recent Activity */}
            <div className="mt-6">
                <RecentActivity />
            </div>
        </MainLayout>
    );
}
