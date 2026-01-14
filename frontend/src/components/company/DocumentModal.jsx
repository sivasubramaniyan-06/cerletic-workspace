/**
 * Document Modal
 * 
 * @description Modal for creating/editing documents
 * @author Cerletic Automation
 */

'use client';

import { useState, useEffect } from 'react';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';

const DOCUMENT_CATEGORIES = [
    { value: 'handbook', label: 'Employee Handbook' },
    { value: 'security', label: 'Security' },
    { value: 'finance', label: 'Finance' },
    { value: 'onboarding', label: 'Onboarding' },
    { value: 'training', label: 'Training' },
    { value: 'other', label: 'Other' }
];

export default function DocumentModal({ isOpen, onClose, document, onSave }) {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        url: '',
        documentCategory: 'handbook'
    });
    const [saving, setSaving] = useState(false);

    // Populate form when editing
    useEffect(() => {
        if (isOpen) {
            if (document) {
                // Parse content JSON
                let description = '';
                let url = '';
                let documentCategory = 'handbook';

                try {
                    const parsed = JSON.parse(document.content);
                    description = parsed.description || '';
                    url = parsed.url || '';
                    documentCategory = parsed.documentCategory || 'handbook';
                } catch {
                    description = document.content || '';
                }

                setFormData({
                    title: document.title || '',
                    description: description,
                    url: url,
                    documentCategory: documentCategory
                });
            } else {
                setFormData({
                    title: '',
                    description: '',
                    url: '',
                    documentCategory: 'handbook'
                });
            }
        }
    }, [isOpen, document]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.title.trim()) {
            return;
        }

        setSaving(true);
        try {
            const dataToSave = {
                key: document?.key || `document-${Date.now()}`,
                title: formData.title,
                description: formData.description,
                url: formData.url,
                documentCategory: formData.documentCategory
            };

            await onSave(dataToSave, !!document);
            onClose();
        } catch (error) {
            console.error('Error saving document:', error);
        } finally {
            setSaving(false);
        }
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={document ? 'Edit Document' : 'Add New Document'}
            size="lg"
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Document Title <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="e.g., Employee Handbook 2026"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Category
                    </label>
                    <select
                        value={formData.documentCategory}
                        onChange={(e) => setFormData({ ...formData, documentCategory: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                        {DOCUMENT_CATEGORIES.map((cat) => (
                            <option key={cat.value} value={cat.value}>
                                {cat.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Description
                    </label>
                    <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        rows={3}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                        placeholder="Brief description of the document..."
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Document URL / Link
                    </label>
                    <input
                        type="url"
                        value={formData.url}
                        onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="https://docs.google.com/..."
                    />
                    <p className="text-xs text-gray-500 mt-1">
                        Link to Google Drive, Dropbox, or other document hosting service
                    </p>
                </div>

                <div className="flex justify-end gap-3 pt-4">
                    <Button type="button" variant="secondary" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button type="submit" disabled={saving || !formData.title.trim()}>
                        {saving ? 'Saving...' : (document ? 'Update Document' : 'Create Document')}
                    </Button>
                </div>
            </form>
        </Modal>
    );
}
