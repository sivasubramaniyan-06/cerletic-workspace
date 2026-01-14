/**
 * Create Announcement Page
 * 
 * @description Form to create a new announcement (founder only)
 * @author Cerletic Automation
 */

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import MainLayout from '@/components/layout/MainLayout';
import AnnouncementForm from '@/components/announcements/AnnouncementForm';
import { useAppData } from '@/context/AppDataContext';
import { useToast } from '@/components/ui/Toast';

export default function NewAnnouncementPage() {
    const router = useRouter();
    const { addAnnouncement } = useAppData();
    const toast = useToast();
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (data) => {
        setLoading(true);
        try {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 500));

            addAnnouncement(data);
            toast.success(`Announcement "${data.title}" posted successfully!`);
            router.push('/announcements');
        } catch (error) {
            toast.error('Failed to post announcement. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <MainLayout>
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">New Announcement</h1>
                <p className="text-gray-600 mt-1">
                    Share updates with the entire company
                </p>
            </div>

            {/* Announcement Form */}
            <div className="max-w-2xl">
                <div className="card">
                    <AnnouncementForm onSubmit={handleSubmit} loading={loading} />
                </div>
            </div>
        </MainLayout>
    );
}
