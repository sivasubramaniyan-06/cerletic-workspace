/**
 * User Context
 * 
 * @description Global user/role state management
 * @author Cerletic Automation
 */

'use client';

import { createContext, useContext, useState, useCallback } from 'react';

// Create context
const UserContext = createContext(null);

/**
 * User Provider component
 */
export function UserProvider({ children }) {
    // Current user role (founder/employee)
    const [userRole, setUserRole] = useState(null);

    // Current user data
    const [currentUser, setCurrentUser] = useState(null);

    /**
     * Check if user is a founder
     */
    const isFounder = useCallback(() => {
        return userRole === 'founder';
    }, [userRole]);

    /**
     * Check if user is an employee
     */
    const isEmployee = useCallback(() => {
        return userRole === 'employee';
    }, [userRole]);

    /**
     * Clear user session
     */
    const clearUser = useCallback(() => {
        setUserRole(null);
        setCurrentUser(null);
    }, []);

    const value = {
        userRole,
        setUserRole,
        currentUser,
        setCurrentUser,
        isFounder,
        isEmployee,
        clearUser,
    };

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
}

/**
 * Hook to access user context
 */
export function useUser() {
    const context = useContext(UserContext);

    if (!context) {
        throw new Error('useUser must be used within a UserProvider');
    }

    return context;
}
