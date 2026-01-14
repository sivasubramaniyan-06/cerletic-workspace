/**
 * Company Policies Page
 * 
 * @description List and manage company policies with role-based access
 * @author Cerletic Automation
 */

'use client';

import { useState } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import Button from '@/components/ui/Button';
import { useUser } from '@/context/UserContext';
import { useCompany } from '@/context/CompanyContext';
import { useToast } from '@/components/ui/Toast';
import PolicyModal from '@/components/company/PolicyModal';

// Category colors for visual distinction
const CATEGORY_STYLES = {
    hr: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'HR' },
    security: { bg: 'bg-red-100', text: 'text-red-700', label: 'Security' },
    leave: { bg: 'bg-green-100', text: 'text-green-700', label: 'Leave' },
    'remote-work': { bg: 'bg-purple-100', text: 'text-purple-700', label: 'Remote Work' },
    conduct: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'Code of Conduct' },
    other: { bg: 'bg-gray-100', text: 'text-gray-700', label: 'Other' }
};

export default function PoliciesPage() {
    const { isFounder } = useUser();
    const { policies, createPolicy, updatePolicy, deletePolicy, loading } = useCompany();
    const toast = useToast();

    const [showModal, setShowModal] = useState(false);
    const [editingPolicy, setEditingPolicy] = useState(null);
    const [deletingKey, setDeletingKey] = useState(null);

    // Parse policy content to extract description and category
    const parsePolicy = (policy) => {
        let description = policy.content || '';
        let policyCategory = 'other';

        try {
            const parsed = JSON.parse(policy.content);
            description = parsed.description || '';
            policyCategory = parsed.policyCategory || 'other';
        } catch {
            // Content is plain text
        }

        return { ...policy, description, policyCategory };
    };

    const handleSave = async (data, isEdit) => {
        try {
            if (isEdit) {
                await updatePolicy(data.key, data);
                toast.success('Policy updated successfully');
            } else {
                await createPolicy(data);
                toast.success('Policy created successfully');
            }
        } catch (error) {
            toast.error(`Failed to ${isEdit ? 'update' : 'create'} policy`);
            throw error;
        }
    };

    const handleDelete = async (key) => {
        if (!confirm('Are you sure you want to delete this policy?')) {
            return;
        }

        setDeletingKey(key);
        try {
            await deletePolicy(key);
            toast.success('Policy deleted successfully');
        } catch (error) {
            toast.error('Failed to delete policy');
        } finally {
            setDeletingKey(null);
        }
    };

    const openEditModal = (policy) => {
        setEditingPolicy(policy);
        setShowModal(true);
    };

    const openAddModal = () => {
        setEditingPolicy(null);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setEditingPolicy(null);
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
                    <h1 className="text-2xl font-bold text-gray-900">Company Policies</h1>
                    <p className="text-gray-600 mt-1">
                        Guidelines and policies for all employees
                    </p>
                </div>

                {/* Add button - Founder only */}
                {isFounder() && (
                    <Button onClick={openAddModal}>
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Add Policy
                    </Button>
                )}
            </div>

            {/* Policies List */}
            {policies.length === 0 ? (
                <div className="card text-center py-12">
                    <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No Policies Yet</h3>
                    <p className="text-gray-500 mb-4">
                        {isFounder()
                            ? 'Get started by creating your first company policy.'
                            : 'No policies have been added yet.'}
                    </p>
                    {isFounder() && (
                        <Button onClick={openAddModal}>Create First Policy</Button>
                    )}
                </div>
            ) : (
                <div className="space-y-4">
                    {policies.map((rawPolicy) => {
                        const policy = parsePolicy(rawPolicy);
                        const categoryStyle = CATEGORY_STYLES[policy.policyCategory] || CATEGORY_STYLES.other;

                        return (
                            <div key={policy.key || policy.id} className="card group">
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h2 className="text-lg font-semibold text-gray-900">
                                                {policy.title}
                                            </h2>
                                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${categoryStyle.bg} ${categoryStyle.text}`}>
                                                {categoryStyle.label}
                                            </span>
                                        </div>
                                        <p className="text-gray-600">{policy.description}</p>
                                        {policy.updated_at && (
                                            <p className="text-xs text-gray-400 mt-3">
                                                Last updated: {new Date(policy.updated_at).toLocaleDateString('en-US', {
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric'
                                                })}
                                            </p>
                                        )}
                                    </div>

                                    {/* Actions - Founder only */}
                                    {isFounder() && (
                                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={() => openEditModal(rawPolicy)}
                                                className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                                                title="Edit policy"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                </svg>
                                            </button>
                                            <button
                                                onClick={() => handleDelete(policy.key)}
                                                disabled={deletingKey === policy.key}
                                                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                                                title="Delete policy"
                                            >
                                                {deletingKey === policy.key ? (
                                                    <div className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin" />
                                                ) : (
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                )}
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Policy Modal */}
            <PolicyModal
                isOpen={showModal}
                onClose={closeModal}
                policy={editingPolicy}
                onSave={handleSave}
            />
        </MainLayout>
    );
}
