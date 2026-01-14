/**
 * Task List Component
 * 
 * @description Grid of task cards from central state
 * @author Cerletic Automation
 */

'use client';

import TaskCard from './TaskCard';
import { useAppData } from '@/context/AppDataContext';

export default function TaskList({ filter = 'all', projectId = null }) {
    const { tasks, getEmployee } = useAppData();

    // Filter tasks
    let filteredTasks = tasks;

    if (projectId) {
        filteredTasks = filteredTasks.filter(t => t.projectId === parseInt(projectId));
    }

    if (filter !== 'all') {
        filteredTasks = filteredTasks.filter(t => t.status === filter);
    }

    // Enrich tasks with assignee name
    const enrichedTasks = filteredTasks.map(task => ({
        ...task,
        assigneeName: getEmployee(task.assigneeId)?.name || 'Unassigned',
    }));

    if (enrichedTasks.length === 0) {
        return (
            <div className="text-center py-12 bg-white rounded-xl">
                <p className="text-gray-500">No tasks found.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {enrichedTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
            ))}
        </div>
    );
}
