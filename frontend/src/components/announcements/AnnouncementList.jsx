/**
 * Announcement List Component
 * 
 * @description List of announcements from central state
 * @author Cerletic Automation
 */

'use client';

import AnnouncementCard from './AnnouncementCard';
import { useAppData } from '@/context/AppDataContext';

export default function AnnouncementList() {
    const { announcements, getEmployee } = useAppData();

    // Enrich announcements with author name
    const enrichedAnnouncements = announcements.map(announcement => ({
        ...announcement,
        authorName: getEmployee(announcement.authorId)?.name || 'System',
    }));

    if (enrichedAnnouncements.length === 0) {
        return (
            <div className="text-center py-12 bg-white rounded-xl">
                <p className="text-gray-500">No announcements yet.</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {enrichedAnnouncements.map((announcement) => (
                <AnnouncementCard key={announcement.id} announcement={announcement} />
            ))}
        </div>
    );
}
