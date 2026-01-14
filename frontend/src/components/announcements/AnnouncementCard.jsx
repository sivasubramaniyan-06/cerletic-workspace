/**
 * Announcement Card Component
 * 
 * @author Cerletic Automation
 */

import Badge from '@/components/ui/Badge';
import Avatar from '@/components/ui/Avatar';

const priorityConfig = {
    'normal': { variant: 'gray', label: '' },
    'important': { variant: 'warning', label: 'Important' },
    'critical': { variant: 'danger', label: 'Critical' },
};

export default function AnnouncementCard({ announcement }) {
    const priority = priorityConfig[announcement.priority] || priorityConfig.normal;

    return (
        <div className="card">
            <div className="flex items-start justify-between mb-3">
                <h3 className="font-semibold text-gray-900 text-lg">{announcement.title}</h3>
                {priority.label && (
                    <Badge variant={priority.variant}>{priority.label}</Badge>
                )}
            </div>

            <p className="text-gray-600 mb-4">{announcement.content}</p>

            <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <Avatar name={announcement.authorName} size="sm" />
                <div>
                    <p className="text-sm font-medium text-gray-900">{announcement.authorName}</p>
                    <p className="text-xs text-gray-500">{announcement.publishedAt}</p>
                </div>
            </div>
        </div>
    );
}
