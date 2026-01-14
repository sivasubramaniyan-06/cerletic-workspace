/**
 * Task Detail Page
 * 
 * @description View and update single task with central state
 * @author Cerletic Automation
 */

'use client';

import { useParams, useRouter } from 'next/navigation';
import MainLayout from '@/components/layout/MainLayout';
import TaskStatusBadge from '@/components/tasks/TaskStatusBadge';
import TaskPriorityBadge from '@/components/tasks/TaskPriorityBadge';
import Button from '@/components/ui/Button';
import { useAppData } from '@/context/AppDataContext';
import { useToast } from '@/components/ui/Toast';

export default function TaskDetailPage() {
    const params = useParams();
    const router = useRouter();
    const { tasks, projects, getEmployee, updateTaskStatus } = useAppData();
    const toast = useToast();

    const taskId = parseInt(params.id);
    const task = tasks.find(t => t.id === taskId);

    if (!task) {
        return (
            <MainLayout>
                <div className="text-center py-12">
                    <h1 className="text-2xl font-bold text-gray-900">Task not found</h1>
                    <Button variant="primary" onClick={() => router.push('/tasks')} className="mt-4">
                        Back to Tasks
                    </Button>
                </div>
            </MainLayout>
        );
    }

    const project = projects.find(p => p.id === task.projectId);
    const assignee = getEmployee(task.assigneeId);

    const handleStatusChange = (newStatus) => {
        updateTaskStatus(task.id, newStatus);
        toast.success(`Task status updated to "${newStatus}"`);
    };

    return (
        <MainLayout>
            {/* Task Header */}
            <div className="mb-8">
                <div className="flex items-start justify-between">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <TaskStatusBadge status={task.status} />
                            <TaskPriorityBadge priority={task.priority} />
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900">{task.title}</h1>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content */}
                <div className="lg:col-span-2">
                    <div className="card">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">Description</h2>
                        <p className="text-gray-600">{task.description || 'No description provided.'}</p>
                    </div>

                    {/* Status Update */}
                    <div className="card mt-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">Update Status</h2>
                        <div className="flex flex-wrap gap-3">
                            {['todo', 'in-progress', 'completed'].map((status) => (
                                <Button
                                    key={status}
                                    variant={task.status === status ? 'primary' : 'secondary'}
                                    onClick={() => handleStatusChange(status)}
                                    size="sm"
                                >
                                    {status === 'todo' ? 'To Do' :
                                        status === 'in-progress' ? 'In Progress' : 'Completed'}
                                </Button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div>
                    <div className="card">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">Details</h2>
                        <dl className="space-y-4">
                            <div>
                                <dt className="text-sm text-gray-500">Project</dt>
                                <dd className="text-sm font-medium text-gray-900">{project?.name || 'No project'}</dd>
                            </div>
                            <div>
                                <dt className="text-sm text-gray-500">Assignee</dt>
                                <dd className="text-sm font-medium text-gray-900">{assignee?.name || 'Unassigned'}</dd>
                            </div>
                            <div>
                                <dt className="text-sm text-gray-500">Deadline</dt>
                                <dd className="text-sm font-medium text-gray-900">{task.deadline || 'No deadline'}</dd>
                            </div>
                            <div>
                                <dt className="text-sm text-gray-500">Created</dt>
                                <dd className="text-sm font-medium text-gray-900">{task.createdAt}</dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
