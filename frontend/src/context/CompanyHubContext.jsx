/**
 * Company Hub Context
 * 
 * @description Central context for Company Hub - manages domains, events, and activity feed
 * Provides real-time sync across the application
 * 
 * @author Cerletic Automation
 */

'use client';

import { createContext, useContext, useState, useCallback } from 'react';

// Initial domains data
const initialDomains = [
    {
        id: 1,
        name: 'Web Development',
        icon: '🌐',
        color: 'from-blue-500 to-cyan-500',
        bgLight: 'bg-blue-50',
        borderColor: 'border-blue-200',
        description: 'Building modern web applications and platforms',
        upcomingIdeas: ['E-commerce Platform', 'Dashboard Redesign'],
        createdAt: '2026-01-01T10:00:00Z',
        createdBy: 1,
    },
    {
        id: 2,
        name: 'AI & Automation',
        icon: '🤖',
        color: 'from-purple-500 to-pink-500',
        bgLight: 'bg-purple-50',
        borderColor: 'border-purple-200',
        description: 'Intelligent systems and process automation',
        upcomingIdeas: ['Smart Assistant', 'Workflow Automation'],
        createdAt: '2026-01-01T10:00:00Z',
        createdBy: 1,
    },
    {
        id: 3,
        name: 'Internal Tools',
        icon: '🔧',
        color: 'from-orange-500 to-amber-500',
        bgLight: 'bg-orange-50',
        borderColor: 'border-orange-200',
        description: 'Tools that power our internal operations',
        upcomingIdeas: ['HR Portal', 'Analytics Dashboard'],
        createdAt: '2026-01-01T10:00:00Z',
        createdBy: 1,
    },
    {
        id: 4,
        name: 'Client Products',
        icon: '💼',
        color: 'from-green-500 to-emerald-500',
        bgLight: 'bg-green-50',
        borderColor: 'border-green-200',
        description: 'Products built for our valued clients',
        upcomingIdeas: ['Mobile App', 'API Gateway'],
        createdAt: '2026-01-01T10:00:00Z',
        createdBy: 1,
    },
    {
        id: 5,
        name: 'Research & Innovation',
        icon: '🔬',
        color: 'from-indigo-500 to-violet-500',
        bgLight: 'bg-indigo-50',
        borderColor: 'border-indigo-200',
        description: 'Exploring next-generation technologies',
        upcomingIdeas: ['AR/VR Experiments', 'Blockchain Pilot'],
        createdAt: '2026-01-01T10:00:00Z',
        createdBy: 1,
    },
];

// Initial events data
const initialEvents = [
    {
        id: 1,
        title: 'Product Launch: Cerletic Dashboard v2.0',
        date: '2026-01-20',
        type: 'Product',
        status: 'Upcoming',
        color: 'from-green-500 to-emerald-500',
        icon: '🚀',
        description: 'Major release with new analytics features',
        visibility: 'all',
        createdBy: 1,
        createdAt: '2026-01-05T10:00:00Z',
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
        visibility: 'all',
        createdBy: 1,
        createdAt: '2026-01-03T10:00:00Z',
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
        visibility: 'all',
        createdBy: 1,
        createdAt: '2026-01-02T10:00:00Z',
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
        visibility: 'all',
        createdBy: 1,
        createdAt: '2026-01-01T10:00:00Z',
    },
];

// Initial activity feed
const initialActivities = [
    {
        id: 1,
        type: 'project_created',
        title: 'New project created',
        description: 'Marketing Dashboard was added to Client Products',
        timestamp: '2026-01-11T09:30:00Z',
        icon: '📁',
        color: 'bg-blue-500',
        actorId: 1,
        actorName: 'Founder',
    },
    {
        id: 2,
        type: 'employee_added',
        title: 'New team member',
        description: 'Emma Marketing joined the Sales team',
        timestamp: '2026-01-10T14:20:00Z',
        icon: '👋',
        color: 'bg-green-500',
        actorId: 1,
        actorName: 'Founder',
    },
    {
        id: 3,
        type: 'task_completed',
        title: 'Task completed',
        description: 'API Integration task marked as done',
        timestamp: '2026-01-10T11:45:00Z',
        icon: '✅',
        color: 'bg-emerald-500',
        actorId: 2,
        actorName: 'Employee',
    },
];

const CompanyHubContext = createContext(null);

export function CompanyHubProvider({ children }) {
    const [domains, setDomains] = useState(initialDomains);
    const [events, setEvents] = useState(initialEvents);
    const [activities, setActivities] = useState(initialActivities);

    // Generate next ID
    const getNextId = (items) => Math.max(...items.map(i => i.id), 0) + 1;

    // Log activity helper
    const logActivity = useCallback((activity) => {
        const newActivity = {
            id: Date.now(),
            timestamp: new Date().toISOString(),
            ...activity,
        };
        setActivities(prev => [newActivity, ...prev.slice(0, 49)]); // Keep last 50
    }, []);

    // ============ DOMAIN ACTIONS ============
    const addDomain = useCallback((domainData, createdBy = 1) => {
        const colorOptions = [
            'from-blue-500 to-cyan-500',
            'from-purple-500 to-pink-500',
            'from-green-500 to-emerald-500',
            'from-orange-500 to-amber-500',
            'from-indigo-500 to-violet-500',
            'from-rose-500 to-red-500',
            'from-teal-500 to-cyan-500',
        ];

        const newDomain = {
            id: getNextId(domains),
            name: domainData.name,
            icon: domainData.icon || '📁',
            color: colorOptions[domains.length % colorOptions.length],
            bgLight: 'bg-gray-50',
            borderColor: 'border-gray-200',
            description: domainData.description || '',
            upcomingIdeas: domainData.upcomingIdeas || [],
            createdAt: new Date().toISOString(),
            createdBy,
        };

        setDomains(prev => [...prev, newDomain]);

        // Log activity
        logActivity({
            type: 'domain_added',
            title: 'New domain created',
            description: `${newDomain.name} was added as a focus area`,
            icon: newDomain.icon,
            color: 'bg-indigo-500',
            actorId: createdBy,
            actorName: createdBy === 1 ? 'Founder' : 'Team',
        });

        return newDomain;
    }, [domains, logActivity]);

    const updateDomain = useCallback((domainId, updates) => {
        setDomains(prev => prev.map(d =>
            d.id === domainId ? { ...d, ...updates } : d
        ));
    }, []);

    const deleteDomain = useCallback((domainId) => {
        setDomains(prev => prev.filter(d => d.id !== domainId));
    }, []);

    // ============ EVENT ACTIONS ============
    const addEvent = useCallback((eventData, createdBy = 1) => {
        const typeColors = {
            Product: 'from-green-500 to-emerald-500',
            Tech: 'from-purple-500 to-pink-500',
            Company: 'from-blue-500 to-cyan-500',
        };

        const typeIcons = {
            Product: '🚀',
            Tech: '💻',
            Company: '🏢',
        };

        const newEvent = {
            id: getNextId(events),
            title: eventData.title,
            date: eventData.date,
            type: eventData.type || 'Company',
            status: eventData.status || 'Upcoming',
            color: typeColors[eventData.type] || typeColors.Company,
            icon: typeIcons[eventData.type] || '📅',
            description: eventData.description || '',
            visibility: eventData.visibility || 'all',
            createdBy,
            createdAt: new Date().toISOString(),
        };

        setEvents(prev => [...prev, newEvent].sort((a, b) => new Date(a.date) - new Date(b.date)));

        // Log activity
        logActivity({
            type: 'event_scheduled',
            title: 'Event scheduled',
            description: `${newEvent.title} scheduled for ${new Date(newEvent.date).toLocaleDateString()}`,
            icon: '📅',
            color: 'bg-orange-500',
            actorId: createdBy,
            actorName: createdBy === 1 ? 'Founder' : 'Team',
        });

        return newEvent;
    }, [events, logActivity]);

    const updateEvent = useCallback((eventId, updates) => {
        setEvents(prev => prev.map(e =>
            e.id === eventId ? { ...e, ...updates } : e
        ));
    }, []);

    const deleteEvent = useCallback((eventId) => {
        setEvents(prev => prev.filter(e => e.id !== eventId));
    }, []);

    // ============ ACTIVITY LOGGING FROM OTHER PARTS OF APP ============
    const logProjectCreated = useCallback((project, actorId = 1) => {
        logActivity({
            type: 'project_created',
            title: 'New project created',
            description: `${project.name} was added`,
            icon: '📁',
            color: 'bg-blue-500',
            actorId,
            actorName: actorId === 1 ? 'Founder' : 'Team',
        });
    }, [logActivity]);

    const logTaskUpdated = useCallback((task, status, actorId = 2) => {
        const statusMessages = {
            completed: 'Task completed',
            'in-progress': 'Task started',
            todo: 'Task created',
        };

        logActivity({
            type: `task_${status.replace('-', '_')}`,
            title: statusMessages[status] || 'Task updated',
            description: `${task.title} was ${status === 'completed' ? 'completed' : 'updated'}`,
            icon: status === 'completed' ? '✅' : status === 'in-progress' ? '🔄' : '📋',
            color: status === 'completed' ? 'bg-green-500' : 'bg-yellow-500',
            actorId,
            actorName: actorId === 1 ? 'Founder' : 'Employee',
        });
    }, [logActivity]);

    const logEmployeeAdded = useCallback((employee, actorId = 1) => {
        logActivity({
            type: 'employee_added',
            title: 'New team member',
            description: `${employee.name} joined ${employee.department}`,
            icon: '👋',
            color: 'bg-green-500',
            actorId,
            actorName: 'Founder',
        });
    }, [logActivity]);

    const logAnnouncementPosted = useCallback((announcement, actorId = 1) => {
        logActivity({
            type: 'announcement_posted',
            title: 'Announcement posted',
            description: announcement.title,
            icon: '📢',
            color: 'bg-purple-500',
            actorId,
            actorName: 'Founder',
        });
    }, [logActivity]);

    // Get domains with project counts (requires projects from AppDataContext)
    const getDomainsWithStats = useCallback((projects) => {
        return domains.map(domain => {
            // Simple matching by name keywords
            const domainKeywords = domain.name.toLowerCase().split(/[\s&]+/);
            const matchingProjects = projects.filter(p => {
                const projectName = (p.name || '').toLowerCase();
                const projectDesc = (p.description || '').toLowerCase();
                return domainKeywords.some(kw =>
                    projectName.includes(kw) || projectDesc.includes(kw)
                );
            });

            return {
                ...domain,
                activeProjects: matchingProjects.filter(p => p.status === 'active').length,
                totalProjects: matchingProjects.length,
                projects: matchingProjects,
            };
        });
    }, [domains]);

    const value = {
        // State
        domains,
        events,
        activities,

        // Domain actions
        addDomain,
        updateDomain,
        deleteDomain,
        getDomainsWithStats,

        // Event actions
        addEvent,
        updateEvent,
        deleteEvent,

        // Activity logging (for use by other contexts)
        logActivity,
        logProjectCreated,
        logTaskUpdated,
        logEmployeeAdded,
        logAnnouncementPosted,
    };

    return (
        <CompanyHubContext.Provider value={value}>
            {children}
        </CompanyHubContext.Provider>
    );
}

export function useCompanyHub() {
    const context = useContext(CompanyHubContext);
    if (!context) {
        throw new Error('useCompanyHub must be used within a CompanyHubProvider');
    }
    return context;
}

// Helper to get relative time
export function getRelativeTime(timestamp) {
    const now = new Date();
    const date = new Date(timestamp);
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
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
    });
}
