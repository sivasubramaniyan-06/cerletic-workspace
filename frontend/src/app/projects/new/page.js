/**
 * Create Project Page
 * 
 * @description Form to create a new project
 * @author Cerletic Automation
 */

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import MainLayout from '@/components/layout/MainLayout';
import ProjectForm from '@/components/projects/ProjectForm';
import { useAppData } from '@/context/AppDataContext';
import { useToast } from '@/components/ui/Toast';

export default function NewProjectPage() {
    const router = useRouter();
    const { addProject } = useAppData();
    const toast = useToast();
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (data) => {
        setLoading(true);
        try {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 500));

            addProject(data);
            toast.success(`Project "${data.name}" created successfully!`);
            router.push('/projects');
        } catch (error) {
            toast.error('Failed to create project. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <MainLayout>
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Create New Project</h1>
                <p className="text-gray-600 mt-1">
                    Fill in the details to create a new project
                </p>
            </div>

            {/* Project Form */}
            <div className="max-w-2xl">
                <div className="card">
                    <ProjectForm onSubmit={handleSubmit} loading={loading} />
                </div>
            </div>
        </MainLayout>
    );
}
