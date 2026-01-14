/**
 * Tasks List Page
 * 
 * @description List all tasks with filters
 * @author Cerletic Automation
 */

'use client';

import { useState } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import TaskList from '@/components/tasks/TaskList';
import Button from '@/components/ui/Button';
import { useRouter } from 'next/navigation';
import { useUser } from '@/context/UserContext';

export default function TasksPage() {
    const router = useRouter();
    const { userRole } = useUser();
    const [filter, setFilter] = useState('all');

    return (
        <MainLayout>
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Tasks</h1>
                    <p className="text-gray-600 mt-1">
                        {userRole === 'founder' ? 'Manage all tasks' : 'View your assigned tasks'}
                    </p>
                </div>
                {userRole === 'founder' && (
                    <Button
                        variant="primary"
                        onClick={() => router.push('/tasks/new')}
                        className="mt-4 sm:mt-0"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        New Task
                    </Button>
                )}
            </div>

            {/* Status Filters */}
            <div className="flex gap-2 mb-6">
                {['all', 'todo', 'in-progress', 'completed'].map((status) => (
                    <button
                        key={status}
                        onClick={() => setFilter(status)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors
              ${filter === status
                                ? 'bg-primary-600 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                    >
                        {status === 'all' ? 'All' :
                            status === 'todo' ? 'To Do' :
                                status === 'in-progress' ? 'In Progress' : 'Completed'}
                    </button>
                ))}
            </div>

            {/* Task List */}
            <TaskList filter={filter} />
        </MainLayout>
    );
}
