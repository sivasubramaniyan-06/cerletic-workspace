/**
 * Task Summary Component
 * 
 * @description Dashboard task overview widget with real data
 * @author Cerletic Automation
 */

'use client';

import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import { useAppData } from '@/context/AppDataContext';

const statusBadge = {
    'todo': { variant: 'gray', label: 'To Do' },
    'in-progress': { variant: 'warning', label: 'In Progress' },
    'completed': { variant: 'success', label: 'Completed' },
};

const priorityBadge = {
    'low': { variant: 'gray', label: 'Low' },
    'medium': { variant: 'primary', label: 'Medium' },
    'high': { variant: 'danger', label: 'High' },
    'urgent': { variant: 'danger', label: 'Urgent' },
};

export default function TaskSummary({ employeeView = false, employeeId = null }) {
    const { tasks, getEmployeeTasks, getEmployee } = useAppData();

    // Get tasks based on view type
    const displayTasks = employeeView && employeeId
        ? getEmployeeTasks(employeeId)
        : tasks;

    // Show only first 5 tasks, prioritize non-completed
    const sortedTasks = [...displayTasks]
        .sort((a, b) => {
            // Sort by status (todo/in-progress first, then completed)
            if (a.status === 'completed' && b.status !== 'completed') return 1;
            if (a.status !== 'completed' && b.status === 'completed') return -1;
            // Then by priority
            const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 };
            return (priorityOrder[a.priority] || 2) - (priorityOrder[b.priority] || 2);
        })
        .slice(0, 5);

    return (
        <div className="card">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">
                    {employeeView ? 'My Tasks' : 'Recent Tasks'}
                </h2>
                <Link
                    href="/tasks"
                    className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                    View all
                </Link>
            </div>

            {sortedTasks.length === 0 ? (
                <p className="text-center text-gray-500 py-4">No tasks yet</p>
            ) : (
                <div className="space-y-3">
                    {sortedTasks.map((task) => {
                        const assignee = getEmployee(task.assigneeId);
                        return (
                            <Link
                                key={task.id}
                                href={`/tasks/${task.id}`}
                                className="block p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1 min-w-0">
                                        <p className="font-medium text-gray-900 truncate">{task.title}</p>
                                        <div className="flex items-center gap-2 mt-1">
                                            {!employeeView && assignee && (
                                                <span className="text-sm text-gray-500">{assignee.name}</span>
                                            )}
                                            {task.deadline && (
                                                <span className="text-sm text-gray-500">Due: {task.deadline}</span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Badge variant={priorityBadge[task.priority]?.variant || 'gray'} size="sm">
                                            {priorityBadge[task.priority]?.label || task.priority}
                                        </Badge>
                                        <Badge variant={statusBadge[task.status]?.variant || 'gray'} size="sm">
                                            {statusBadge[task.status]?.label || task.status}
                                        </Badge>
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
