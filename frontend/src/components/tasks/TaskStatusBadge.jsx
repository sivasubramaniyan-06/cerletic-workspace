/**
 * Task Status Badge Component
 * 
 * @author Cerletic Automation
 */

import Badge from '@/components/ui/Badge';

const statusConfig = {
    'todo': { variant: 'gray', label: 'To Do' },
    'in-progress': { variant: 'warning', label: 'In Progress' },
    'completed': { variant: 'success', label: 'Completed' },
};

export default function TaskStatusBadge({ status }) {
    const config = statusConfig[status] || statusConfig.todo;
    return <Badge variant={config.variant}>{config.label}</Badge>;
}
