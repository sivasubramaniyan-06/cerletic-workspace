/**
 * Task Form Component
 * 
 * @description Form for creating/editing tasks with employee assignment
 * @author Cerletic Automation
 */

'use client';

import { useState } from 'react';
import Input, { Textarea } from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import { useAppData } from '@/context/AppDataContext';

export default function TaskForm({ onSubmit, loading, initialData = {} }) {
    const { activeEmployees, projects } = useAppData();

    const [formData, setFormData] = useState({
        title: initialData.title || '',
        description: initialData.description || '',
        status: initialData.status || 'todo',
        priority: initialData.priority || 'medium',
        projectId: initialData.projectId || '',
        assigneeId: initialData.assigneeId || '',
        deadline: initialData.deadline || '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({
            ...formData,
            projectId: parseInt(formData.projectId) || null,
            assigneeId: parseInt(formData.assigneeId) || null,
        });
    };

    // Build options from central state
    const employeeOptions = activeEmployees.map(emp => ({
        value: emp.id.toString(),
        label: `${emp.name} (${emp.department})`,
    }));

    const projectOptions = projects
        .filter(p => p.status === 'active')
        .map(proj => ({
            value: proj.id.toString(),
            label: proj.name,
        }));

    const priorities = [
        { value: 'low', label: 'Low' },
        { value: 'medium', label: 'Medium' },
        { value: 'high', label: 'High' },
        { value: 'urgent', label: 'Urgent' },
    ];

    const statuses = [
        { value: 'todo', label: 'To Do' },
        { value: 'in-progress', label: 'In Progress' },
        { value: 'completed', label: 'Completed' },
    ];

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <Input
                label="Task Title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter task title"
                required
            />

            <Textarea
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the task..."
                rows={3}
            />

            <div className="grid grid-cols-2 gap-4">
                <Select
                    label="Project"
                    name="projectId"
                    value={formData.projectId.toString()}
                    onChange={handleChange}
                    options={projectOptions}
                    placeholder="Select project"
                />

                <Select
                    label="Assignee"
                    name="assigneeId"
                    value={formData.assigneeId.toString()}
                    onChange={handleChange}
                    options={employeeOptions}
                    placeholder="Assign to..."
                />
            </div>

            <div className="grid grid-cols-3 gap-4">
                <Select
                    label="Priority"
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    options={priorities}
                />

                <Select
                    label="Status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    options={statuses}
                />

                <Input
                    label="Deadline"
                    name="deadline"
                    type="date"
                    value={formData.deadline}
                    onChange={handleChange}
                />
            </div>

            <div className="flex justify-end gap-3 pt-4">
                <Button type="button" variant="secondary" onClick={() => window.history.back()}>
                    Cancel
                </Button>
                <Button type="submit" variant="primary" loading={loading}>
                    {initialData.id ? 'Update Task' : 'Create Task'}
                </Button>
            </div>
        </form>
    );
}
