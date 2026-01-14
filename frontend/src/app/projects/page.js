/**
 * Projects List Page
 * 
 * @description List all projects (founder access)
 * @author Cerletic Automation
 */

'use client';

import { useState } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import ProjectList from '@/components/projects/ProjectList';
import Button from '@/components/ui/Button';
import { useRouter } from 'next/navigation';

export default function ProjectsPage() {
    const router = useRouter();
    const [filter, setFilter] = useState('all');

    return (
        <MainLayout>
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
                    <p className="text-gray-600 mt-1">
                        Manage and track all company projects
                    </p>
                </div>
                <Button
                    variant="primary"
                    onClick={() => router.push('/projects/new')}
                    className="mt-4 sm:mt-0"
                >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    New Project
                </Button>
            </div>

            {/* Filters */}
            <div className="flex gap-2 mb-6">
                {['all', 'active', 'on-hold', 'completed'].map((status) => (
                    <button
                        key={status}
                        onClick={() => setFilter(status)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors
              ${filter === status
                                ? 'bg-primary-600 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                    >
                        {status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
                    </button>
                ))}
            </div>

            {/* Project List */}
            <ProjectList filter={filter} />
        </MainLayout>
    );
}
