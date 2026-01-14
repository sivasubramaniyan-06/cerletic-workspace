/**
 * Company Documents Page
 * 
 * @description List and manage internal documents with role-based access
 * @author Cerletic Automation
 */

'use client';

import { useState } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import Button from '@/components/ui/Button';
import { useUser } from '@/context/UserContext';
import { useCompany } from '@/context/CompanyContext';
import { useToast } from '@/components/ui/Toast';
import DocumentModal from '@/components/company/DocumentModal';

// Category colors for visual distinction
const CATEGORY_STYLES = {
    handbook: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'Handbook' },
    security: { bg: 'bg-red-100', text: 'text-red-700', label: 'Security' },
    finance: { bg: 'bg-green-100', text: 'text-green-700', label: 'Finance' },
    onboarding: { bg: 'bg-purple-100', text: 'text-purple-700', label: 'Onboarding' },
    training: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'Training' },
    other: { bg: 'bg-gray-100', text: 'text-gray-700', label: 'Other' }
};

export default function DocumentsPage() {
    const { isFounder } = useUser();
    const { documents, createDocument, updateDocument, deleteDocument, loading } = useCompany();
    const toast = useToast();

    const [showModal, setShowModal] = useState(false);
    const [editingDocument, setEditingDocument] = useState(null);
    const [deletingKey, setDeletingKey] = useState(null);

    // Parse document content to extract description, url, and category
    const parseDocument = (doc) => {
        let description = '';
        let url = '';
        let documentCategory = 'other';

        try {
            const parsed = JSON.parse(doc.content);
            description = parsed.description || '';
            url = parsed.url || '';
            documentCategory = parsed.documentCategory || 'other';
        } catch {
            description = doc.content || '';
        }

        return { ...doc, description, url, documentCategory };
    };

    const handleSave = async (data, isEdit) => {
        try {
            if (isEdit) {
                await updateDocument(data.key, data);
                toast.success('Document updated successfully');
            } else {
                await createDocument(data);
                toast.success('Document created successfully');
            }
        } catch (error) {
            toast.error(`Failed to ${isEdit ? 'update' : 'create'} document`);
            throw error;
        }
    };

    const handleDelete = async (key) => {
        if (!confirm('Are you sure you want to delete this document?')) {
            return;
        }

        setDeletingKey(key);
        try {
            await deleteDocument(key);
            toast.success('Document deleted successfully');
        } catch (error) {
            toast.error('Failed to delete document');
        } finally {
            setDeletingKey(null);
        }
    };

    const openEditModal = (doc) => {
        setEditingDocument(doc);
        setShowModal(true);
    };

    const openAddModal = () => {
        setEditingDocument(null);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setEditingDocument(null);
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
                    <h1 className="text-2xl font-bold text-gray-900">Internal Documents</h1>
                    <p className="text-gray-600 mt-1">
                        Important company documents and resources
                    </p>
                </div>

                {/* Add button - Founder only */}
                {isFounder() && (
                    <Button onClick={openAddModal}>
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Add Document
                    </Button>
                )}
            </div>

            {/* Documents Grid */}
            {documents.length === 0 ? (
                <div className="card text-center py-12">
                    <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                            d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z" />
                    </svg>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No Documents Yet</h3>
                    <p className="text-gray-500 mb-4">
                        {isFounder()
                            ? 'Get started by uploading your first document.'
                            : 'No documents have been added yet.'}
                    </p>
                    {isFounder() && (
                        <Button onClick={openAddModal}>Add First Document</Button>
                    )}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {documents.map((rawDoc) => {
                        const doc = parseDocument(rawDoc);
                        const categoryStyle = CATEGORY_STYLES[doc.documentCategory] || CATEGORY_STYLES.other;

                        return (
                            <div key={doc.key || doc.id} className="card card-hover group relative">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                                d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="font-semibold text-gray-900 truncate">{doc.title}</h3>
                                        </div>
                                        <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${categoryStyle.bg} ${categoryStyle.text} mb-2`}>
                                            {categoryStyle.label}
                                        </span>
                                        <p className="text-sm text-gray-600 line-clamp-2">{doc.description}</p>

                                        {/* Document URL - View/Download */}
                                        {doc.url && (
                                            <a
                                                href={doc.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700 mt-3"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                                </svg>
                                                View Document
                                            </a>
                                        )}

                                        {doc.updated_at && (
                                            <p className="text-xs text-gray-400 mt-2">
                                                Updated: {new Date(doc.updated_at).toLocaleDateString('en-US', {
                                                    year: 'numeric',
                                                    month: 'short'
                                                })}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Actions - Founder only */}
                                {isFounder() && (
                                    <div className="absolute top-4 right-4 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                            onClick={() => openEditModal(rawDoc)}
                                            className="p-1.5 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                                            title="Edit document"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                            </svg>
                                        </button>
                                        <button
                                            onClick={() => handleDelete(doc.key)}
                                            disabled={deletingKey === doc.key}
                                            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                                            title="Delete document"
                                        >
                                            {deletingKey === doc.key ? (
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
                        );
                    })}
                </div>
            )}

            {/* Document Modal */}
            <DocumentModal
                isOpen={showModal}
                onClose={closeModal}
                document={editingDocument}
                onSave={handleSave}
            />
        </MainLayout>
    );
}
