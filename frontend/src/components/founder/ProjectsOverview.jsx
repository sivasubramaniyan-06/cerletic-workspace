/**
 * Projects Overview Component
 * 
 * @description Shows all projects with task progress for General Founder page
 * @author Cerletic Automation
 */

'use client';

import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import { useAppData } from '@/context/AppDataContext';

const statusConfig = {
    'active': { variant: 'success', label: 'Active' },
    'on-hold': { variant: 'warning', label: 'On Hold' },
    'completed': { variant: 'primary', label: 'Completed' },
    'cancelled': { variant: 'danger', label: 'Cancelled' },
};

export default function ProjectsOverview() {
    const { projects, getProjectTasks, getEmployee } = useAppData();

    return (
        <div className="card">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">All Projects</h2>
                <Link href="/projects" className="text-sm text-primary-600 hover:text-primary-700">
                    View all →
                </Link>
            </div>

            <div className="space-y-4">
                {projects.map((project) => {
                    const tasks = getProjectTasks(project.id);
                    const completedTasks = tasks.filter(t => t.status === 'completed').length;
                    const progress = tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;
                    const owner = getEmployee(project.ownerId);
                    const status = statusConfig[project.status] || statusConfig.active;

                    return (
                        <Link
                            key={project.id}
                            href={`/projects/${project.id}`}
                            className="block p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                            <div className="flex items-start justify-between mb-2">
                                <div>
                                    <h3 className="font-medium text-gray-900">{project.name}</h3>
                                    <p className="text-sm text-gray-500">Owner: {owner?.name || 'Unassigned'}</p>
                                </div>
                                <Badge variant={status.variant} size="sm">{status.label}</Badge>
                            </div>

                            {/* Progress Bar */}
                            <div className="mt-3">
                                <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                                    <span>{completedTasks} / {tasks.length} tasks</span>
                                    <span>{progress}%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div
                                        className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                                        style={{ width: `${progress}%` }}
                                    />
                                </div>
                            </div>
                        </Link>
                    );
                })}

                {projects.length === 0 && (
                    <p className="text-center text-gray-500 py-4">No projects yet</p>
                )}
            </div>
        </div>
    );
}
