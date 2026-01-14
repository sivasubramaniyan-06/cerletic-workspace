/**
 * Founder Detail Panel Component
 * 
 * @description Slide-over panel showing detailed founder information
 * @author Cerletic Automation
 */

'use client';

import { useEffect } from 'react';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';
import { productsData, teamsData, eventsData, domainsData } from './data';

export default function FounderDetailPanel({ founder, isOpen, onClose }) {
    // Close on escape
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = '';
        };
    }, [isOpen, onClose]);

    if (!isOpen || !founder) return null;

    // Get founder's products
    const founderProducts = productsData.filter(p => p.founderId === founder.id);

    // Get founder's teams
    const founderTeams = teamsData.filter(t => founder.teamsManaged?.includes(t.id));

    // Get founder's events
    const founderEvents = eventsData
        .filter(e => e.founderId === founder.id || e.founderId === null)
        .slice(0, 5);

    // Get founder's domains
    const founderDomains = domainsData.filter(d => founder.domainsHandled?.includes(d.id));

    const statusBadge = {
        active: { variant: 'success', label: 'Active' },
        'on-hold': { variant: 'warning', label: 'On Hold' },
        planning: { variant: 'primary', label: 'Planning' },
        completed: { variant: 'gray', label: 'Completed' },
    };

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/50 z-50 transition-opacity animate-fade-in"
                onClick={onClose}
            />

            {/* Panel */}
            <div className="fixed inset-y-0 right-0 z-50 w-full max-w-lg overflow-hidden">
                <div className={`h-full bg-white shadow-2xl transform transition-transform duration-300 animate-slide-left overflow-y-auto`}>
                    {/* Header */}
                    <div className={`relative p-6 bg-gradient-to-r ${founder.color}`}>
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                        >
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        <div className="flex items-center gap-4">
                            <div className="p-1 rounded-full bg-white/20">
                                <Avatar name={founder.name} size="xl" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-white">{founder.name}</h2>
                                <p className="text-white/80">{founder.title}</p>
                                <p className="text-white/60 text-sm">{founder.email}</p>
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-4 gap-3 mt-6">
                            {[
                                { value: founder.metrics.totalProducts, label: 'Products' },
                                { value: founder.metrics.activeTeamMembers, label: 'Team' },
                                { value: founder.metrics.upcomingEvents, label: 'Events' },
                                { value: founder.metrics.completedMilestones, label: 'Done' },
                            ].map((stat, i) => (
                                <div key={i} className="text-center p-2 bg-white/10 rounded-lg">
                                    <p className="text-xl font-bold text-white">{stat.value}</p>
                                    <p className="text-xs text-white/70">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-6">
                        {/* Products Section */}
                        <section>
                            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                                Products Owned
                            </h3>
                            <div className="space-y-3">
                                {founderProducts.map((product) => (
                                    <div
                                        key={product.id}
                                        className={`p-4 rounded-xl ${founder.bgLight} border ${founder.borderColor}`}
                                    >
                                        <div className="flex items-start justify-between mb-2">
                                            <div>
                                                <h4 className="font-semibold text-gray-900">{product.name}</h4>
                                                <p className="text-sm text-gray-600">{product.description}</p>
                                            </div>
                                            <Badge
                                                variant={statusBadge[product.status]?.variant || 'gray'}
                                                size="sm"
                                            >
                                                {statusBadge[product.status]?.label || product.status}
                                            </Badge>
                                        </div>
                                        <div className="mt-2">
                                            <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                                                <span>Progress</span>
                                                <span className="font-medium">{product.progress}%</span>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-1.5">
                                                <div
                                                    className={`h-full rounded-full bg-gradient-to-r ${founder.color}`}
                                                    style={{ width: `${product.progress}%` }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                {founderProducts.length === 0 && (
                                    <p className="text-gray-500 text-sm">No products assigned</p>
                                )}
                            </div>
                        </section>

                        {/* Domains Section */}
                        <section>
                            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                                Domains Handled
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {founderDomains.map((domain) => (
                                    <span
                                        key={domain.id}
                                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium ${domain.bgLight} border ${domain.borderColor}`}
                                    >
                                        <span>{domain.icon}</span>
                                        {domain.name}
                                    </span>
                                ))}
                            </div>
                        </section>

                        {/* Teams Section */}
                        <section>
                            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                                Teams Managed
                            </h3>
                            <div className="space-y-2">
                                {founderTeams.map((team) => (
                                    <div
                                        key={team.id}
                                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                                    >
                                        <span className="font-medium text-gray-900">{team.name}</span>
                                        <span className="text-sm text-gray-500">{team.memberCount} members</span>
                                    </div>
                                ))}
                                {founderTeams.length === 0 && (
                                    <p className="text-gray-500 text-sm">No teams assigned</p>
                                )}
                            </div>
                        </section>

                        {/* Upcoming Events */}
                        <section>
                            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                                Upcoming Events
                            </h3>
                            <div className="space-y-2">
                                {founderEvents.map((event) => (
                                    <div
                                        key={event.id}
                                        className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                                    >
                                        <EventIcon type={event.type} />
                                        <div className="flex-1 min-w-0">
                                            <p className="font-medium text-gray-900 text-sm truncate">{event.title}</p>
                                            <p className="text-xs text-gray-500">{event.date}</p>
                                        </div>
                                        <PriorityDot priority={event.priority} />
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </>
    );
}

function EventIcon({ type }) {
    const icons = {
        launch: { icon: '🚀', bg: 'bg-purple-100' },
        review: { icon: '📋', bg: 'bg-blue-100' },
        meeting: { icon: '📅', bg: 'bg-green-100' },
        demo: { icon: '🎯', bg: 'bg-orange-100' },
    };
    const config = icons[type] || icons.meeting;

    return (
        <span className={`w-8 h-8 rounded-lg ${config.bg} flex items-center justify-center text-sm`}>
            {config.icon}
        </span>
    );
}

function PriorityDot({ priority }) {
    const colors = {
        high: 'bg-red-500',
        medium: 'bg-yellow-500',
        low: 'bg-green-500',
    };

    return <span className={`w-2 h-2 rounded-full ${colors[priority] || colors.low}`} />;
}
