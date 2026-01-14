/**
 * Task Card Component
 * 
 * @author Cerletic Automation
 */

import Link from 'next/link';
import Avatar from '@/components/ui/Avatar';
import TaskStatusBadge from './TaskStatusBadge';
import TaskPriorityBadge from './TaskPriorityBadge';

export default function TaskCard({ task }) {
    return (
        <Link
            href={`/tasks/${task.id}`}
            className="block p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
        >
            <div className="flex items-start justify-between gap-4 mb-3">
                <h3 className="font-medium text-gray-900">{task.title}</h3>
                <TaskPriorityBadge priority={task.priority} />
            </div>

            {task.description && (
                <p className="text-sm text-gray-600 line-clamp-2 mb-3">{task.description}</p>
            )}

            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div className="flex items-center gap-2">
                    <Avatar name={task.assigneeName} size="sm" />
                    <span className="text-sm text-gray-600">{task.assigneeName}</span>
                </div>
                <TaskStatusBadge status={task.status} />
            </div>

            {task.deadline && (
                <p className="text-xs text-gray-500 mt-2">Due: {task.deadline}</p>
            )}
        </Link>
    );
}
