/**
 * Workload Chart Component
 * 
 * @description Shows task distribution per employee
 * @author Cerletic Automation
 */

'use client';

import Avatar from '@/components/ui/Avatar';
import { useAppData } from '@/context/AppDataContext';

export default function WorkloadChart() {
    const { activeEmployees, getEmployeeTasks } = useAppData();

    // Calculate workload for each employee
    const workloadData = activeEmployees.map(employee => {
        const tasks = getEmployeeTasks(employee.id);
        const todo = tasks.filter(t => t.status === 'todo').length;
        const inProgress = tasks.filter(t => t.status === 'in-progress').length;
        const completed = tasks.filter(t => t.status === 'completed').length;
        const total = tasks.length;

        return {
            ...employee,
            todo,
            inProgress,
            completed,
            total,
        };
    }).sort((a, b) => b.total - a.total);

    const maxTasks = Math.max(...workloadData.map(e => e.total), 1);

    return (
        <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Employee Workload</h2>

            <div className="space-y-4">
                {workloadData.map((employee) => {
                    const barWidth = (employee.total / maxTasks) * 100;

                    return (
                        <div key={employee.id} className="flex items-center gap-4">
                            <Avatar name={employee.name} size="sm" />
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-1">
                                    <span className="text-sm font-medium text-gray-900 truncate">
                                        {employee.name}
                                    </span>
                                    <span className="text-xs text-gray-500">
                                        {employee.total} tasks
                                    </span>
                                </div>

                                {/* Stacked bar */}
                                <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                                    <div className="h-full flex" style={{ width: `${barWidth}%` }}>
                                        {employee.completed > 0 && (
                                            <div
                                                className="bg-green-500 h-full"
                                                style={{ width: `${(employee.completed / employee.total) * 100}%` }}
                                                title={`${employee.completed} completed`}
                                            />
                                        )}
                                        {employee.inProgress > 0 && (
                                            <div
                                                className="bg-yellow-500 h-full"
                                                style={{ width: `${(employee.inProgress / employee.total) * 100}%` }}
                                                title={`${employee.inProgress} in progress`}
                                            />
                                        )}
                                        {employee.todo > 0 && (
                                            <div
                                                className="bg-gray-400 h-full"
                                                style={{ width: `${(employee.todo / employee.total) * 100}%` }}
                                                title={`${employee.todo} to do`}
                                            />
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}

                {workloadData.length === 0 && (
                    <p className="text-center text-gray-500 py-4">No employees yet</p>
                )}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded bg-green-500" />
                    <span className="text-xs text-gray-500">Completed</span>
                </div>
                <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded bg-yellow-500" />
                    <span className="text-xs text-gray-500">In Progress</span>
                </div>
                <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded bg-gray-400" />
                    <span className="text-xs text-gray-500">To Do</span>
                </div>
            </div>
        </div>
    );
}
