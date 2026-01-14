/**
 * Company Hub Modals
 * 
 * @description Modal components for adding domains and events
 * @author Cerletic Automation
 */

'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import Input, { Textarea } from '@/components/ui/Input';
import Select from '@/components/ui/Select';

// Add Domain Modal
export function AddDomainModal({ isOpen, onClose, onAdd }) {
    const [formData, setFormData] = useState({
        name: '',
        icon: '📁',
        description: '',
        upcomingIdeas: '',
    });
    const [error, setError] = useState('');

    const iconOptions = [
        { value: '🌐', label: '🌐 Web' },
        { value: '🤖', label: '🤖 AI' },
        { value: '📱', label: '📱 Mobile' },
        { value: '🔧', label: '🔧 Tools' },
        { value: '💼', label: '💼 Business' },
        { value: '🔬', label: '🔬 Research' },
        { value: '🎨', label: '🎨 Design' },
        { value: '📊', label: '📊 Analytics' },
        { value: '🔒', label: '🔒 Security' },
        { value: '☁️', label: '☁️ Cloud' },
    ];

    const handleSubmit = () => {
        if (!formData.name.trim()) {
            setError('Domain name is required');
            return;
        }

        onAdd({
            name: formData.name.trim(),
            icon: formData.icon,
            description: formData.description.trim(),
            upcomingIdeas: formData.upcomingIdeas.split(',').map(s => s.trim()).filter(Boolean),
        });

        setFormData({ name: '', icon: '📁', description: '', upcomingIdeas: '' });
        setError('');
        onClose();
    };

    if (!isOpen) return null;

    return (
        <>
            <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl animate-scale-in" onClick={e => e.stopPropagation()}>
                    {/* Header */}
                    <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-t-2xl">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                🎯 Add New Domain
                            </h2>
                            <button onClick={onClose} className="p-2 rounded-full bg-white/20 hover:bg-white/30 text-white">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <p className="text-white/80 text-sm mt-1">Create a new focus area for your company</p>
                    </div>

                    {/* Form */}
                    <div className="p-6 space-y-4">
                        {error && (
                            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                                {error}
                            </div>
                        )}

                        <Input
                            label="Domain Name *"
                            value={formData.name}
                            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                            placeholder="e.g., Mobile Development"
                        />

                        <Select
                            label="Icon"
                            value={formData.icon}
                            onChange={(e) => setFormData(prev => ({ ...prev, icon: e.target.value }))}
                            options={iconOptions}
                        />

                        <Textarea
                            label="Description"
                            value={formData.description}
                            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                            placeholder="Brief description of this domain..."
                            rows={3}
                        />

                        <Input
                            label="Upcoming Ideas (comma separated)"
                            value={formData.upcomingIdeas}
                            onChange={(e) => setFormData(prev => ({ ...prev, upcomingIdeas: e.target.value }))}
                            placeholder="New App, Redesign, API Integration"
                        />
                    </div>

                    {/* Actions */}
                    <div className="p-6 border-t border-gray-100 flex gap-3 justify-end">
                        <Button variant="secondary" onClick={onClose}>Cancel</Button>
                        <Button variant="primary" onClick={handleSubmit} className="bg-gradient-to-r from-indigo-500 to-purple-500">
                            ✓ Add Domain
                        </Button>
                    </div>
                </div>
            </div>
        </>
    );
}

// Add Event Modal
export function AddEventModal({ isOpen, onClose, onAdd }) {
    const [formData, setFormData] = useState({
        title: '',
        date: '',
        type: 'Company',
        status: 'Upcoming',
        description: '',
        visibility: 'all',
    });
    const [error, setError] = useState('');

    const typeOptions = [
        { value: 'Product', label: '🚀 Product' },
        { value: 'Tech', label: '💻 Tech' },
        { value: 'Company', label: '🏢 Company' },
    ];

    const statusOptions = [
        { value: 'Upcoming', label: 'Upcoming' },
        { value: 'Planned', label: 'Planned' },
    ];

    const visibilityOptions = [
        { value: 'all', label: 'Everyone' },
        { value: 'founders', label: 'Founders Only' },
    ];

    const handleSubmit = () => {
        if (!formData.title.trim()) {
            setError('Event title is required');
            return;
        }
        if (!formData.date) {
            setError('Event date is required');
            return;
        }

        onAdd({
            title: formData.title.trim(),
            date: formData.date,
            type: formData.type,
            status: formData.status,
            description: formData.description.trim(),
            visibility: formData.visibility,
        });

        setFormData({ title: '', date: '', type: 'Company', status: 'Upcoming', description: '', visibility: 'all' });
        setError('');
        onClose();
    };

    if (!isOpen) return null;

    return (
        <>
            <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl animate-scale-in" onClick={e => e.stopPropagation()}>
                    {/* Header */}
                    <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-orange-500 to-amber-500 rounded-t-2xl">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                📅 Schedule Event
                            </h2>
                            <button onClick={onClose} className="p-2 rounded-full bg-white/20 hover:bg-white/30 text-white">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <p className="text-white/80 text-sm mt-1">Create a new company event or milestone</p>
                    </div>

                    {/* Form */}
                    <div className="p-6 space-y-4">
                        {error && (
                            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                                {error}
                            </div>
                        )}

                        <Input
                            label="Event Title *"
                            value={formData.title}
                            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                            placeholder="e.g., Q2 Planning Session"
                        />

                        <Input
                            label="Date *"
                            type="date"
                            value={formData.date}
                            onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <Select
                                label="Type"
                                value={formData.type}
                                onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
                                options={typeOptions}
                            />
                            <Select
                                label="Status"
                                value={formData.status}
                                onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value }))}
                                options={statusOptions}
                            />
                        </div>

                        <Textarea
                            label="Description"
                            value={formData.description}
                            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                            placeholder="Brief description of this event..."
                            rows={3}
                        />

                        <Select
                            label="Visibility"
                            value={formData.visibility}
                            onChange={(e) => setFormData(prev => ({ ...prev, visibility: e.target.value }))}
                            options={visibilityOptions}
                        />
                    </div>

                    {/* Actions */}
                    <div className="p-6 border-t border-gray-100 flex gap-3 justify-end">
                        <Button variant="secondary" onClick={onClose}>Cancel</Button>
                        <Button variant="primary" onClick={handleSubmit} className="bg-gradient-to-r from-orange-500 to-amber-500">
                            ✓ Schedule Event
                        </Button>
                    </div>
                </div>
            </div>
        </>
    );
}

// Domain Detail Modal
export function DomainDetailModal({ domain, projects, isOpen, onClose }) {
    if (!isOpen || !domain) return null;

    const domainProjects = projects || [];

    return (
        <>
            <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} />
            <div className="fixed inset-y-0 right-0 z-50 w-full max-w-lg">
                <div className="h-full bg-white shadow-2xl overflow-y-auto animate-slide-left">
                    {/* Header */}
                    <div className={`p-6 bg-gradient-to-r ${domain.color}`}>
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 text-white"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        <span className="text-5xl mb-4 block">{domain.icon}</span>
                        <h2 className="text-2xl font-bold text-white">{domain.name}</h2>
                        <p className="text-white/80 mt-1">{domain.description}</p>
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-6">
                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-gray-50 rounded-xl">
                                <p className="text-2xl font-bold text-gray-900">{domain.activeProjects || 0}</p>
                                <p className="text-sm text-gray-500">Active Projects</p>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-xl">
                                <p className="text-2xl font-bold text-gray-900">{domain.upcomingIdeas?.length || 0}</p>
                                <p className="text-sm text-gray-500">Upcoming Ideas</p>
                            </div>
                        </div>

                        {/* Upcoming Ideas */}
                        {domain.upcomingIdeas?.length > 0 && (
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-3">💡 Upcoming Ideas</h3>
                                <div className="flex flex-wrap gap-2">
                                    {domain.upcomingIdeas.map((idea, i) => (
                                        <span key={i} className={`px-3 py-1.5 rounded-lg text-sm font-medium ${domain.bgLight} ${domain.borderColor} border`}>
                                            {idea}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Projects */}
                        <div>
                            <h3 className="font-semibold text-gray-900 mb-3">📁 Projects in this Domain</h3>
                            {domainProjects.length === 0 ? (
                                <p className="text-gray-500 text-sm">No projects in this domain yet</p>
                            ) : (
                                <div className="space-y-2">
                                    {domainProjects.map((project) => (
                                        <div key={project.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                            <span className="font-medium text-gray-900">{project.name}</span>
                                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${project.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                                                }`}>
                                                {project.status}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
