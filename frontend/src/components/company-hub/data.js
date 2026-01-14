/**
 * Company Hub Data
 * 
 * @description Mock data for company-wide events, domains, and activity feed
 * @author Cerletic Automation
 */

// Company domains with focus areas
export const companyDomains = [
    {
        id: 1,
        name: 'Web Development',
        icon: '🌐',
        color: 'from-blue-500 to-cyan-500',
        bgLight: 'bg-blue-50',
        borderColor: 'border-blue-200',
        activeProjects: 3,
        upcomingIdeas: ['E-commerce Platform', 'Dashboard Redesign'],
        description: 'Building modern web applications and platforms',
    },
    {
        id: 2,
        name: 'AI & Automation',
        icon: '🤖',
        color: 'from-purple-500 to-pink-500',
        bgLight: 'bg-purple-50',
        borderColor: 'border-purple-200',
        activeProjects: 2,
        upcomingIdeas: ['Smart Assistant', 'Workflow Automation'],
        description: 'Intelligent systems and process automation',
    },
    {
        id: 3,
        name: 'Internal Tools',
        icon: '🔧',
        color: 'from-orange-500 to-amber-500',
        bgLight: 'bg-orange-50',
        borderColor: 'border-orange-200',
        activeProjects: 2,
        upcomingIdeas: ['HR Portal', 'Analytics Dashboard'],
        description: 'Tools that power our internal operations',
    },
    {
        id: 4,
        name: 'Client Products',
        icon: '💼',
        color: 'from-green-500 to-emerald-500',
        bgLight: 'bg-green-50',
        borderColor: 'border-green-200',
        activeProjects: 4,
        upcomingIdeas: ['Mobile App', 'API Gateway'],
        description: 'Products built for our valued clients',
    },
    {
        id: 5,
        name: 'Research & Innovation',
        icon: '🔬',
        color: 'from-indigo-500 to-violet-500',
        bgLight: 'bg-indigo-50',
        borderColor: 'border-indigo-200',
        activeProjects: 1,
        upcomingIdeas: ['AR/VR Experiments', 'Blockchain Pilot'],
        description: 'Exploring next-generation technologies',
    },
];

// Upcoming events and plans
export const companyEvents = [
    {
        id: 1,
        title: 'Product Launch: Cerletic Dashboard v2.0',
        date: '2026-01-20',
        type: 'Product',
        status: 'Upcoming',
        color: 'from-green-500 to-emerald-500',
        icon: '🚀',
        description: 'Major release with new analytics features',
    },
    {
        id: 2,
        title: 'Q1 Planning Session',
        date: '2026-01-15',
        type: 'Company',
        status: 'Upcoming',
        color: 'from-blue-500 to-cyan-500',
        icon: '📋',
        description: 'Quarterly planning and goal setting',
    },
    {
        id: 3,
        title: 'Tech Talk: AI in Enterprise',
        date: '2026-01-25',
        type: 'Tech',
        status: 'Planned',
        color: 'from-purple-500 to-pink-500',
        icon: '🎤',
        description: 'Internal knowledge sharing session',
    },
    {
        id: 4,
        title: 'Internal Hackathon',
        date: '2026-02-05',
        type: 'Tech',
        status: 'Planned',
        color: 'from-orange-500 to-red-500',
        icon: '💡',
        description: '48-hour innovation sprint',
    },
    {
        id: 5,
        title: 'Client Product Demo',
        date: '2026-02-10',
        type: 'Product',
        status: 'Planned',
        color: 'from-indigo-500 to-violet-500',
        icon: '🎯',
        description: 'Showcase new features to stakeholders',
    },
    {
        id: 6,
        title: 'Team Offsite',
        date: '2026-02-15',
        type: 'Company',
        status: 'Planned',
        color: 'from-teal-500 to-cyan-500',
        icon: '🏖️',
        description: 'Annual team building event',
    },
];

// Activity feed - recent company updates
export const activityFeed = [
    {
        id: 1,
        type: 'project_created',
        title: 'New project created',
        description: 'Marketing Dashboard was added to Client Products',
        timestamp: '2026-01-11T09:30:00Z',
        icon: '📁',
        color: 'bg-blue-500',
    },
    {
        id: 2,
        type: 'employee_added',
        title: 'New team member',
        description: 'Emma Marketing joined the Sales team',
        timestamp: '2026-01-10T14:20:00Z',
        icon: '👋',
        color: 'bg-green-500',
    },
    {
        id: 3,
        type: 'project_updated',
        title: 'Project milestone reached',
        description: 'API Integration reached 75% completion',
        timestamp: '2026-01-10T11:45:00Z',
        icon: '🎯',
        color: 'bg-purple-500',
    },
    {
        id: 4,
        type: 'event_scheduled',
        title: 'Event scheduled',
        description: 'Q1 Planning Session added for Jan 15',
        timestamp: '2026-01-09T16:00:00Z',
        icon: '📅',
        color: 'bg-orange-500',
    },
    {
        id: 5,
        type: 'project_completed',
        title: 'Project completed',
        description: 'Internal Wiki was marked as completed',
        timestamp: '2026-01-08T10:30:00Z',
        icon: '✅',
        color: 'bg-emerald-500',
    },
    {
        id: 6,
        type: 'domain_added',
        title: 'New focus area',
        description: 'Research & Innovation domain was created',
        timestamp: '2026-01-07T09:15:00Z',
        icon: '🔬',
        color: 'bg-indigo-500',
    },
];

// Helper to get relative time
export function getRelativeTime(timestamp) {
    const now = new Date();
    const date = new Date(timestamp);
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// Format event date
export function formatEventDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });
}
