/**
 * Announcements Page
 * 
 * @description List all company announcements
 * @author Cerletic Automation
 */

'use client';

import MainLayout from '@/components/layout/MainLayout';
import AnnouncementList from '@/components/announcements/AnnouncementList';
import Button from '@/components/ui/Button';
import { useRouter } from 'next/navigation';
import { useUser } from '@/context/UserContext';

export default function AnnouncementsPage() {
    const router = useRouter();
    const { userRole } = useUser();

    return (
        <MainLayout>
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Announcements</h1>
                    <p className="text-gray-600 mt-1">
                        Company-wide updates and news
                    </p>
                </div>
                {userRole === 'founder' && (
                    <Button
                        variant="primary"
                        onClick={() => router.push('/announcements/new')}
                        className="mt-4 sm:mt-0"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        New Announcement
                    </Button>
                )}
            </div>

            {/* Announcements List */}
            <AnnouncementList />
        </MainLayout>
    );
}
