/**
 * Recent Activity Component
 * 
 * @description Dashboard activity feed from central state
 * @author Cerletic Automation
 */

'use client';

import Avatar from '@/components/ui/Avatar';
import { useAppData } from '@/context/AppDataContext';

function formatTimeAgo(timestamp) {
    const now = new Date();
    const past = new Date(timestamp);
    const diffMs = now - past;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return past.toLocaleDateString();
}

export default function RecentActivity() {
    const { activities, getEmployee } = useAppData();

    const recentActivities = activities.slice(0, 5);

    if (recentActivities.length === 0) {
        return (
            <div className="card">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
                <p className="text-center text-gray-500 py-4">No recent activity</p>
            </div>
        );
    }

    return (
        <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
            <div className="space-y-4">
                {recentActivities.map((activity) => {
                    const user = getEmployee(activity.userId);
                    return (
                        <div key={activity.id} className="flex items-start gap-4">
                            <Avatar name={user?.name || 'System'} size="sm" />
                            <div className="flex-1 min-w-0">
                                <p className="text-sm text-gray-900">{activity.message}</p>
                                <p className="text-xs text-gray-500 mt-0.5">
                                    {user?.name || 'System'} • {formatTimeAgo(activity.timestamp)}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
