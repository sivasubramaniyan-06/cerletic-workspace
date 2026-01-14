/**
 * Employee Dashboard
 * 
 * @description Personal dashboard for employees with their assigned data
 * @author Cerletic Automation
 */

'use client';

import MainLayout from '@/components/layout/MainLayout';
import StatsCard from '@/components/dashboard/StatsCard';
import TaskSummary from '@/components/dashboard/TaskSummary';
import QuickActions from '@/components/dashboard/QuickActions';
import { useAppData } from '@/context/AppDataContext';
import { useUser } from '@/context/UserContext';

export default function EmployeeDashboard() {
    const { getEmployeeTasks, getEmployeeProjects } = useAppData();
    const { currentUser } = useUser();

    // Get employee ID (hardcoded to 2 for demo - John Developer)
    const employeeId = currentUser?.id || 2;

    // Get employee's tasks and projects
    const myTasks = getEmployeeTasks(employeeId);
    const myProjects = getEmployeeProjects(employeeId);

    const todoTasks = myTasks.filter(t => t.status === 'todo').length;
    const inProgressTasks = myTasks.filter(t => t.status === 'in-progress').length;
    const completedTasks = myTasks.filter(t => t.status === 'completed').length;

    // Check for tasks due soon (within 7 days)
    const today = new Date();
    const dueSoonTasks = myTasks.filter(t => {
        if (!t.deadline || t.status === 'completed') return false;
        const deadline = new Date(t.deadline);
        const daysUntil = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));
        return daysUntil <= 7 && daysUntil >= 0;
    }).length;

    const stats = [
        {
            title: 'My Tasks',
            value: myTasks.length.toString(),
            change: `${inProgressTasks} in progress`,
            icon: 'tasks',
            trend: 'neutral'
        },
        {
            title: 'Completed',
            value: completedTasks.toString(),
            change: 'This month',
            icon: 'check',
            trend: 'up'
        },
        {
            title: 'Due Soon',
            value: dueSoonTasks.toString(),
            change: 'Next 7 days',
            icon: 'clock',
            trend: dueSoonTasks > 3 ? 'down' : 'neutral'
        },
    ];

    return (
        <MainLayout>
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">My Dashboard</h1>
                <p className="text-gray-600 mt-1">
                    Here's your personal task overview and updates.
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {stats.map((stat, index) => (
                    <StatsCard key={index} {...stat} />
                ))}
            </div>

            {/* My Projects */}
            {myProjects.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">My Projects</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {myProjects.map((project) => (
                            <div key={project.id} className="card">
                                <h3 className="font-medium text-gray-900">{project.name}</h3>
                                <p className="text-sm text-gray-500 mt-1 capitalize">{project.status}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Task Summary - 2 columns */}
                <div className="lg:col-span-2">
                    <TaskSummary employeeView employeeId={employeeId} />
                </div>

                {/* Quick Actions */}
                <div>
                    <QuickActions role="employee" />
                </div>
            </div>
        </MainLayout>
    );
}
