/**
 * About Us Page
 * 
 * @description Company About page with edit capability for founders
 * @author Cerletic Automation
 */

'use client';

import { useState } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import Button from '@/components/ui/Button';
import { useUser } from '@/context/UserContext';
import { useCompany } from '@/context/CompanyContext';
import { useToast } from '@/components/ui/Toast';
import AboutEditModal from '@/components/company/AboutEditModal';

export default function AboutPage() {
    const { isFounder } = useUser();
    const { about, updateAbout, loading } = useCompany();
    const toast = useToast();
    const [showEditModal, setShowEditModal] = useState(false);

    const handleSave = async (data) => {
        try {
            await updateAbout(data);
            toast.success('About Us updated successfully');
        } catch (error) {
            toast.error('Failed to update About Us');
            throw error;
        }
    };

    // Parse content for display (split by line breaks)
    const renderContent = (content) => {
        if (!content) return null;
        return content.split('\n').map((paragraph, index) => (
            paragraph.trim() && (
                <p key={index} className="text-gray-600 mb-4 last:mb-0">
                    {paragraph}
                </p>
            )
        ));
    };

    if (loading) {
        return (
            <MainLayout>
                <div className="flex items-center justify-center h-64">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            {/* Page Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        {about?.title || 'About Us'}
                    </h1>
                    <p className="text-gray-600 mt-1">
                        Learn about Cerletic Automation
                    </p>
                </div>

                {/* Edit button - Founder only */}
                {isFounder() && (
                    <Button onClick={() => setShowEditModal(true)}>
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Edit
                    </Button>
                )}
            </div>

            {/* Content Card */}
            <div className="card">
                <div className="space-y-6">
                    {/* Company Logo/Icon */}
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl 
                        flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                        C
                    </div>

                    {/* Mission Section */}
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                            <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                    d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                            Our Mission
                        </h2>
                        <div className="prose prose-gray max-w-none">
                            {about?.content ? (
                                renderContent(about.content)
                            ) : (
                                <p className="text-gray-500 italic">
                                    No content yet. {isFounder() && 'Click Edit to add company information.'}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Company Info */}
                    <div className="pt-6 border-t border-gray-100">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">Company Details</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Company Name</p>
                                    <p className="font-medium text-gray-900">Cerletic Automation</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Location</p>
                                    <p className="font-medium text-gray-900">India</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                            d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Industry</p>
                                    <p className="font-medium text-gray-900">Technology & Automation</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                                    <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Founded</p>
                                    <p className="font-medium text-gray-900">2024</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Edit Modal */}
            <AboutEditModal
                isOpen={showEditModal}
                onClose={() => setShowEditModal(false)}
                about={about}
                onSave={handleSave}
            />
        </MainLayout>
    );
}
