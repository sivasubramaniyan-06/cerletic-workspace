/**
 * Project Status Component
 * 
 * @description Project status badge
 * @author Cerletic Automation
 */

import Badge from '@/components/ui/Badge';

const statusConfig = {
    'active': { variant: 'success', label: 'Active' },
    'on-hold': { variant: 'warning', label: 'On Hold' },
    'completed': { variant: 'primary', label: 'Completed' },
    'cancelled': { variant: 'danger', label: 'Cancelled' },
};

export default function ProjectStatus({ status }) {
    const config = statusConfig[status] || statusConfig.active;

    return (
        <Badge variant={config.variant} size="lg">
            {config.label}
        </Badge>
    );
}
