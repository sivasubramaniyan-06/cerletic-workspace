/**
 * Project Form Component
 * 
 * @description Form for creating/editing projects with member assignment
 * @author Cerletic Automation
 */

'use client';

import { useState } from 'react';
import Input, { Textarea } from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import Avatar from '@/components/ui/Avatar';
import { useAppData } from '@/context/AppDataContext';

export default function ProjectForm({ onSubmit, loading, initialData = {} }) {
    const { activeEmployees } = useAppData();

    const [formData, setFormData] = useState({
        name: initialData.name || '',
        description: initialData.description || '',
        status: initialData.status || 'active',
        ownerId: initialData.ownerId || '',
        members: initialData.members || [],
        startDate: initialData.startDate || '',
        endDate: initialData.endDate || '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleMemberToggle = (employeeId) => {
        setFormData(prev => ({
            ...prev,
            members: prev.members.includes(employeeId)
                ? prev.members.filter(id => id !== employeeId)
                : [...prev.members, employeeId]
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({
            ...formData,
            ownerId: parseInt(formData.ownerId) || null,
        });
    };

    // Build employee options for owner dropdown
    const employeeOptions = activeEmployees.map(emp => ({
        value: emp.id.toString(),
        label: `${emp.name} (${emp.department})`,
    }));

    const statuses = [
        { value: 'active', label: 'Active' },
        { value: 'on-hold', label: 'On Hold' },
        { value: 'completed', label: 'Completed' },
    ];

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <Input
                label="Project Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter project name"
                required
            />

            <Textarea
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the project..."
                rows={4}
            />

            <div className="grid grid-cols-2 gap-4">
                <Select
                    label="Owner"
                    name="ownerId"
                    value={formData.ownerId.toString()}
                    onChange={handleChange}
                    options={employeeOptions}
                    placeholder="Select owner"
                />

                <Select
                    label="Status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    options={statuses}
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <Input
                    label="Start Date"
                    name="startDate"
                    type="date"
                    value={formData.startDate}
                    onChange={handleChange}
                />

                <Input
                    label="End Date"
                    name="endDate"
                    type="date"
                    value={formData.endDate}
                    onChange={handleChange}
                />
            </div>

            {/* Team Members Selection */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Team Members
                </label>
                <p className="text-xs text-gray-500 mb-3">
                    Select employees who will work on this project
                </p>
                <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto p-2 bg-gray-50 rounded-lg">
                    {activeEmployees.map((employee) => {
                        const isSelected = formData.members.includes(employee.id);
                        return (
                            <button
                                key={employee.id}
                                type="button"
                                onClick={() => handleMemberToggle(employee.id)}
                                className={`flex items-center gap-2 p-2 rounded-lg text-left transition-colors ${isSelected
                                        ? 'bg-primary-100 border-2 border-primary-500'
                                        : 'bg-white border-2 border-transparent hover:bg-gray-100'
                                    }`}
                            >
                                <Avatar name={employee.name} size="sm" />
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-gray-900 truncate">{employee.name}</p>
                                    <p className="text-xs text-gray-500">{employee.department}</p>
                                </div>
                                {isSelected && (
                                    <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                )}
                            </button>
                        );
                    })}
                </div>
                {formData.members.length > 0 && (
                    <p className="text-sm text-gray-600 mt-2">
                        {formData.members.length} member{formData.members.length !== 1 ? 's' : ''} selected
                    </p>
                )}
            </div>

            <div className="flex justify-end gap-3 pt-4">
                <Button type="button" variant="secondary" onClick={() => window.history.back()}>
                    Cancel
                </Button>
                <Button type="submit" variant="primary" loading={loading}>
                    {initialData.id ? 'Update Project' : 'Create Project'}
                </Button>
            </div>
        </form>
    );
}
