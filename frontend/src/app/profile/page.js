/**
 * Complete Employee Profile Page
 * 
 * @description Full-featured employee profile page with multi-section editing
 * Uses CompleteProfileContext for bi-directional sync
 * 
 * @route /profile
 * @access Employee & Founder (viewing own profile)
 * @author Cerletic Automation
 */

'use client';

import { useState, useEffect } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import Avatar from '@/components/ui/Avatar';
import Button from '@/components/ui/Button';
import Input, { Textarea } from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import { useAppData } from '@/context/AppDataContext';
import { useUser } from '@/context/UserContext';
import { useToast } from '@/components/ui/Toast';
import { useCompleteProfile } from '@/components/employees/profile/CompleteProfileContext';
import {
    ProfileCompletion,
    ProfileSection,
    InfoRow,
    SkillTag,
    DomainBadge,
    CareerEntry,
    LastUpdated,
} from '@/components/employees/profile/ProfileSections';
import { availableDomains, calculateProfileCompletion } from '@/components/employees/profile/completeProfileData';

export default function ProfilePage() {
    const { userRole } = useUser();
    const { employees, getEmployeeTasks, getEmployeeProjects, updateEmployee } = useAppData();
    const { profiles, updateBasicInfo, updateAddressInfo, updateProfessionalInfo, addCareerEntry, deleteCareerEntry } = useCompleteProfile();
    const toast = useToast();

    // Get current employee ID (demo: 2 for employee, 1 for founder)
    const employeeId = userRole === 'founder' ? 1 : 2;
    const baseEmployee = employees.find(e => e.id === employeeId);

    // READ FROM CONTEXT - This is the fix for persistence
    const profileData = profiles[employeeId] || {};

    const [activeTab, setActiveTab] = useState('overview');

    // Calculate profile completion from context data
    const profileCompletion = calculateProfileCompletion(profileData, baseEmployee);
    const employeeTasks = getEmployeeTasks(employeeId);
    const employeeProjects = getEmployeeProjects(employeeId);

    const tabs = [
        { id: 'overview', label: 'Overview', icon: '👤' },
        { id: 'personal', label: 'Personal', icon: '📝' },
        { id: 'professional', label: 'Professional', icon: '💼' },
        { id: 'career', label: 'Career History', icon: '📈' },
        { id: 'company', label: 'Company', icon: '🏢' },
    ];

    if (!baseEmployee) {
        return (
            <MainLayout>
                <div className="text-center py-12">
                    <p className="text-gray-500">Profile not found</p>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            {/* Profile Header - Enhanced with colorful gradient */}
            <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${profileData.profileColor || 'from-indigo-500 via-purple-500 to-pink-500'} p-8 mb-8 shadow-xl`}>
                <div className="absolute inset-0 opacity-20">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <pattern id="pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                                <circle cx="20" cy="20" r="3" fill="white" />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#pattern)" />
                    </svg>
                </div>

                <div className="relative z-10">
                    <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                        {/* Avatar & Basic Info */}
                        <div className="flex items-center gap-5">
                            <div className="p-3 rounded-full bg-white/25 shadow-lg">
                                <Avatar name={baseEmployee.name} size="xl" />
                            </div>
                            <div>
                                <div className="flex items-center gap-3 flex-wrap">
                                    <h1 className="text-3xl font-bold text-white drop-shadow-sm">{baseEmployee.name}</h1>
                                    {baseEmployee.role === 'founder' && (
                                        <span className="px-3 py-1 bg-yellow-400/30 rounded-full text-sm text-yellow-100 font-medium border border-yellow-300/30">
                                            ⭐ Founder
                                        </span>
                                    )}
                                </div>
                                <p className="text-white/90 mt-1 font-medium">{baseEmployee.department} • {baseEmployee.email}</p>
                                <div className="flex items-center gap-2 mt-2">
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${baseEmployee.status === 'active'
                                        ? 'bg-green-400/30 text-green-100 border border-green-300/30'
                                        : 'bg-red-400/30 text-red-100 border border-red-300/30'}`}>
                                        {baseEmployee.status === 'active' ? '● Active' : '○ Inactive'}
                                    </span>
                                    <span className="text-white/70 text-xs bg-white/10 px-2 py-1 rounded-full">
                                        ID: CRL-{String(employeeId).padStart(3, '0')}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="flex-1 grid grid-cols-4 gap-4 lg:pl-8">
                            <QuickStat value={profileCompletion} label="Profile %" icon="📊" />
                            <QuickStat value={employeeProjects.length} label="Projects" icon="📁" />
                            <QuickStat value={employeeTasks.length} label="Tasks" icon="📋" />
                            <QuickStat
                                value={`${profileData.professional?.totalExperience?.years || 0}y`}
                                label="Experience"
                                icon="⏱️"
                            />
                        </div>
                    </div>

                    {/* Last Updated */}
                    {profileData.lastUpdated && (
                        <div className="mt-4">
                            <LastUpdated timestamp={profileData.lastUpdated} />
                        </div>
                    )}
                </div>
            </div>

            {/* Tab Navigation - Enhanced with colors */}
            <div className="flex flex-wrap gap-2 mb-6 bg-white rounded-2xl p-3 border border-gray-100 shadow-sm">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${activeTab === tab.id
                            ? `bg-gradient-to-r ${profileData.profileColor || 'from-indigo-500 to-purple-600'} text-white shadow-md transform scale-[1.02]`
                            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                            }`}
                    >
                        <span className="text-lg">{tab.icon}</span>
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    {activeTab === 'overview' && (
                        <OverviewTab
                            employee={baseEmployee}
                            profile={profileData}
                            tasks={employeeTasks}
                            projects={employeeProjects}
                        />
                    )}
                    {activeTab === 'personal' && (
                        <PersonalTab
                            employee={baseEmployee}
                            employeeId={employeeId}
                            profile={profileData}
                            updateBasicInfo={updateBasicInfo}
                            updateAddressInfo={updateAddressInfo}
                            updateEmployee={updateEmployee}
                        />
                    )}
                    {activeTab === 'professional' && (
                        <ProfessionalTab
                            employeeId={employeeId}
                            profile={profileData}
                            updateProfessionalInfo={updateProfessionalInfo}
                        />
                    )}
                    {activeTab === 'career' && (
                        <CareerTab
                            employeeId={employeeId}
                            profile={profileData}
                            addCareerEntry={addCareerEntry}
                            deleteCareerEntry={deleteCareerEntry}
                        />
                    )}
                    {activeTab === 'company' && (
                        <CompanyTab
                            employee={baseEmployee}
                            profile={profileData}
                            tasks={employeeTasks}
                            projects={employeeProjects}
                        />
                    )}
                </div>

                {/* Sidebar - Enhanced styling */}
                <div className="space-y-6">
                    <ProfileCompletion
                        percentage={profileCompletion}
                        color={profileData.profileColor}
                    />

                    {/* Quick Info - Enhanced */}
                    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <span className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center text-white text-sm">ℹ️</span>
                            Quick Info
                        </h3>
                        <div className="space-y-3">
                            <InfoRow label="Email" value={baseEmployee.email} icon="📧" />
                            <InfoRow label="Phone" value={profileData.basic?.phone} icon="📱" />
                            <InfoRow label="Location" value={profileData.address?.current?.city} icon="📍" />
                            <InfoRow label="Department" value={baseEmployee.department} icon="🏢" />
                        </div>
                    </div>

                    {/* Top Skills - Enhanced */}
                    {profileData.professional?.primarySkills?.length > 0 && (
                        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <span className="w-8 h-8 bg-gradient-to-br from-amber-500 to-orange-500 rounded-lg flex items-center justify-center text-white text-sm">⚡</span>
                                Top Skills
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {profileData.professional.primarySkills.slice(0, 5).map((skill, i) => (
                                    <SkillTag key={i} skill={skill} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
}

// Quick Stat Component - Enhanced
function QuickStat({ value, label, icon }) {
    return (
        <div className="text-center p-4 bg-white/15 rounded-xl backdrop-blur-sm border border-white/20 hover:bg-white/25 transition-colors">
            <span className="text-2xl">{icon}</span>
            <p className="text-2xl font-bold text-white mt-1 drop-shadow">{value}</p>
            <p className="text-xs text-white/80 font-medium">{label}</p>
        </div>
    );
}

// Overview Tab - Enhanced colors
function OverviewTab({ employee, profile, tasks, projects }) {
    const completedTasks = tasks.filter(t => t.status === 'completed').length;

    return (
        <>
            {/* Bio */}
            {profile.basic?.bio && (
                <ProfileSection title="About Me" icon="💬" color={profile.textColor}>
                    <p className={`p-4 rounded-xl ${profile.bgLight || 'bg-gradient-to-r from-gray-50 to-gray-100'} text-gray-700 border border-gray-100`}>
                        {profile.basic.bio}
                    </p>
                </ProfileSection>
            )}

            {/* Domains */}
            {profile.professional?.domains?.length > 0 && (
                <ProfileSection title="Domains" icon="🎯" color={profile.textColor}>
                    <div className="flex flex-wrap gap-2">
                        {profile.professional.domains.map((domain, i) => (
                            <DomainBadge key={i} domain={domain} color={profile.profileColor} />
                        ))}
                    </div>
                </ProfileSection>
            )}

            {/* Active Projects */}
            <ProfileSection title="Current Projects" icon="📁" color={profile.textColor}>
                {projects.length === 0 ? (
                    <p className="text-gray-500">No active projects</p>
                ) : (
                    <div className="space-y-3">
                        {projects.map((project) => {
                            const projectTasks = tasks.filter(t => t.projectId === project.id);
                            const completed = projectTasks.filter(t => t.status === 'completed').length;
                            const progress = projectTasks.length > 0 ? Math.round((completed / projectTasks.length) * 100) : 0;

                            return (
                                <div key={project.id} className={`p-4 rounded-xl ${profile.bgLight || 'bg-gradient-to-r from-gray-50 to-gray-100'} border border-gray-100`}>
                                    <div className="flex justify-between mb-2">
                                        <h4 className="font-semibold text-gray-900">{project.name}</h4>
                                        <span className="text-sm font-bold text-gray-600">{progress}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                                        <div
                                            className={`h-full rounded-full bg-gradient-to-r ${profile.profileColor || 'from-blue-500 to-cyan-500'} transition-all duration-500`}
                                            style={{ width: `${progress}%` }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </ProfileSection>

            {/* Task Summary - Enhanced colors */}
            <ProfileSection title="Task Summary" icon="📋" color={profile.textColor}>
                <div className="grid grid-cols-3 gap-4">
                    <StatCard label="To Do" value={tasks.filter(t => t.status === 'todo').length} color="from-gray-400 to-gray-500" />
                    <StatCard label="In Progress" value={tasks.filter(t => t.status === 'in-progress').length} color="from-amber-400 to-orange-500" />
                    <StatCard label="Completed" value={completedTasks} color="from-green-400 to-emerald-500" />
                </div>
            </ProfileSection>
        </>
    );
}

// StatCard - Enhanced with gradients
function StatCard({ label, value, color }) {
    return (
        <div className="text-center p-5 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${color} mx-auto mb-3`} />
            <p className="text-3xl font-bold text-gray-900">{value}</p>
            <p className="text-xs text-gray-500 font-medium mt-1">{label}</p>
        </div>
    );
}

// Personal Tab - FIXED: Full Name & Email now editable and saved properly
function PersonalTab({ employee, employeeId, profile, updateBasicInfo, updateAddressInfo, updateEmployee }) {
    const toast = useToast();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        fullName: employee.name || '',
        email: employee.email || '',
        phone: profile.basic?.phone || '',
        alternateEmail: profile.basic?.alternateEmail || '',
        dateOfBirth: profile.basic?.dateOfBirth || '',
        gender: profile.basic?.gender || '',
        street: profile.address?.current?.street || '',
        city: profile.address?.current?.city || '',
        state: profile.address?.current?.state || '',
        country: profile.address?.current?.country || '',
        pincode: profile.address?.current?.pincode || '',
    });

    // Sync form with context when profile or employee changes
    useEffect(() => {
        setFormData({
            fullName: employee.name || '',
            email: employee.email || '',
            phone: profile.basic?.phone || '',
            alternateEmail: profile.basic?.alternateEmail || '',
            dateOfBirth: profile.basic?.dateOfBirth || '',
            gender: profile.basic?.gender || '',
            street: profile.address?.current?.street || '',
            city: profile.address?.current?.city || '',
            state: profile.address?.current?.state || '',
            country: profile.address?.current?.country || '',
            pincode: profile.address?.current?.pincode || '',
        });
    }, [profile, employee]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = () => {
        // Validation
        if (!formData.fullName.trim()) {
            toast.error('Full Name is required');
            return;
        }
        if (!formData.email.trim() || !formData.email.includes('@')) {
            toast.error('Valid email is required');
            return;
        }

        // UPDATE BASE EMPLOYEE (name, email) - FIX FOR NAME/EMAIL PERSISTENCE
        updateEmployee(employeeId, {
            name: formData.fullName.trim(),
            email: formData.email.trim(),
        });

        // UPDATE PROFILE CONTEXT (phone, dob, gender, etc.)
        updateBasicInfo(employeeId, {
            phone: formData.phone,
            alternateEmail: formData.alternateEmail,
            dateOfBirth: formData.dateOfBirth,
            gender: formData.gender,
        });

        updateAddressInfo(employeeId, {
            current: {
                street: formData.street,
                city: formData.city,
                state: formData.state,
                country: formData.country,
                pincode: formData.pincode,
            },
        });

        setIsEditing(false);
        toast.success('Personal info updated successfully!');
    };

    const genderOptions = [
        { value: 'Male', label: 'Male' },
        { value: 'Female', label: 'Female' },
        { value: 'Other', label: 'Other' },
        { value: 'Prefer not to say', label: 'Prefer not to say' },
    ];

    return (
        <>
            {/* Basic Information - Enhanced styling */}
            <ProfileSection
                title="Basic Information"
                icon="👤"
                color={profile.textColor}
                action={
                    <Button
                        variant={isEditing ? 'primary' : 'secondary'}
                        size="sm"
                        onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                        className={isEditing ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700' : ''}
                    >
                        {isEditing ? '✓ Save Changes' : '✏️ Edit'}
                    </Button>
                }
            >
                {isEditing ? (
                    <div className="grid grid-cols-2 gap-4">
                        {/* FULL NAME - NOW EDITABLE */}
                        <Input
                            label="Full Name *"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                        />
                        {/* EMAIL - NOW EDITABLE */}
                        <Input
                            label="Email *"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                        />
                        <Input label="Phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" />
                        <Input label="Alternate Email" name="alternateEmail" value={formData.alternateEmail} onChange={handleChange} placeholder="backup@email.com" />
                        <Input label="Date of Birth" name="dateOfBirth" type="date" value={formData.dateOfBirth} onChange={handleChange} />
                        <Select label="Gender" name="gender" value={formData.gender} onChange={handleChange} options={genderOptions} placeholder="Select gender" />
                    </div>
                ) : (
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <InfoCard icon="👤" label="Full Name" value={employee.name} color="from-blue-500 to-cyan-500" />
                            <InfoCard icon="📧" label="Email" value={employee.email} color="from-purple-500 to-pink-500" />
                            <InfoCard icon="📱" label="Phone" value={profile.basic?.phone || 'Not set'} color="from-green-500 to-emerald-500" />
                            <InfoCard icon="✉️" label="Alternate Email" value={profile.basic?.alternateEmail || 'Not set'} color="from-orange-500 to-amber-500" />
                            <InfoCard icon="🎂" label="Date of Birth" value={profile.basic?.dateOfBirth || 'Not set'} color="from-red-500 to-rose-500" />
                            <InfoCard icon="⚧️" label="Gender" value={profile.basic?.gender || 'Not set'} color="from-indigo-500 to-violet-500" />
                        </div>
                    </div>
                )}
            </ProfileSection>

            {/* Address Information - Enhanced styling */}
            <ProfileSection
                title="Address Information"
                icon="📍"
                color={profile.textColor}
                action={
                    !isEditing && (
                        <Button variant="secondary" size="sm" onClick={() => setIsEditing(true)}>
                            ✏️ Edit
                        </Button>
                    )
                }
            >
                {isEditing ? (
                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                            Current Address
                        </h4>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <Input label="Street" name="street" value={formData.street} onChange={handleChange} placeholder="123 Main Street" />
                            </div>
                            <Input label="City" name="city" value={formData.city} onChange={handleChange} placeholder="San Francisco" />
                            <Input label="State" name="state" value={formData.state} onChange={handleChange} placeholder="California" />
                            <Input label="Country" name="country" value={formData.country} onChange={handleChange} placeholder="United States" />
                            <Input label="Pincode" name="pincode" value={formData.pincode} onChange={handleChange} placeholder="94105" />
                        </div>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
                            <p className="text-xs text-blue-600 font-semibold mb-2 uppercase tracking-wide">📍 Current Address</p>
                            <p className="text-gray-700 font-medium">
                                {profile.address?.current?.street && `${profile.address.current.street}, `}
                                {profile.address?.current?.city && `${profile.address.current.city}, `}
                                {profile.address?.current?.state && `${profile.address.current.state}, `}
                                {profile.address?.current?.country && `${profile.address.current.country} `}
                                {profile.address?.current?.pincode}
                                {!profile.address?.current?.city && <span className="text-gray-400 italic">Not set</span>}
                            </p>
                        </div>
                    </div>
                )}
            </ProfileSection>
        </>
    );
}

// New InfoCard component for enhanced display
function InfoCard({ icon, label, value, color }) {
    return (
        <div className="p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center gap-3">
                <span className={`w-10 h-10 bg-gradient-to-br ${color} rounded-lg flex items-center justify-center text-white text-lg shadow-sm`}>
                    {icon}
                </span>
                <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">{label}</p>
                    <p className="font-semibold text-gray-900 truncate">{value}</p>
                </div>
            </div>
        </div>
    );
}

// Professional Tab - Enhanced styling
function ProfessionalTab({ employeeId, profile, updateProfessionalInfo }) {
    const toast = useToast();
    const [isEditing, setIsEditing] = useState(false);
    const [skills, setSkills] = useState(profile.professional?.primarySkills?.join(', ') || '');
    const [secondarySkills, setSecondarySkills] = useState(profile.professional?.secondarySkills?.join(', ') || '');
    const [certifications, setCertifications] = useState(profile.professional?.certifications?.join(', ') || '');
    const [tools, setTools] = useState(profile.professional?.tools?.join(', ') || '');
    const [selectedDomains, setSelectedDomains] = useState(profile.professional?.domains || []);
    const [years, setYears] = useState(profile.professional?.totalExperience?.years || 0);
    const [months, setMonths] = useState(profile.professional?.totalExperience?.months || 0);

    // Sync form with context when profile changes
    useEffect(() => {
        setSkills(profile.professional?.primarySkills?.join(', ') || '');
        setSecondarySkills(profile.professional?.secondarySkills?.join(', ') || '');
        setCertifications(profile.professional?.certifications?.join(', ') || '');
        setTools(profile.professional?.tools?.join(', ') || '');
        setSelectedDomains(profile.professional?.domains || []);
        setYears(profile.professional?.totalExperience?.years || 0);
        setMonths(profile.professional?.totalExperience?.months || 0);
    }, [profile]);

    const handleSave = () => {
        // UPDATE CONTEXT - This is the fix for persistence
        updateProfessionalInfo(employeeId, {
            totalExperience: { years: parseInt(years) || 0, months: parseInt(months) || 0 },
            domains: selectedDomains,
            primarySkills: skills.split(',').map(s => s.trim()).filter(Boolean),
            secondarySkills: secondarySkills.split(',').map(s => s.trim()).filter(Boolean),
            certifications: certifications.split(',').map(s => s.trim()).filter(Boolean),
            tools: tools.split(',').map(s => s.trim()).filter(Boolean),
        });

        setIsEditing(false);
        toast.success('Professional info updated successfully!');
    };

    const toggleDomain = (domain) => {
        setSelectedDomains(prev =>
            prev.includes(domain)
                ? prev.filter(d => d !== domain)
                : [...prev, domain]
        );
    };

    return (
        <>
            <ProfileSection
                title="Professional Experience"
                icon="💼"
                color={profile.textColor}
                action={
                    <Button
                        variant={isEditing ? 'primary' : 'secondary'}
                        size="sm"
                        onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                        className={isEditing ? 'bg-gradient-to-r from-green-500 to-emerald-600' : ''}
                    >
                        {isEditing ? '✓ Save' : '✏️ Edit'}
                    </Button>
                }
            >
                {isEditing ? (
                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <Input label="Years of Experience" type="number" value={years} onChange={(e) => setYears(e.target.value)} />
                            <Input label="Months" type="number" value={months} onChange={(e) => setMonths(e.target.value)} />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Domains</label>
                            <div className="flex flex-wrap gap-2 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl max-h-40 overflow-y-auto border border-gray-200">
                                {availableDomains.map((domain) => (
                                    <button
                                        key={domain}
                                        type="button"
                                        onClick={() => toggleDomain(domain)}
                                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${selectedDomains.includes(domain)
                                            ? `bg-gradient-to-r ${profile.profileColor || 'from-blue-500 to-cyan-500'} text-white shadow-sm`
                                            : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                                            }`}
                                    >
                                        {domain}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <Input label="Primary Skills (comma separated)" value={skills} onChange={(e) => setSkills(e.target.value)} placeholder="React, Node.js, TypeScript" />
                        <Input label="Secondary Skills (comma separated)" value={secondarySkills} onChange={(e) => setSecondarySkills(e.target.value)} placeholder="Python, Docker, AWS" />
                        <Input label="Certifications (comma separated)" value={certifications} onChange={(e) => setCertifications(e.target.value)} placeholder="AWS Certified, PMP" />
                        <Input label="Tools & Technologies (comma separated)" value={tools} onChange={(e) => setTools(e.target.value)} placeholder="VS Code, Git, Figma" />
                    </div>
                ) : (
                    <div className="space-y-6">
                        <InfoCard
                            icon="⏱️"
                            label="Total Experience"
                            value={`${profile.professional?.totalExperience?.years || 0} years ${profile.professional?.totalExperience?.months || 0} months`}
                            color="from-blue-500 to-cyan-500"
                        />

                        {/* Domains */}
                        {profile.professional?.domains?.length > 0 && (
                            <div>
                                <p className="text-sm font-semibold text-gray-700 mb-3">🎯 Domains</p>
                                <div className="flex flex-wrap gap-2">
                                    {profile.professional.domains.map((domain, i) => (
                                        <DomainBadge key={i} domain={domain} color={profile.profileColor} />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Primary Skills */}
                        {profile.professional?.primarySkills?.length > 0 && (
                            <div>
                                <p className="text-sm font-semibold text-gray-700 mb-3">⚡ Primary Skills</p>
                                <div className="flex flex-wrap gap-2">
                                    {profile.professional.primarySkills.map((skill, i) => (
                                        <SkillTag key={i} skill={skill} />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Secondary Skills */}
                        {profile.professional?.secondarySkills?.length > 0 && (
                            <div>
                                <p className="text-sm font-semibold text-gray-700 mb-3">🔧 Secondary Skills</p>
                                <div className="flex flex-wrap gap-2">
                                    {profile.professional.secondarySkills.map((skill, i) => (
                                        <SkillTag key={i} skill={skill} variant="secondary" />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Certifications */}
                        {profile.professional?.certifications?.length > 0 && (
                            <div>
                                <p className="text-sm font-semibold text-gray-700 mb-3">🏆 Certifications</p>
                                <div className="flex flex-wrap gap-2">
                                    {profile.professional.certifications.map((cert, i) => (
                                        <SkillTag key={i} skill={cert} variant="success" />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Tools */}
                        {profile.professional?.tools?.length > 0 && (
                            <div>
                                <p className="text-sm font-semibold text-gray-700 mb-3">🛠️ Tools & Technologies</p>
                                <div className="flex flex-wrap gap-2">
                                    {profile.professional.tools.map((tool, i) => (
                                        <span key={i} className="px-3 py-1.5 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 rounded-lg text-sm font-medium border border-gray-200">
                                            {tool}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </ProfileSection>
        </>
    );
}

// Career Tab - Enhanced styling
function CareerTab({ employeeId, profile, addCareerEntry, deleteCareerEntry }) {
    const toast = useToast();
    const [showForm, setShowForm] = useState(false);
    const [newEntry, setNewEntry] = useState({
        company: '',
        role: '',
        fromDate: '',
        toDate: '',
        description: '',
        achievements: '',
    });

    const handleAddEntry = () => {
        if (!newEntry.company || !newEntry.role) {
            toast.error('Company and Role are required');
            return;
        }

        // ADD TO CONTEXT - This is the fix for persistence
        addCareerEntry(employeeId, {
            company: newEntry.company,
            role: newEntry.role,
            duration: { from: newEntry.fromDate, to: newEntry.toDate || null },
            description: newEntry.description,
            achievements: newEntry.achievements.split(',').map(a => a.trim()).filter(Boolean),
        });

        setNewEntry({ company: '', role: '', fromDate: '', toDate: '', description: '', achievements: '' });
        setShowForm(false);
        toast.success('Career entry added!');
    };

    const handleDelete = (entryId) => {
        deleteCareerEntry(employeeId, entryId);
        toast.info('Career entry removed');
    };

    return (
        <ProfileSection
            title="Career History"
            icon="📈"
            color={profile.textColor}
            action={
                <Button
                    variant="primary"
                    size="sm"
                    onClick={() => setShowForm(!showForm)}
                    className={showForm ? 'bg-red-500 hover:bg-red-600' : 'bg-gradient-to-r from-blue-500 to-cyan-500'}
                >
                    {showForm ? '✕ Cancel' : '+ Add Entry'}
                </Button>
            }
        >
            {showForm && (
                <div className="mb-6 p-5 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl space-y-4 border border-blue-100">
                    <div className="grid grid-cols-2 gap-4">
                        <Input label="Company *" value={newEntry.company} onChange={(e) => setNewEntry(prev => ({ ...prev, company: e.target.value }))} placeholder="Company Name" />
                        <Input label="Role *" value={newEntry.role} onChange={(e) => setNewEntry(prev => ({ ...prev, role: e.target.value }))} placeholder="Job Title" />
                        <Input label="From" type="month" value={newEntry.fromDate} onChange={(e) => setNewEntry(prev => ({ ...prev, fromDate: e.target.value }))} />
                        <Input label="To (leave empty for current)" type="month" value={newEntry.toDate} onChange={(e) => setNewEntry(prev => ({ ...prev, toDate: e.target.value }))} />
                    </div>
                    <Textarea label="Description" value={newEntry.description} onChange={(e) => setNewEntry(prev => ({ ...prev, description: e.target.value }))} rows={2} placeholder="Describe your role and responsibilities..." />
                    <Input label="Achievements (comma separated)" value={newEntry.achievements} onChange={(e) => setNewEntry(prev => ({ ...prev, achievements: e.target.value }))} placeholder="Led team of 10, Increased sales by 25%" />
                    <Button variant="primary" onClick={handleAddEntry} className="bg-gradient-to-r from-green-500 to-emerald-500">
                        ✓ Save Entry
                    </Button>
                </div>
            )}

            {profile.careerHistory?.length === 0 && !showForm ? (
                <div className="text-center py-12 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200">
                    <span className="text-5xl mb-4 block">📋</span>
                    <p className="text-gray-500 mb-4 font-medium">No career history added yet</p>
                    <Button variant="secondary" onClick={() => setShowForm(true)} className="bg-white">
                        + Add Your First Entry
                    </Button>
                </div>
            ) : (
                <div className="space-y-0">
                    {profile.careerHistory?.map((entry) => (
                        <CareerEntry
                            key={entry.id}
                            entry={entry}
                            color={profile.profileColor}
                            onDelete={handleDelete}
                        />
                    ))}
                </div>
            )}
        </ProfileSection>
    );
}

// Company Tab (Read-only for employees) - Enhanced styling
function CompanyTab({ employee, profile, tasks, projects }) {
    const completedTasks = tasks.filter(t => t.status === 'completed').length;

    return (
        <>
            <ProfileSection title="Company Information" icon="🏢" color={profile.textColor}>
                <div className="p-4 bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 rounded-xl mb-4">
                    <p className="text-sm text-amber-700 font-medium">
                        🔒 This information is managed by your Founder and cannot be edited.
                    </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <InfoCard icon="🆔" label="Employee ID" value={`CRL-${String(employee.id).padStart(3, '0')}`} color="from-blue-500 to-cyan-500" />
                    <InfoCard icon="🏢" label="Department" value={employee.department} color="from-purple-500 to-pink-500" />
                    <InfoCard icon="👔" label="Role" value={employee.role === 'founder' ? 'Founder' : 'Employee'} color="from-green-500 to-emerald-500" />
                    <InfoCard icon="⚡" label="Status" value={employee.status === 'active' ? 'Active' : 'Inactive'} color={employee.status === 'active' ? 'from-green-500 to-emerald-500' : 'from-red-500 to-rose-500'} />
                    <div className="col-span-2">
                        <InfoCard icon="📧" label="Email" value={employee.email} color="from-indigo-500 to-violet-500" />
                    </div>
                </div>
            </ProfileSection>

            <ProfileSection title="Work Summary" icon="📊" color={profile.textColor}>
                <div className="grid grid-cols-2 gap-4">
                    <div className={`p-5 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-md`}>
                        <p className="text-3xl font-bold">{projects.length}</p>
                        <p className="text-sm text-white/80 font-medium">Active Projects</p>
                    </div>
                    <div className={`p-5 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-md`}>
                        <p className="text-3xl font-bold">{tasks.length}</p>
                        <p className="text-sm text-white/80 font-medium">Total Tasks</p>
                    </div>
                    <div className={`p-5 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 text-white shadow-md`}>
                        <p className="text-3xl font-bold">{completedTasks}</p>
                        <p className="text-sm text-white/80 font-medium">Completed</p>
                    </div>
                    <div className={`p-5 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-md`}>
                        <p className="text-3xl font-bold">
                            {tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0}%
                        </p>
                        <p className="text-sm text-white/80 font-medium">Completion Rate</p>
                    </div>
                </div>
            </ProfileSection>

            {/* Current Projects */}
            <ProfileSection title="Assigned Projects" icon="📁" color={profile.textColor}>
                {projects.length === 0 ? (
                    <p className="text-gray-500">No projects assigned</p>
                ) : (
                    <div className="space-y-2">
                        {projects.map((project) => (
                            <div key={project.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200 hover:shadow-sm transition-shadow">
                                <span className="font-semibold text-gray-900">{project.name}</span>
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${project.status === 'active'
                                    ? 'bg-green-100 text-green-700 border border-green-200'
                                    : 'bg-gray-100 text-gray-600 border border-gray-200'}`}>
                                    {project.status}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </ProfileSection>
        </>
    );
}
