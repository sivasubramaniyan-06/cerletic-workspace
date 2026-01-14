/**
 * Complete Employee Profile Context
 * 
 * @description Shared state for complete employee profiles
 * Bi-directional sync between Employee and Founder views
 * 
 * @author Cerletic Automation
 */

'use client';

import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { completeProfileData, defaultCompleteProfile, calculateProfileCompletion } from './completeProfileData';
import { useAppData } from '@/context/AppDataContext';

const CompleteProfileContext = createContext(null);

export function CompleteProfileProvider({ children }) {
    const [profiles, setProfiles] = useState(completeProfileData);
    const { employees, updateEmployee } = useAppData();

    // Get complete employee profile
    const getCompleteProfile = useCallback((employeeId) => {
        const baseEmployee = employees.find(e => e.id === employeeId);
        if (!baseEmployee) return null;

        const profile = profiles[employeeId] || defaultCompleteProfile;
        const completion = calculateProfileCompletion(profile, baseEmployee);

        return {
            ...baseEmployee,
            profile,
            profileCompletion: completion,
        };
    }, [employees, profiles]);

    // Get all employees with complete profiles
    const allEmployeesWithCompleteProfiles = useMemo(() => {
        return employees.map(emp => {
            const profile = profiles[emp.id] || defaultCompleteProfile;
            const completion = calculateProfileCompletion(profile, emp);
            return {
                ...emp,
                profile,
                profileCompletion: completion,
                ...profile, // Flatten for compatibility
            };
        });
    }, [employees, profiles]);

    // Update basic info
    const updateBasicInfo = useCallback((employeeId, updates) => {
        setProfiles(prev => ({
            ...prev,
            [employeeId]: {
                ...(prev[employeeId] || defaultCompleteProfile),
                basic: {
                    ...(prev[employeeId]?.basic || defaultCompleteProfile.basic),
                    ...updates,
                },
                lastUpdated: new Date().toISOString(),
            }
        }));
    }, []);

    // Update address info
    const updateAddressInfo = useCallback((employeeId, updates) => {
        setProfiles(prev => ({
            ...prev,
            [employeeId]: {
                ...(prev[employeeId] || defaultCompleteProfile),
                address: {
                    ...(prev[employeeId]?.address || defaultCompleteProfile.address),
                    ...updates,
                },
                lastUpdated: new Date().toISOString(),
            }
        }));
    }, []);

    // Update professional info
    const updateProfessionalInfo = useCallback((employeeId, updates) => {
        setProfiles(prev => ({
            ...prev,
            [employeeId]: {
                ...(prev[employeeId] || defaultCompleteProfile),
                professional: {
                    ...(prev[employeeId]?.professional || defaultCompleteProfile.professional),
                    ...updates,
                },
                lastUpdated: new Date().toISOString(),
            }
        }));
    }, []);

    // Add career entry
    const addCareerEntry = useCallback((employeeId, entry) => {
        setProfiles(prev => {
            const current = prev[employeeId] || defaultCompleteProfile;
            const newId = Math.max(0, ...(current.careerHistory?.map(e => e.id) || [])) + 1;
            return {
                ...prev,
                [employeeId]: {
                    ...current,
                    careerHistory: [...(current.careerHistory || []), { ...entry, id: newId }],
                    lastUpdated: new Date().toISOString(),
                }
            };
        });
    }, []);

    // Update career entry
    const updateCareerEntry = useCallback((employeeId, entryId, updates) => {
        setProfiles(prev => {
            const current = prev[employeeId] || defaultCompleteProfile;
            return {
                ...prev,
                [employeeId]: {
                    ...current,
                    careerHistory: current.careerHistory?.map(entry =>
                        entry.id === entryId ? { ...entry, ...updates } : entry
                    ) || [],
                    lastUpdated: new Date().toISOString(),
                }
            };
        });
    }, []);

    // Delete career entry
    const deleteCareerEntry = useCallback((employeeId, entryId) => {
        setProfiles(prev => {
            const current = prev[employeeId] || defaultCompleteProfile;
            return {
                ...prev,
                [employeeId]: {
                    ...current,
                    careerHistory: current.careerHistory?.filter(entry => entry.id !== entryId) || [],
                    lastUpdated: new Date().toISOString(),
                }
            };
        });
    }, []);

    // Update full profile (for batch updates)
    const updateFullProfile = useCallback((employeeId, { base, profile }) => {
        if (base) {
            updateEmployee(employeeId, base);
        }
        if (profile) {
            setProfiles(prev => ({
                ...prev,
                [employeeId]: {
                    ...(prev[employeeId] || defaultCompleteProfile),
                    ...profile,
                    lastUpdated: new Date().toISOString(),
                }
            }));
        }
    }, [updateEmployee]);

    const value = {
        profiles,
        getCompleteProfile,
        allEmployeesWithCompleteProfiles,
        updateBasicInfo,
        updateAddressInfo,
        updateProfessionalInfo,
        addCareerEntry,
        updateCareerEntry,
        deleteCareerEntry,
        updateFullProfile,
    };

    return (
        <CompleteProfileContext.Provider value={value}>
            {children}
        </CompleteProfileContext.Provider>
    );
}

export function useCompleteProfile() {
    const context = useContext(CompleteProfileContext);
    if (!context) {
        throw new Error('useCompleteProfile must be used within CompleteProfileProvider');
    }
    return context;
}
