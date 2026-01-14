/**
 * Company Hub Page - LIVE & CONNECTED
 * 
 * @description Real-time Company Activity & Vision Hub
 * All data is synced from global contexts and auto-updates
 * 
 * @route /company-hub
 * @access Founder & Employee
 * @author Cerletic Automation
 */

'use client';

import { useState } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import Button from '@/components/ui/Button';
import Avatar from '@/components/ui/Avatar';
import { useAppData } from '@/context/AppDataContext';
import { useUser } from '@/context/UserContext';
import { useCompanyHub, getRelativeTime, formatEventDate } from '@/context/CompanyHubContext';
import { useToast } from '@/components/ui/Toast';
import {
    SnapshotCard,
    ProjectCard,
    SectionHeader,
    ProjectDetailModal,
    AddDomainModal,
    AddEventModal,
    DomainDetailModal,
} from '@/components/company-hub';

export default function CompanyHubPage() {
    const { userRole } = useUser();
    const { projects, employees, tasks } = useAppData();
    const {
        domains,
        events,
        activities,
        addDomain,
        addEvent,
        getDomainsWithStats,
    } = useCompanyHub();
    const toast = useToast();
    const isFounder = userRole === 'founder';

    // Modal states
    const [selectedProject, setSelectedProject] = useState(null);
    const [selectedDomain, setSelectedDomain] = useState(null);
    const [showAddDomain, setShowAddDomain] = useState(false);
    const [showAddEvent, setShowAddEvent] = useState(false);
    const [eventFilter, setEventFilter] = useState('all');

    // Calculate live stats from real data
    const activeProjects = projects.filter(p => p.status === 'active');
    const completedProjects = projects.filter(p => p.status === 'completed');
    const onHoldProjects = projects.filter(p => p.status === 'on-hold');
    const upcomingEvents = events.filter(e => e.status === 'Upcoming');

    // Get domains with project counts
    const domainsWithStats = getDomainsWithStats(projects);

    // Filter events
    const filteredEvents = eventFilter === 'all'
        ? events
        : events.filter(e => e.type.toLowerCase() === eventFilter);

    // Handle add domain
    const handleAddDomain = (domainData) => {
        addDomain(domainData, isFounder ? 1 : 2);
        toast.success(`Domain "${domainData.name}" created successfully!`);
    };

    // Handle add event
    const handleAddEvent = (eventData) => {
        addEvent(eventData, isFounder ? 1 : 2);
        toast.success(`Event "${eventData.title}" scheduled!`);
    };

    return (
        <MainLayout>
            {/* Page Header */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-8 mb-8 shadow-xl">
                <div className="absolute inset-0 opacity-20">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <pattern id="hub-pattern" width="60" height="60" patternUnits="userSpaceOnUse">
                                <circle cx="30" cy="30" r="4" fill="white" />
                                <circle cx="0" cy="0" r="2" fill="white" />
                                <circle cx="60" cy="60" r="2" fill="white" />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#hub-pattern)" />
                    </svg>
                </div>

                <div className="relative z-10">
                    <div className="flex items-center justify-between flex-wrap gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                                🏢 Company Hub
                                <span className="text-sm bg-white/20 px-3 py-1 rounded-full font-medium">
                                    {isFounder ? '👑 Founder View' : '👤 Team View'}
                                </span>
                                <span className="text-sm bg-green-400/30 px-3 py-1 rounded-full font-medium animate-pulse">
                                    ● LIVE
                                </span>
                            </h1>
                            <p className="text-white/80 mt-2 text-lg">
                                Real-time view of company activity, projects, and upcoming events
                            </p>
                        </div>
                        {isFounder && (
                            <div className="flex gap-2">
                                <Button
                                    variant="secondary"
                                    className="bg-white/20 text-white border-white/30 hover:bg-white/30"
                                    onClick={() => setShowAddEvent(true)}
                                >
                                    + Add Event
                                </Button>
                                <Button
                                    variant="secondary"
                                    className="bg-white/20 text-white border-white/30 hover:bg-white/30"
                                    onClick={() => setShowAddDomain(true)}
                                >
                                    + Add Domain
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* 1️⃣ COMPANY SNAPSHOT - LIVE COUNTERS */}
            <section className="mb-10">
                <SectionHeader
                    title="Company Snapshot"
                    icon="📊"
                    subtitle="Live metrics updated in real-time"
                />
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    <SnapshotCard
                        value={projects.length}
                        label="Total Projects"
                        icon="📁"
                        color="from-blue-500 to-cyan-500"
                        trend={activeProjects.length > 0 ? `${activeProjects.length} active` : null}
                    />
                    <SnapshotCard
                        value={activeProjects.length}
                        label="Ongoing"
                        icon="🔥"
                        color="from-green-500 to-emerald-500"
                    />
                    <SnapshotCard
                        value={completedProjects.length}
                        label="Completed"
                        icon="✅"
                        color="from-purple-500 to-pink-500"
                    />
                    <SnapshotCard
                        value={domains.length}
                        label="Active Domains"
                        icon="🎯"
                        color="from-orange-500 to-red-500"
                    />
                    <SnapshotCard
                        value={upcomingEvents.length}
                        label="Upcoming Events"
                        icon="📅"
                        color="from-indigo-500 to-violet-500"
                    />
                </div>
            </section>

            {/* 2️⃣ LIVE PROJECTS BOARD */}
            <section className="mb-10">
                <SectionHeader
                    title="Live Projects Board"
                    icon="📋"
                    subtitle={`${projects.length} projects • Click for details`}
                    action={
                        isFounder && (
                            <Button variant="secondary" size="sm">
                                + New Project
                            </Button>
                        )
                    }
                />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {projects.map((project) => (
                        <LiveProjectCard
                            key={project.id}
                            project={project}
                            employees={employees}
                            tasks={tasks}
                            onClick={setSelectedProject}
                        />
                    ))}
                </div>
                {projects.length === 0 && (
                    <div className="text-center py-12 bg-gray-50 rounded-2xl">
                        <span className="text-5xl mb-4 block">📭</span>
                        <p className="text-gray-500">No projects found</p>
                    </div>
                )}
            </section>

            {/* 3️⃣ DOMAIN FOCUS AREAS - LIVE */}
            <section className="mb-10">
                <SectionHeader
                    title="Domain Focus Areas"
                    icon="🎯"
                    subtitle={`${domains.length} focus areas • Click for details`}
                    action={
                        isFounder && (
                            <Button variant="secondary" size="sm" onClick={() => setShowAddDomain(true)}>
                                + Add Domain
                            </Button>
                        )
                    }
                />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {domainsWithStats.map((domain) => (
                        <LiveDomainCard
                            key={domain.id}
                            domain={domain}
                            onClick={setSelectedDomain}
                        />
                    ))}
                </div>
            </section>

            {/* Two Column Layout for Events & Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                {/* 4️⃣ UPCOMING EVENTS & PLANS - LIVE */}
                <section className="lg:col-span-3">
                    <SectionHeader
                        title="Upcoming Events & Plans"
                        icon="📅"
                        subtitle={`${events.length} events scheduled`}
                        action={
                            isFounder && (
                                <Button variant="secondary" size="sm" onClick={() => setShowAddEvent(true)}>
                                    + Schedule Event
                                </Button>
                            )
                        }
                    />

                    {/* Event Filters */}
                    <div className="flex gap-2 mb-4">
                        {['all', 'product', 'tech', 'company'].map((filter) => (
                            <button
                                key={filter}
                                onClick={() => setEventFilter(filter)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${eventFilter === filter
                                        ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-md'
                                        : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                                    }`}
                            >
                                {filter.charAt(0).toUpperCase() + filter.slice(1)}
                                {filter === 'all' && ` (${events.length})`}
                            </button>
                        ))}
                    </div>

                    <div className="space-y-3 bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                        {filteredEvents.map((event) => (
                            <LiveEventCard key={event.id} event={event} />
                        ))}
                        {filteredEvents.length === 0 && (
                            <p className="text-center text-gray-500 py-8">No events found</p>
                        )}
                    </div>
                </section>

                {/* 5️⃣ ACTIVITY FEED - LIVE */}
                <section className="lg:col-span-2">
                    <SectionHeader
                        title="Activity Feed"
                        icon="⚡"
                        subtitle="What's happening now"
                    />
                    <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm max-h-[600px] overflow-y-auto">
                        {activities.length === 0 ? (
                            <p className="text-center text-gray-500 py-8">No recent activity</p>
                        ) : (
                            activities.map((activity) => (
                                <LiveActivityItem key={activity.id} activity={activity} />
                            ))
                        )}
                    </div>
                </section>
            </div>

            {/* Modals */}
            <ProjectDetailModal
                project={selectedProject}
                employees={employees}
                isOpen={!!selectedProject}
                onClose={() => setSelectedProject(null)}
            />

            <DomainDetailModal
                domain={selectedDomain}
                projects={selectedDomain?.projects || []}
                isOpen={!!selectedDomain}
                onClose={() => setSelectedDomain(null)}
            />

            <AddDomainModal
                isOpen={showAddDomain}
                onClose={() => setShowAddDomain(false)}
                onAdd={handleAddDomain}
            />

            <AddEventModal
                isOpen={showAddEvent}
                onClose={() => setShowAddEvent(false)}
                onAdd={handleAddEvent}
            />
        </MainLayout>
    );
}

// Live Project Card with real task progress
function LiveProjectCard({ project, employees, tasks, onClick }) {
    const projectTasks = tasks.filter(t => t.projectId === project.id);
    const completedTasks = projectTasks.filter(t => t.status === 'completed').length;
    const progress = projectTasks.length > 0 ? Math.round((completedTasks / projectTasks.length) * 100) : 0;

    const assignedEmployees = employees.filter(e =>
        project.assignedTo?.includes(e.id)
    ).slice(0, 3);

    const statusColors = {
        active: 'bg-green-100 text-green-700 border-green-200',
        'on-hold': 'bg-yellow-100 text-yellow-700 border-yellow-200',
        completed: 'bg-blue-100 text-blue-700 border-blue-200',
        planning: 'bg-purple-100 text-purple-700 border-purple-200',
    };

    const progressColors = {
        active: 'from-green-500 to-emerald-500',
        'on-hold': 'from-yellow-500 to-amber-500',
        completed: 'from-blue-500 to-cyan-500',
        planning: 'from-purple-500 to-pink-500',
    };

    return (
        <div
            className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer hover:border-gray-200 group"
            onClick={() => onClick?.({ ...project, progress })}
        >
            <div className="flex items-start justify-between mb-3">
                <h3 className="font-bold text-gray-900 text-lg group-hover:text-indigo-600 transition-colors">{project.name}</h3>
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${statusColors[project.status] || statusColors.active}`}>
                    {project.status}
                </span>
            </div>

            {project.description && (
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">{project.description}</p>
            )}

            {/* Progress - Calculated from real tasks */}
            <div className="mb-4">
                <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5">
                    <span>{completedTasks}/{projectTasks.length} tasks</span>
                    <span className="font-bold">{progress}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                        className={`h-full rounded-full bg-gradient-to-r ${progressColors[project.status] || progressColors.active} transition-all duration-500`}
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            {/* Assigned Team */}
            <div className="flex items-center justify-between">
                <div className="flex -space-x-2">
                    {assignedEmployees.map((emp) => (
                        <div key={emp.id} className="ring-2 ring-white rounded-full">
                            <Avatar name={emp.name} size="sm" />
                        </div>
                    ))}
                    {project.assignedTo?.length > 3 && (
                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-600 ring-2 ring-white">
                            +{project.assignedTo.length - 3}
                        </div>
                    )}
                </div>
                <span className="text-xs text-gray-400">
                    {project.assignedTo?.length || 0} members
                </span>
            </div>
        </div>
    );
}

// Live Domain Card with real project counts
function LiveDomainCard({ domain, onClick }) {
    return (
        <div
            className={`relative overflow-hidden bg-gradient-to-br ${domain.color} rounded-2xl p-5 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] cursor-pointer`}
            onClick={() => onClick?.(domain)}
        >
            <div className="absolute top-3 right-3 text-5xl opacity-30">
                {domain.icon}
            </div>

            <div className="relative z-10">
                <span className="text-4xl mb-3 block">{domain.icon}</span>
                <h3 className="font-bold text-xl mb-1">{domain.name}</h3>
                <p className="text-white/70 text-sm mb-4 line-clamp-2">{domain.description}</p>

                <div className="flex items-center gap-2 mb-3">
                    <span className="bg-white/20 px-2.5 py-1 rounded-full text-xs font-medium">
                        {domain.activeProjects || 0} active projects
                    </span>
                </div>

                {domain.upcomingIdeas?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                        {domain.upcomingIdeas.slice(0, 2).map((idea, i) => (
                            <span key={i} className="bg-white/10 border border-white/20 px-2 py-0.5 rounded text-xs">
                                {idea}
                            </span>
                        ))}
                        {domain.upcomingIdeas.length > 2 && (
                            <span className="bg-white/10 px-2 py-0.5 rounded text-xs">
                                +{domain.upcomingIdeas.length - 2} more
                            </span>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

// Live Event Card
function LiveEventCard({ event }) {
    const typeColors = {
        Product: 'from-green-500 to-emerald-500',
        Tech: 'from-purple-500 to-pink-500',
        Company: 'from-blue-500 to-cyan-500',
    };

    return (
        <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200 transition-all">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${event.color || typeColors[event.type]} flex items-center justify-center text-white text-xl shadow-sm`}>
                {event.icon}
            </div>
            <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                    <h4 className="font-semibold text-gray-900 line-clamp-1">{event.title}</h4>
                    <span className={`shrink-0 px-2 py-0.5 rounded-full text-xs font-medium ${event.status === 'Upcoming'
                            ? 'bg-green-100 text-green-700 border border-green-200'
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                        {event.status}
                    </span>
                </div>
                <p className="text-sm text-gray-500 mt-0.5 line-clamp-1">{event.description}</p>
                <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs text-gray-400">📅 {formatEventDate(event.date)}</span>
                    <span className={`text-xs px-2 py-0.5 rounded bg-gradient-to-r ${typeColors[event.type] || typeColors.Company} text-white`}>
                        {event.type}
                    </span>
                </div>
            </div>
        </div>
    );
}

// Live Activity Item
function LiveActivityItem({ activity }) {
    return (
        <div className="flex items-start gap-3 py-3 border-b border-gray-100 last:border-0 hover:bg-gray-50 rounded-lg px-2 transition-colors">
            <div className={`w-9 h-9 rounded-lg ${activity.color} flex items-center justify-center text-white text-sm shadow-sm shrink-0`}>
                {activity.icon}
            </div>
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                    <p className="font-medium text-gray-900 text-sm">{activity.title}</p>
                    <span className="text-xs text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">
                        {activity.actorName}
                    </span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{activity.description}</p>
            </div>
            <span className="text-xs text-gray-400 shrink-0">
                {getRelativeTime(activity.timestamp)}
            </span>
        </div>
    );
}
