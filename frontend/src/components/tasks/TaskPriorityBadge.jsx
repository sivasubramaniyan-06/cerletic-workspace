/**
 * Task Priority Badge Component
 * 
 * @author Cerletic Automation
 */

import Badge from '@/components/ui/Badge';

const priorityConfig = {
    'low': { variant: 'gray', label: 'Low' },
    'medium': { variant: 'primary', label: 'Medium' },
    'high': { variant: 'warning', label: 'High' },
    'urgent': { variant: 'danger', label: 'Urgent' },
};

export default function TaskPriorityBadge({ priority }) {
    const config = priorityConfig[priority] || priorityConfig.medium;
    return <Badge variant={config.variant}>{config.label}</Badge>;
}
