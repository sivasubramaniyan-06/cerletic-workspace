/**
 * Employee Detail Panel Component
 * 
 * @description Full profile view with edit capability for Founders
 * Uses CompleteProfileContext for bi-directional sync
 * 
 * @author Cerletic Automation
 */

'use client';

import { useState, useEffect } from 'react';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Input, { Textarea } from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import { useAppData } from '@/context/AppDataContext';
import { useCompleteProfile } from './CompleteProfileContext';
import { useToast } from '@/components/ui/Toast';

export default function EmployeeDetailPanel({ employee, isOpen, onClose }) {
    const { getEmployeeTasks, getEmployeeProjects, projects, updateEmployee, toggleEmployeeStatus } = useAppData();
    const { profiles, updateBasicInfo, updateProfessionalInfo, updateAddressInfo } = useCompleteProfile();
    const toast = useToast();

    const [isEditing, setIsEditing] = useState(false);
    const [activeTab, setActiveTab] = useState('biodata');
    const [formData, setFormData] = useState({});

    // Get profile from context
    const profile = employee ? (profiles[employee.id] || {}) : {};

    // Initialize form data when employee changes
    useEffect(() => {
        if (employee) {
            setFormData({
                name: employee.name || '',
                email: employee.email || '',
                phone: profile.basic?.phone || '',
                department: employee.department || '',
                role: employee.role || 'employee',
                location: profile.address?.current?.city || '',
                bio: profile.basic?.bio || '',
                yearsOfExperience: profile.professional?.totalExperience?.years || 0,
                skills: profile.professional?.primarySkills?.join(', ') || '',
            });
        }
    }, [employee, profile]);

    // Close on escape
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                if (isEditing) {
                    setIsEditing(false);
                } else {
                    onClose();
                }
            }
        };
        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = '';
        };
    }, [isOpen, onClose, isEditing]);

    if (!isOpen || !employee) return null;

    const employeeTasks = getEmployeeTasks(employee.id);
    const employeeProjects = getEmployeeProjects(employee.id);
    const completedTasks = employeeTasks.filter(t => t.status === 'completed').length;
    const inProgressTasks = employeeTasks.filter(t => t.status === 'in-progress').length;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = () => {
        // Update base employee data in AppDataContext
        updateEmployee(employee.id, {
            name: formData.name,
            email: formData.email,
            department: formData.department,
            role: formData.role,
        });

        // Update profile in CompleteProfileContext - THIS IS THE FIX
        updateBasicInfo(employee.id, {
            phone: formData.phone,
            bio: formData.bio,
        });

        updateAddressInfo(employee.id, {
            current: {
                ...(profile.address?.current || {}),
                city: formData.location,
            },
        });

        updateProfessionalInfo(employee.id, {
            totalExperience: {
                years: parseInt(formData.yearsOfExperience) || 0,
                months: profile.professional?.totalExperience?.months || 0
            },
            primarySkills: formData.skills.split(',').map(s => s.trim()).filter(Boolean),
        });

        setIsEditing(false);
        toast.success('Employee profile updated successfully!');
    };

    const handleToggleStatus = () => {
        toggleEmployeeStatus(employee.id);
        toast.success(`Employee ${employee.status === 'active' ? 'deactivated' : 'activated'}`);
    };

    const tabs = [
        { id: 'biodata', label: 'Biodata' },
        { id: 'company', label: 'Company' },
        { id: 'projects', label: 'Projects' },
    ];

    const departments = [
        { value: 'Engineering', label: 'Engineering' },
        { value: 'Design', label: 'Design' },
        { value: 'Marketing', label: 'Marketing' },
        { value: 'Sales', label: 'Sales' },
        { value: 'Operations', label: 'Operations' },
        { value: 'Executive', label: 'Executive' },
        { value: 'HR', label: 'Human Resources' },
        { value: 'Finance', label: 'Finance' },
    ];

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/50 z-50 animate-fade-in"
                onClick={onClose}
            />

            {/* Panel */}
            <div className="fixed inset-y-0 right-0 z-50 w-full max-w-2xl overflow-hidden">
                <div className="h-full bg-white shadow-2xl animate-slide-left overflow-y-auto">
                    {/* Header */}
                    <div className={`relative p-6 bg-gradient-to-r ${profile.profileColor || employee.color || 'from-gray-500 to-slate-600'}`}>
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                        >
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        <div className="flex items-center gap-4">
                            <div className="p-1.5 rounded-full bg-white/20">
                                <Avatar name={employee.name} size="xl" />
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                    <h2 className="text-2xl font-bold text-white">{employee.name}</h2>
                                    {employee.role === 'founder' && (
                                        <span className="px-2 py-0.5 bg-white/20 rounded-full text-xs text-white font-medium">
                                            Founder
                                        </span>
                                    )}
                                </div>
                                <p className="text-white/80">{employee.department}</p>
                                <p className="text-white/60 text-sm">{employee.email}</p>
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-4 gap-3 mt-6">
                            <QuickStat value={employeeProjects.length} label="Projects" />
                            <QuickStat value={employeeTasks.length} label="Tasks" />
                            <QuickStat value={completedTasks} label="Completed" />
                            <QuickStat value={`${employee.profileCompletion || 0}%`} label="Profile" />
                        </div>
                    </div>

                    {/* Actions Bar */}
                    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50">
                        <div className="flex gap-2">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === tab.id
                                        ? `bg-gradient-to-r ${profile.profileColor || employee.color || 'from-gray-500 to-slate-600'} text-white`
                                        : 'bg-white text-gray-600 hover:bg-gray-100'
                                        }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                        <div className="flex gap-2">
                            {!isEditing ? (
                                <>
                                    <Button variant="secondary" size="sm" onClick={handleToggleStatus}>
                                        {employee.status === 'active' ? 'Deactivate' : 'Activate'}
                                    </Button>
                                    <Button variant="primary" size="sm" onClick={() => setIsEditing(true)}>
                                        Edit Profile
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <Button variant="secondary" size="sm" onClick={() => setIsEditing(false)}>
                                        Cancel
                                    </Button>
                                    <Button variant="primary" size="sm" onClick={handleSave}>
                                        Save Changes
                                    </Button>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                        {activeTab === 'biodata' && (
                            <BiodataSection
                                employee={employee}
                                profile={profile}
                                formData={formData}
                                isEditing={isEditing}
                                onChange={handleChange}
                                departments={departments}
                            />
                        )}
                        {activeTab === 'company' && (
                            <CompanySection employee={employee} profile={profile} projects={employeeProjects} />
                        )}
                        {activeTab === 'projects' && (
                            <ProjectsSection
                                employee={employee}
                                profile={profile}
                                employeeProjects={employeeProjects}
                                allProjects={projects}
                                tasks={employeeTasks}
                            />
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

function QuickStat({ value, label }) {
    return (
        <div className="text-center p-2 bg-white/10 rounded-lg">
            <p className="text-xl font-bold text-white">{value}</p>
            <p className="text-xs text-white/70">{label}</p>
        </div>
    );
}

function BiodataSection({ employee, profile, formData, isEditing, onChange, departments }) {
    if (isEditing) {
        return (
            <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <Input label="Full Name" name="name" value={formData.name} onChange={onChange} />
                    <Input label="Email" name="email" type="email" value={formData.email} onChange={onChange} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <Input label="Phone" name="phone" value={formData.phone} onChange={onChange} />
                    <Input label="Location" name="location" value={formData.location} onChange={onChange} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <Select label="Department" name="department" value={formData.department} onChange={onChange} options={departments} />
                    <Input label="Years of Experience" name="yearsOfExperience" type="number" value={formData.yearsOfExperience} onChange={onChange} />
                </div>
                <Input label="Skills (comma separated)" name="skills" value={formData.skills} onChange={onChange} placeholder="React, Node.js, TypeScript" />
                <Textarea label="Bio" name="bio" value={formData.bio} onChange={onChange} rows={4} placeholder="Tell us about yourself..." />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Bio */}
            {profile.basic?.bio && (
                <div className={`p-4 rounded-xl ${profile.bgLight || 'bg-gray-50'}`}>
                    <p className="text-gray-700">{profile.basic.bio}</p>
                </div>
            )}

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-6">
                <InfoItem icon="📧" label="Email" value={employee.email} />
                <InfoItem icon="📱" label="Phone" value={profile.basic?.phone || 'Not set'} />
                <InfoItem icon="📍" label="Location" value={profile.address?.current?.city || 'Not set'} />
                <InfoItem icon="💼" label="Department" value={employee.department} />
                <InfoItem icon="⏱️" label="Experience" value={`${profile.professional?.totalExperience?.years || 0} years`} />
                <InfoItem icon="🎯" label="Role" value={employee.role === 'founder' ? 'Founder' : 'Employee'} />
            </div>

            {/* Skills */}
            {profile.professional?.primarySkills?.length > 0 && (
                <div>
                    <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Skills</h4>
                    <div className="flex flex-wrap gap-2">
                        {profile.professional.primarySkills.map((skill, i) => (
                            <span
                                key={i}
                                className={`px-3 py-1.5 rounded-lg text-sm font-medium ${profile.bgLight || 'bg-gray-100'} ${profile.textColor || 'text-gray-700'} border ${profile.borderColor || 'border-gray-200'}`}
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

function InfoItem({ icon, label, value }) {
    return (
        <div className="flex items-start gap-3">
            <span className="text-lg">{icon}</span>
            <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">{label}</p>
                <p className="font-medium text-gray-900">{value}</p>
            </div>
        </div>
    );
}

function CompanySection({ employee, profile, projects }) {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
                <InfoItem icon="🆔" label="Employee ID" value={`CRL-${String(employee.id).padStart(3, '0')}`} />
                <InfoItem icon="📅" label="Join Date" value={profile.basic?.joinDate || 'Not set'} />
                <InfoItem icon="⚡" label="Status" value={employee.status === 'active' ? 'Active' : 'Inactive'} />
                <InfoItem icon="👤" label="Reporting To" value={profile.reportingTo ? `CRL-${String(profile.reportingTo).padStart(3, '0')}` : 'N/A'} />
            </div>

            <div>
                <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Current Projects</h4>
                {projects.length === 0 ? (
                    <p className="text-gray-500">No projects assigned</p>
                ) : (
                    <div className="space-y-2">
                        {projects.map((project) => (
                            <div key={project.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <span className="font-medium text-gray-900">{project.name}</span>
                                <span className={`px-2 py-0.5 rounded-full text-xs ${project.status === 'active' ? 'bg-green-100 text-green-700' :
                                    project.status === 'completed' ? 'bg-blue-100 text-blue-700' :
                                        'bg-yellow-100 text-yellow-700'
                                    }`}>
                                    {project.status}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

function ProjectsSection({ employee, profile, employeeProjects, tasks }) {
    // Group tasks by project
    const projectsWithTasks = employeeProjects.map(project => {
        const projectTasks = tasks.filter(t => t.projectId === project.id);
        const completed = projectTasks.filter(t => t.status === 'completed').length;
        const progress = projectTasks.length > 0 ? Math.round((completed / projectTasks.length) * 100) : 0;

        return { ...project, tasks: projectTasks, progress };
    });

    return (
        <div className="space-y-4">
            {projectsWithTasks.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No projects assigned</p>
            ) : (
                projectsWithTasks.map((project) => (
                    <div key={project.id} className={`p-4 rounded-xl ${profile.bgLight || 'bg-gray-50'} border ${profile.borderColor || 'border-gray-200'}`}>
                        <div className="flex items-start justify-between mb-3">
                            <div>
                                <h4 className="font-semibold text-gray-900">{project.name}</h4>
                                <p className="text-sm text-gray-500">{project.tasks.length} tasks assigned</p>
                            </div>
                            <span className={`px-2 py-0.5 rounded-full text-xs ${project.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                                }`}>
                                {project.status}
                            </span>
                        </div>

                        {/* Progress */}
                        <div className="mb-3">
                            <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                                <span>Progress</span>
                                <span className="font-medium">{project.progress}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                    className={`h-full rounded-full bg-gradient-to-r ${profile.profileColor || 'from-gray-400 to-gray-500'}`}
                                    style={{ width: `${project.progress}%` }}
                                />
                            </div>
                        </div>

                        {/* Task List */}
                        {project.tasks.length > 0 && (
                            <div className="space-y-1.5">
                                {project.tasks.slice(0, 3).map((task) => (
                                    <div key={task.id} className="flex items-center justify-between py-1.5 px-2 bg-white rounded text-sm">
                                        <span className="text-gray-700 truncate">{task.title}</span>
                                        <span className={`text-xs px-1.5 py-0.5 rounded ${task.status === 'completed' ? 'bg-green-100 text-green-700' :
                                            task.status === 'in-progress' ? 'bg-yellow-100 text-yellow-700' :
                                                'bg-gray-100 text-gray-600'
                                            }`}>
                                            {task.status}
                                        </span>
                                    </div>
                                ))}
                                {project.tasks.length > 3 && (
                                    <p className="text-xs text-gray-500 text-center pt-1">
                                        +{project.tasks.length - 3} more tasks
                                    </p>
                                )}
                            </div>
                        )}
                    </div>
                ))
            )}
        </div>
    );
}
