/**
 * Policy Modal
 * 
 * @description Modal for creating/editing policies
 * @author Cerletic Automation
 */

'use client';

import { useState, useEffect } from 'react';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';

const POLICY_CATEGORIES = [
    { value: 'hr', label: 'HR' },
    { value: 'security', label: 'Security' },
    { value: 'leave', label: 'Leave' },
    { value: 'remote-work', label: 'Remote Work' },
    { value: 'conduct', label: 'Code of Conduct' },
    { value: 'other', label: 'Other' }
];

export default function PolicyModal({ isOpen, onClose, policy, onSave }) {
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        policyCategory: 'hr'
    });
    const [saving, setSaving] = useState(false);

    // Populate form when editing
    useEffect(() => {
        if (isOpen) {
            if (policy) {
                // Parse content if it contains category info
                let content = policy.content || '';
                let policyCategory = 'hr';

                try {
                    const parsed = JSON.parse(policy.content);
                    content = parsed.description || policy.content;
                    policyCategory = parsed.policyCategory || 'hr';
                } catch {
                    // Content is plain text
                }

                setFormData({
                    title: policy.title || '',
                    content: content,
                    policyCategory: policyCategory
                });
            } else {
                setFormData({
                    title: '',
                    content: '',
                    policyCategory: 'hr'
                });
            }
        }
    }, [isOpen, policy]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.title.trim()) {
            return;
        }

        setSaving(true);
        try {
            // Store content as JSON with category
            const dataToSave = {
                key: policy?.key || `policy-${Date.now()}`,
                title: formData.title,
                content: JSON.stringify({
                    description: formData.content,
                    policyCategory: formData.policyCategory
                })
            };

            await onSave(dataToSave, !!policy);
            onClose();
        } catch (error) {
            console.error('Error saving policy:', error);
        } finally {
            setSaving(false);
        }
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={policy ? 'Edit Policy' : 'Add New Policy'}
            size="lg"
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Policy Title <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="e.g., Remote Work Policy"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Category
                    </label>
                    <select
                        value={formData.policyCategory}
                        onChange={(e) => setFormData({ ...formData, policyCategory: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                        {POLICY_CATEGORIES.map((cat) => (
                            <option key={cat.value} value={cat.value}>
                                {cat.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Policy Description
                    </label>
                    <textarea
                        value={formData.content}
                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                        rows={6}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                        placeholder="Enter the policy details..."
                    />
                </div>

                <div className="flex justify-end gap-3 pt-4">
                    <Button type="button" variant="secondary" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button type="submit" disabled={saving || !formData.title.trim()}>
                        {saving ? 'Saving...' : (policy ? 'Update Policy' : 'Create Policy')}
                    </Button>
                </div>
            </form>
        </Modal>
    );
}
