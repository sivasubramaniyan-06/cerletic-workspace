/**
 * Employee Profile Context
 * 
 * @description Shared state for employee profile data with bi-directional sync
 * Founder edits and Employee edits both update the same state
 * 
 * @author Cerletic Automation
 * @future Auth integration: Replace mock user with authenticated user
 */

'use client';

import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { extendedEmployeeData, defaultEmployeeProfile, employeeColors } from './data';
import { useAppData } from '@/context/AppDataContext';

const EmployeeProfileContext = createContext(null);

export function EmployeeProfileProvider({ children }) {
    // Extended profile data (biodata, skills, etc.)
    const [profiles, setProfiles] = useState(extendedEmployeeData);

    // Get base employee data from AppDataContext
    const { employees, updateEmployee } = useAppData();

    // Get full employee with profile
    const getFullEmployee = useCallback((employeeId) => {
        const baseEmployee = employees.find(e => e.id === employeeId);
        if (!baseEmployee) return null;

        const profile = profiles[employeeId] || { ...defaultEmployeeProfile, employeeId: `CRL-${String(employeeId).padStart(3, '0')}` };

        return {
            ...baseEmployee,
            ...profile,
        };
    }, [employees, profiles]);

    // Get all employees with profiles
    const allEmployeesWithProfiles = useMemo(() => {
        return employees.map(emp => ({
            ...emp,
            ...(profiles[emp.id] || {
                ...defaultEmployeeProfile,
                employeeId: `CRL-${String(emp.id).padStart(3, '0')}`,
                ...employeeColors[emp.id % employeeColors.length]
            }),
        }));
    }, [employees, profiles]);

    // Update profile (biodata, skills, etc.)
    const updateProfile = useCallback((employeeId, updates) => {
        setProfiles(prev => ({
            ...prev,
            [employeeId]: {
                ...(prev[employeeId] || defaultEmployeeProfile),
                ...updates,
                // Recalculate profile completion
                profileCompletion: calculateCompletion({
                    ...(prev[employeeId] || defaultEmployeeProfile),
                    ...updates,
                }),
            }
        }));
    }, []);

    // Update base employee + profile together (Founder action)
    const updateFullEmployee = useCallback((employeeId, { base, profile }) => {
        if (base) {
            updateEmployee(employeeId, base);
        }
        if (profile) {
            updateProfile(employeeId, profile);
        }
    }, [updateEmployee, updateProfile]);

    // Create profile for new employee
    const createProfile = useCallback((employeeId) => {
        const colorIndex = employeeId % employeeColors.length;
        setProfiles(prev => ({
            ...prev,
            [employeeId]: {
                ...defaultEmployeeProfile,
                employeeId: `CRL-${String(employeeId).padStart(3, '0')}`,
                ...employeeColors[colorIndex],
            }
        }));
    }, []);

    const value = {
        profiles,
        getFullEmployee,
        allEmployeesWithProfiles,
        updateProfile,
        updateFullEmployee,
        createProfile,
    };

    return (
        <EmployeeProfileContext.Provider value={value}>
            {children}
        </EmployeeProfileContext.Provider>
    );
}

// Calculate profile completion percentage
function calculateCompletion(profile) {
    const fields = [
        profile.phone,
        profile.location,
        profile.bio,
        profile.yearsOfExperience > 0,
        profile.skills?.length > 0,
        profile.joinDate,
    ];
    const filled = fields.filter(Boolean).length;
    return Math.round((filled / fields.length) * 100);
}

export function useEmployeeProfiles() {
    const context = useContext(EmployeeProfileContext);
    if (!context) {
        throw new Error('useEmployeeProfiles must be used within EmployeeProfileProvider');
    }
    return context;
}
