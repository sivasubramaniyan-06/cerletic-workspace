/**
 * Project Detail Page
 * 
 * @description View single project with tasks from central state
 * @author Cerletic Automation
 */

'use client';

import { useParams, useRouter } from 'next/navigation';
import MainLayout from '@/components/layout/MainLayout';
import ProjectStatus from '@/components/projects/ProjectStatus';
import TaskList from '@/components/tasks/TaskList';
import Avatar from '@/components/ui/Avatar';
import Button from '@/components/ui/Button';
import { useAppData } from '@/context/AppDataContext';

export default function ProjectDetailPage() {
    const params = useParams();
    const router = useRouter();
    const { projects, getEmployee, getProjectTasks } = useAppData();

    const projectId = parseInt(params.id);
    const project = projects.find(p => p.id === projectId);

    if (!project) {
        return (
            <MainLayout>
                <div className="text-center py-12">
                    <h1 className="text-2xl font-bold text-gray-900">Project not found</h1>
                    <Button variant="primary" onClick={() => router.push('/projects')} className="mt-4">
                        Back to Projects
                    </Button>
                </div>
            </MainLayout>
        );
    }

    const owner = getEmployee(project.ownerId);
    const members = project.members?.map(id => getEmployee(id)).filter(Boolean) || [];
    const tasks = getProjectTasks(project.id);
    const completedTasks = tasks.filter(t => t.status === 'completed').length;
    const progress = tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;

    return (
        <MainLayout>
            {/* Project Header */}
            <div className="mb-8">
                <div className="flex items-start justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">{project.name}</h1>
                        <p className="text-gray-600 mt-1">{project.description}</p>
                    </div>
                    <ProjectStatus status={project.status} />
                </div>

                {/* Project Meta */}
                <div className="flex flex-wrap gap-6 mt-4 text-sm text-gray-600">
                    <div>
                        <span className="font-medium">Owner:</span> {owner?.name || 'Unassigned'}
                    </div>
                    <div>
                        <span className="font-medium">Start:</span> {project.startDate || 'Not set'}
                    </div>
                    <div>
                        <span className="font-medium">End:</span> {project.endDate || 'Not set'}
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-4">
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
                        <span>Progress</span>
                        <span>{completedTasks} / {tasks.length} tasks ({progress}%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                            className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>
            </div>

            {/* Team Members */}
            {members.length > 0 && (
                <div className="card mb-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Team Members</h2>
                    <div className="flex flex-wrap gap-4">
                        {members.map((member) => (
                            <div key={member.id} className="flex items-center gap-2">
                                <Avatar name={member.name} size="sm" />
                                <div>
                                    <p className="text-sm font-medium text-gray-900">{member.name}</p>
                                    <p className="text-xs text-gray-500">{member.department}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Project Tasks */}
            <div className="card">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Tasks</h2>
                <TaskList projectId={projectId} />
            </div>
        </MainLayout>
    );
}
