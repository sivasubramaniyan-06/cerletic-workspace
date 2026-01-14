/**
 * Company Info Page
 * 
 * @description Company information hub
 * @author Cerletic Automation
 */

'use client';

import Link from 'next/link';
import MainLayout from '@/components/layout/MainLayout';

export default function CompanyPage() {
    const sections = [
        {
            title: 'About Us',
            description: 'Learn about Cerletic Automation\'s mission and vision',
            href: '/company/about',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
            ),
        },
        {
            title: 'Policies',
            description: 'Company policies, remote work, and leave guidelines',
            href: '/company/policies',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
            ),
        },
        {
            title: 'Documents',
            description: 'Employee handbook, security guidelines, and more',
            href: '/company/documents',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z" />
                </svg>
            ),
        },
    ];

    return (
        <MainLayout>
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Company</h1>
                <p className="text-gray-600 mt-1">
                    Company information and resources
                </p>
            </div>

            {/* Section Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {sections.map((section) => (
                    <Link
                        key={section.href}
                        href={section.href}
                        className="card card-hover group"
                    >
                        <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center 
                            text-primary-600 mb-4 group-hover:bg-primary-600 group-hover:text-white 
                            transition-colors">
                            {section.icon}
                        </div>
                        <h2 className="text-lg font-semibold text-gray-900 mb-2">{section.title}</h2>
                        <p className="text-gray-600 text-sm">{section.description}</p>
                    </Link>
                ))}
            </div>
        </MainLayout>
    );
}
