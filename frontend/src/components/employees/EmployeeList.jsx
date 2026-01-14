/**
 * Employee List Component
 * 
 * @description Grid of employee cards with CRUD actions
 * @author Cerletic Automation
 */

'use client';

import { useState } from 'react';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { useAppData } from '@/context/AppDataContext';
import { useToast } from '@/components/ui/Toast';

export default function EmployeeList({ onEdit }) {
    const { employees, toggleEmployeeStatus, getEmployeeTasks } = useAppData();
    const toast = useToast();
    const [filter, setFilter] = useState('all');

    const filteredEmployees = employees.filter(emp => {
        if (filter === 'all') return true;
        if (filter === 'active') return emp.status === 'active';
        if (filter === 'inactive') return emp.status === 'inactive';
        if (filter === 'founders') return emp.role === 'founder';
        return true;
    });

    const handleToggleStatus = (employee) => {
        toggleEmployeeStatus(employee.id);
        const newStatus = employee.status === 'active' ? 'deactivated' : 'activated';
        toast.success(`${employee.name} has been ${newStatus}`);
    };

    return (
        <div>
            {/* Filters */}
            <div className="flex gap-2 mb-6">
                {['all', 'active', 'inactive', 'founders'].map((status) => (
                    <button
                        key={status}
                        onClick={() => setFilter(status)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors
              ${filter === status
                                ? 'bg-primary-600 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                    >
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                    </button>
                ))}
            </div>

            {/* Employee Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEmployees.map((employee) => {
                    const taskCount = getEmployeeTasks(employee.id).length;
                    const isActive = employee.status === 'active';

                    return (
                        <div
                            key={employee.id}
                            className={`card ${!isActive ? 'opacity-60' : ''}`}
                        >
                            <div className="flex items-start gap-4">
                                <Avatar name={employee.name} size="lg" />
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <h3 className="font-semibold text-gray-900">{employee.name}</h3>
                                        {employee.role === 'founder' && (
                                            <Badge variant="primary" size="sm">Founder</Badge>
                                        )}
                                        {!isActive && (
                                            <Badge variant="gray" size="sm">Inactive</Badge>
                                        )}
                                    </div>
                                    <p className="text-sm text-gray-600 truncate">{employee.email}</p>
                                    <p className="text-sm text-gray-500">{employee.department}</p>
                                    <p className="text-xs text-gray-400 mt-1">{taskCount} active tasks</p>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => onEdit(employee)}
                                    className="flex-1"
                                >
                                    Edit
                                </Button>
                                <Button
                                    variant={isActive ? 'secondary' : 'primary'}
                                    size="sm"
                                    onClick={() => handleToggleStatus(employee)}
                                    className="flex-1"
                                >
                                    {isActive ? 'Deactivate' : 'Activate'}
                                </Button>
                            </div>
                        </div>
                    );
                })}
            </div>

            {filteredEmployees.length === 0 && (
                <div className="text-center py-12 bg-white rounded-xl">
                    <p className="text-gray-500">No employees found.</p>
                </div>
            )}
        </div>
    );
}
