/**
 * Announcement Form Component
 * 
 * @author Cerletic Automation
 */

'use client';

import { useState } from 'react';
import Input, { Textarea } from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';

export default function AnnouncementForm({ onSubmit, loading }) {
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        priority: 'normal',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    const priorities = [
        { value: 'normal', label: 'Normal' },
        { value: 'important', label: 'Important' },
        { value: 'critical', label: 'Critical' },
    ];

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <Input
                label="Title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Announcement title"
                required
            />

            <Textarea
                label="Content"
                name="content"
                value={formData.content}
                onChange={handleChange}
                placeholder="Write your announcement..."
                rows={6}
                required
            />

            <Select
                label="Priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                options={priorities}
            />

            <div className="flex justify-end gap-3 pt-4">
                <Button type="button" variant="secondary" onClick={() => window.history.back()}>
                    Cancel
                </Button>
                <Button type="submit" variant="primary" loading={loading}>
                    Post Announcement
                </Button>
            </div>
        </form>
    );
}
