/**
 * Employee Profile Component
 * 
 * @author Cerletic Automation
 */

'use client';

import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';

export default function EmployeeProfile({ employeeId }) {
    // Sample employee data
    const employee = {
        id: employeeId,
        name: 'John Developer',
        email: 'john.dev@cerletic.com',
        role: 'employee',
        department: 'Engineering',
        stats: {
            tasks: { todo: 2, 'in-progress': 3, completed: 12 },
            projectsOwned: 2
        }
    };

    return (
        <div>
            {/* Profile Header */}
            <div className="card mb-6">
                <div className="flex items-center gap-6">
                    <Avatar name={employee.name} size="xl" />
                    <div>
                        <div className="flex items-center gap-3">
                            <h1 className="text-2xl font-bold text-gray-900">{employee.name}</h1>
                            {employee.role === 'founder' && (
                                <Badge variant="primary">Founder</Badge>
                            )}
                        </div>
                        <p className="text-gray-600">{employee.email}</p>
                        <p className="text-gray-500">{employee.department}</p>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="card text-center">
                    <p className="text-3xl font-bold text-gray-900">{employee.stats.tasks.todo}</p>
                    <p className="text-sm text-gray-500">To Do</p>
                </div>
                <div className="card text-center">
                    <p className="text-3xl font-bold text-yellow-600">{employee.stats.tasks['in-progress']}</p>
                    <p className="text-sm text-gray-500">In Progress</p>
                </div>
                <div className="card text-center">
                    <p className="text-3xl font-bold text-green-600">{employee.stats.tasks.completed}</p>
                    <p className="text-sm text-gray-500">Completed</p>
                </div>
                <div className="card text-center">
                    <p className="text-3xl font-bold text-primary-600">{employee.stats.projectsOwned}</p>
                    <p className="text-sm text-gray-500">Projects Owned</p>
                </div>
            </div>
        </div>
    );
}
