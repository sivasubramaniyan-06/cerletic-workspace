/**
 * Create Task Page
 * 
 * @description Form to create a new task
 * @author Cerletic Automation
 */

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import MainLayout from '@/components/layout/MainLayout';
import TaskForm from '@/components/tasks/TaskForm';
import { useAppData } from '@/context/AppDataContext';
import { useToast } from '@/components/ui/Toast';

export default function NewTaskPage() {
    const router = useRouter();
    const { addTask } = useAppData();
    const toast = useToast();
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (data) => {
        setLoading(true);
        try {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 500));

            addTask(data);
            toast.success(`Task "${data.title}" created successfully!`);
            router.push('/tasks');
        } catch (error) {
            toast.error('Failed to create task. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <MainLayout>
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Create New Task</h1>
                <p className="text-gray-600 mt-1">
                    Fill in the details to create and assign a new task
                </p>
            </div>

            {/* Task Form */}
            <div className="max-w-2xl">
                <div className="card">
                    <TaskForm onSubmit={handleSubmit} loading={loading} />
                </div>
            </div>
        </MainLayout>
    );
}
