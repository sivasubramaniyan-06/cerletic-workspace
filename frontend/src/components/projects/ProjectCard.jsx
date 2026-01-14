/**
 * Project Card Component
 * 
 * @description Card display for a single project
 * @author Cerletic Automation
 */

import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import Avatar from '@/components/ui/Avatar';

const statusConfig = {
    'active': { variant: 'success', label: 'Active' },
    'on-hold': { variant: 'warning', label: 'On Hold' },
    'completed': { variant: 'primary', label: 'Completed' },
    'cancelled': { variant: 'danger', label: 'Cancelled' },
};

export default function ProjectCard({ project }) {
    const status = statusConfig[project.status] || statusConfig.active;

    return (
        <Link
            href={`/projects/${project.id}`}
            className="card card-hover block"
        >
            <div className="flex items-start justify-between mb-4">
                <h3 className="font-semibold text-gray-900 text-lg">{project.name}</h3>
                <Badge variant={status.variant}>{status.label}</Badge>
            </div>

            <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                {project.description}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2">
                    <Avatar name={project.ownerName} size="sm" />
                    <span className="text-sm text-gray-600">{project.ownerName}</span>
                </div>
                <span className="text-sm text-gray-500">{project.taskCount || 0} tasks</span>
            </div>
        </Link>
    );
}
