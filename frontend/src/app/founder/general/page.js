/**
 * General Founder Page - Intelligence Center
 * 
 * @description Founder Intelligence & Strategy Center
 * A visual, colorful dashboard for founders to manage products, domains, and teams
 * 
 * @route /founder/general
 * @access Founder only
 * @author Cerletic Automation
 */

'use client';

import { useState } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import { useUser } from '@/context/UserContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

// Intelligence Center Components
import {
    FounderCard,
    FounderDetailPanel,
    AnalyticsPanel,
    DomainCard,
    EventsTimeline,
    foundersData,
    domainsData,
    companyAnalytics,
} from '@/components/founder/intelligence';

export default function GeneralFounderPage() {
    const { userRole } = useUser();
    const router = useRouter();
    const [selectedFounder, setSelectedFounder] = useState(null);

    // Redirect non-founders
    useEffect(() => {
        if (userRole && userRole !== 'founder') {
            router.push('/dashboard');
        }
    }, [userRole, router]);

    // Don't render for non-founders
    if (userRole !== 'founder') {
        return null;
    }

    return (
        <MainLayout>
            {/* Hero Header */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 p-8 mb-8">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid)" />
                    </svg>
                </div>

                {/* Content */}
                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-2">
                        <span className="text-3xl">🧠</span>
                        <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium text-white/80 uppercase tracking-wide">
                            Founder Only
                        </span>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                        Intelligence Center
                    </h1>
                    <p className="text-white/70 max-w-2xl">
                        Your strategic command center. Monitor products, manage teams, and track company progress in real-time.
                    </p>

                    {/* Quick Stats */}
                    <div className="flex flex-wrap gap-6 mt-6">
                        {[
                            { value: companyAnalytics.totalProducts, label: 'Products', icon: '📦' },
                            { value: companyAnalytics.totalTeamMembers, label: 'Team Members', icon: '👥' },
                            { value: `${companyAnalytics.overallProgress}%`, label: 'Overall Progress', icon: '📈' },
                            { value: companyAnalytics.upcomingEventsCount, label: 'Upcoming Events', icon: '📅' },
                        ].map((stat, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <span className="text-xl">{stat.icon}</span>
                                <div>
                                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                                    <p className="text-xs text-white/60">{stat.label}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Founder Cards Section */}
            <section className="mb-10">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">Founders</h2>
                        <p className="text-sm text-gray-500">Click a founder to view their portfolio</p>
                    </div>
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                        {foundersData.length} Founders
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {foundersData.map((founder) => (
                        <FounderCard
                            key={founder.id}
                            founder={founder}
                            onClick={setSelectedFounder}
                        />
                    ))}
                </div>
            </section>

            {/* Performance Analytics */}
            <section className="mb-10">
                <div className="mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Performance Analytics</h2>
                    <p className="text-sm text-gray-500">Company-wide progress and health metrics</p>
                </div>
                <AnalyticsPanel />
            </section>

            {/* Domains & Products */}
            <section className="mb-10">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">Domains & Products</h2>
                        <p className="text-sm text-gray-500">Explore product focus areas</p>
                    </div>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                        {domainsData.length} Domains
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {domainsData.map((domain) => (
                        <DomainCard key={domain.id} domain={domain} />
                    ))}
                </div>
            </section>

            {/* Events & Planning */}
            <section className="mb-6">
                <div className="mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Events & Planning</h2>
                    <p className="text-sm text-gray-500">Upcoming milestones and key dates</p>
                </div>
                <EventsTimeline />
            </section>

            {/* Founder Detail Panel */}
            <FounderDetailPanel
                founder={selectedFounder}
                isOpen={!!selectedFounder}
                onClose={() => setSelectedFounder(null)}
            />
        </MainLayout>
    );
}
