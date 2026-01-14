/**
 * Employee Profile Components Barrel Export
 * 
 * @author Cerletic Automation
 */

// Original profile components (keep for compatibility)
export { EmployeeProfileProvider, useEmployeeProfiles } from './EmployeeProfileContext';
export { default as EnhancedEmployeeCard } from './EnhancedEmployeeCard';
export { default as EmployeeDetailPanel } from './EmployeeDetailPanel';
export * from './data';

// Complete profile system (new)
export { CompleteProfileProvider, useCompleteProfile } from './CompleteProfileContext';
export * from './completeProfileData';
export * from './ProfileSections';
