/**
 * Enhanced Employees Page
 * 
 * @description Colorful employee management page for Founders
 * Uses CompleteProfileContext from global layout for bi-directional sync
 * 
 * @author Cerletic Automation
 */

'use client';

import { useState } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import Button from '@/components/ui/Button';
import AddEmployeeModal from '@/components/employees/AddEmployeeModal';
import { EnhancedEmployeeCard, EmployeeDetailPanel } from '@/components/employees/profile';
import { useCompleteProfile } from '@/components/employees/profile/CompleteProfileContext';
import { useAppData } from '@/context/AppDataContext';
import { calculateProfileCompletion } from '@/components/employees/profile/completeProfileData';

export default function EmployeesPage() {
    const { stats, employees } = useAppData();
    const { profiles } = useCompleteProfile();

    const [showAddModal, setShowAddModal] = useState(false);
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [filter, setFilter] = useState('all');

    // Build employee list with profile data from GLOBAL context
    const allEmployeesWithProfiles = employees.map(emp => {
        const profile = profiles[emp.id] || {};
        const completion = calculateProfileCompletion(profile, emp);
        return {
            ...emp,
            ...profile,
            profileCompletion: completion,
        };
    });

    // Filter employees
    const filteredEmployees = allEmployeesWithProfiles.filter(emp => {
        if (filter === 'all') return true;
        if (filter === 'active') return emp.status === 'active';
        if (filter === 'inactive') return emp.status === 'inactive';
        if (filter === 'founders') return emp.role === 'founder';
        return true;
    });

    const filterButtons = [
        { id: 'all', label: 'All', count: allEmployeesWithProfiles.length },
        { id: 'active', label: 'Active', count: allEmployeesWithProfiles.filter(e => e.status === 'active').length },
        { id: 'inactive', label: 'Inactive', count: allEmployeesWithProfiles.filter(e => e.status === 'inactive').length },
        { id: 'founders', label: 'Founders', count: allEmployeesWithProfiles.filter(e => e.role === 'founder').length },
    ];

    const avgProfileCompletion = allEmployeesWithProfiles.length > 0
        ? Math.round(allEmployeesWithProfiles.reduce((acc, e) => acc + (e.profileCompletion || 0), 0) / allEmployeesWithProfiles.length)
        : 0;

    return (
        <MainLayout>
            {/* Page Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Employees</h1>
                    <p className="text-gray-600 mt-1">
                        Manage your team of {stats.totalEmployees} employees
                    </p>
                </div>
                <Button
                    variant="primary"
                    onClick={() => setShowAddModal(true)}
                >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add Employee
                </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <QuickStatCard
                    label="Total Employees"
                    value={allEmployeesWithProfiles.length}
                    color="from-blue-500 to-cyan-600"
                />
                <QuickStatCard
                    label="Active"
                    value={allEmployeesWithProfiles.filter(e => e.status === 'active').length}
                    color="from-green-500 to-emerald-600"
                />
                <QuickStatCard
                    label="Founders"
                    value={allEmployeesWithProfiles.filter(e => e.role === 'founder').length}
                    color="from-purple-500 to-pink-600"
                />
                <QuickStatCard
                    label="Avg Profile"
                    value={`${avgProfileCompletion}%`}
                    color="from-orange-500 to-red-600"
                />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2 mb-6">
                {filterButtons.map((btn) => (
                    <button
                        key={btn.id}
                        onClick={() => setFilter(btn.id)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === btn.id
                                ? 'bg-gray-900 text-white'
                                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                            }`}
                    >
                        {btn.label}
                        <span className={`ml-2 px-1.5 py-0.5 rounded text-xs ${filter === btn.id ? 'bg-white/20' : 'bg-gray-100'
                            }`}>
                            {btn.count}
                        </span>
                    </button>
                ))}
            </div>

            {/* Employee Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEmployees.map((employee) => (
                    <EnhancedEmployeeCard
                        key={employee.id}
                        employee={employee}
                        onClick={setSelectedEmployee}
                    />
                ))}
            </div>

            {filteredEmployees.length === 0 && (
                <div className="text-center py-12 bg-white rounded-xl">
                    <p className="text-gray-500">No employees found.</p>
                </div>
            )}

            {/* Modals */}
            <AddEmployeeModal
                isOpen={showAddModal}
                onClose={() => setShowAddModal(false)}
            />

            <EmployeeDetailPanel
                employee={selectedEmployee}
                isOpen={!!selectedEmployee}
                onClose={() => setSelectedEmployee(null)}
            />
        </MainLayout>
    );
}

function QuickStatCard({ label, value, color }) {
    return (
        <div className="relative overflow-hidden bg-white rounded-xl p-4 border border-gray-100">
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${color}`} />
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            <p className="text-sm text-gray-500">{label}</p>
        </div>
    );
}
