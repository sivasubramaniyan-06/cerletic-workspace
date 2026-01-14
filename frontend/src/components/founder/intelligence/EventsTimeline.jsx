/**
 * Events Timeline Component
 * 
 * @description Upcoming events and milestones visualization
 * @author Cerletic Automation
 */

'use client';

import { eventsData, foundersData, productsData } from './data';

const eventTypeConfig = {
    launch: {
        icon: '🚀',
        color: 'bg-purple-100 text-purple-700 border-purple-200',
        bgGradient: 'from-purple-500 to-pink-500',
    },
    review: {
        icon: '📋',
        color: 'bg-blue-100 text-blue-700 border-blue-200',
        bgGradient: 'from-blue-500 to-cyan-500',
    },
    meeting: {
        icon: '📅',
        color: 'bg-green-100 text-green-700 border-green-200',
        bgGradient: 'from-green-500 to-emerald-500',
    },
    demo: {
        icon: '🎯',
        color: 'bg-orange-100 text-orange-700 border-orange-200',
        bgGradient: 'from-orange-500 to-red-500',
    },
};

const priorityConfig = {
    high: { dot: 'bg-red-500', text: 'text-red-600', bg: 'bg-red-50' },
    medium: { dot: 'bg-yellow-500', text: 'text-yellow-600', bg: 'bg-yellow-50' },
    low: { dot: 'bg-green-500', text: 'text-green-600', bg: 'bg-green-50' },
};

export default function EventsTimeline() {
    // Sort events by date
    const sortedEvents = [...eventsData].sort((a, b) => new Date(a.date) - new Date(b.date));

    // Group events by relative time
    const today = new Date();
    const thisWeek = sortedEvents.filter(e => {
        const eventDate = new Date(e.date);
        const diffDays = Math.ceil((eventDate - today) / (1000 * 60 * 60 * 24));
        return diffDays >= 0 && diffDays <= 7;
    });

    const nextWeek = sortedEvents.filter(e => {
        const eventDate = new Date(e.date);
        const diffDays = Math.ceil((eventDate - today) / (1000 * 60 * 60 * 24));
        return diffDays > 7 && diffDays <= 14;
    });

    const later = sortedEvents.filter(e => {
        const eventDate = new Date(e.date);
        const diffDays = Math.ceil((eventDate - today) / (1000 * 60 * 60 * 24));
        return diffDays > 14;
    });

    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Upcoming Events & Milestones</h3>
                <div className="flex items-center gap-4 text-xs">
                    <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-red-500" /> High
                    </span>
                    <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-yellow-500" /> Medium
                    </span>
                    <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-green-500" /> Low
                    </span>
                </div>
            </div>

            <div className="space-y-6">
                {/* This Week */}
                {thisWeek.length > 0 && (
                    <TimelineSection title="This Week" events={thisWeek} urgent />
                )}

                {/* Next Week */}
                {nextWeek.length > 0 && (
                    <TimelineSection title="Next Week" events={nextWeek} />
                )}

                {/* Later */}
                {later.length > 0 && (
                    <TimelineSection title="Coming Up" events={later} />
                )}
            </div>
        </div>
    );
}

function TimelineSection({ title, events, urgent = false }) {
    return (
        <div>
            <h4 className={`text-sm font-semibold uppercase tracking-wide mb-3 ${urgent ? 'text-red-600' : 'text-gray-500'
                }`}>
                {title}
                {urgent && (
                    <span className="ml-2 px-2 py-0.5 bg-red-100 text-red-600 rounded-full text-xs font-medium">
                        {events.length}
                    </span>
                )}
            </h4>
            <div className="space-y-3">
                {events.map((event) => (
                    <EventCard key={event.id} event={event} />
                ))}
            </div>
        </div>
    );
}

function EventCard({ event }) {
    const config = eventTypeConfig[event.type] || eventTypeConfig.meeting;
    const priorityStyle = priorityConfig[event.priority] || priorityConfig.low;
    const founder = event.founderId ? foundersData.find(f => f.id === event.founderId) : null;
    const product = event.productId ? productsData.find(p => p.id === event.productId) : null;

    // Format date
    const eventDate = new Date(event.date);
    const formattedDate = eventDate.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric'
    });

    // Days until
    const today = new Date();
    const daysUntil = Math.ceil((eventDate - today) / (1000 * 60 * 60 * 24));
    const daysText = daysUntil === 0 ? 'Today' : daysUntil === 1 ? 'Tomorrow' : `${daysUntil} days`;

    return (
        <div className={`relative group flex items-stretch gap-4 p-4 rounded-xl border-2 transition-all hover:shadow-md ${priorityStyle.bg} border-gray-100 hover:border-gray-200`}>
            {/* Left Accent */}
            <div className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-xl bg-gradient-to-b ${config.bgGradient}`} />

            {/* Icon */}
            <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-xl ${config.color} border`}>
                {config.icon}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                    <h5 className="font-semibold text-gray-900 truncate">{event.title}</h5>
                    <span className={`flex-shrink-0 w-2.5 h-2.5 rounded-full ${priorityStyle.dot}`} />
                </div>

                <div className="flex items-center flex-wrap gap-2 mt-1.5">
                    {/* Date */}
                    <span className="text-sm text-gray-600">{formattedDate}</span>

                    {/* Days Until Badge */}
                    <span className={`text-xs px-2 py-0.5 rounded-full ${daysUntil <= 3 ? 'bg-red-100 text-red-700' :
                            daysUntil <= 7 ? 'bg-yellow-100 text-yellow-700' :
                                'bg-gray-100 text-gray-600'
                        }`}>
                        {daysText}
                    </span>

                    {/* Type Badge */}
                    <span className={`text-xs px-2 py-0.5 rounded-full ${config.color} capitalize`}>
                        {event.type}
                    </span>
                </div>

                {/* Meta Info */}
                <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                    {founder && (
                        <span className="flex items-center gap-1.5">
                            <span className={`w-4 h-4 rounded-full bg-gradient-to-r ${founder.color} flex items-center justify-center text-white text-[8px] font-bold`}>
                                {founder.name.charAt(0)}
                            </span>
                            {founder.name.split(' ')[0]}
                        </span>
                    )}
                    {product && (
                        <span className="flex items-center gap-1">
                            <span className="text-gray-400">•</span>
                            {product.name}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}
