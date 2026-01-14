/**
 * Company Context
 * 
 * @description Global state management for company data (About, Policies, Documents)
 * @author Cerletic Automation
 */

'use client';

import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import companyService from '@/services/companyService';

// Create context
const CompanyContext = createContext(null);

/**
 * Company Provider component
 */
export function CompanyProvider({ children }) {
    // State for company data
    const [about, setAbout] = useState(null);
    const [policies, setPolicies] = useState([]);
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // ============================================
    // FETCH DATA
    // ============================================

    /**
     * Fetch about section
     */
    const fetchAbout = useCallback(async () => {
        try {
            const data = await companyService.getAbout();
            setAbout(data);
            return data;
        } catch (err) {
            console.error('Error fetching about:', err);
            // Set default if not found
            setAbout({
                key: 'about',
                title: 'About Us',
                content: 'Welcome to Cerletic Automation. We are dedicated to building innovative solutions.',
                category: 'general'
            });
        }
    }, []);

    /**
     * Fetch all policies
     */
    const fetchPolicies = useCallback(async () => {
        try {
            const data = await companyService.getPolicies();
            setPolicies(data);
            return data;
        } catch (err) {
            console.error('Error fetching policies:', err);
            setPolicies([]);
        }
    }, []);

    /**
     * Fetch all documents
     */
    const fetchDocuments = useCallback(async () => {
        try {
            const data = await companyService.getDocuments();
            setDocuments(data);
            return data;
        } catch (err) {
            console.error('Error fetching documents:', err);
            setDocuments([]);
        }
    }, []);

    /**
     * Fetch all company data
     */
    const fetchAll = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            await Promise.all([
                fetchAbout(),
                fetchPolicies(),
                fetchDocuments()
            ]);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [fetchAbout, fetchPolicies, fetchDocuments]);

    // Fetch data on mount
    useEffect(() => {
        fetchAll();
    }, [fetchAll]);

    // ============================================
    // ABOUT OPERATIONS
    // ============================================

    /**
     * Update about section
     */
    const updateAbout = useCallback(async (data) => {
        const updated = await companyService.updateAbout(data);
        setAbout(updated);
        return updated;
    }, []);

    // ============================================
    // POLICY OPERATIONS
    // ============================================

    /**
     * Create a policy
     */
    const createPolicy = useCallback(async (data) => {
        const created = await companyService.createPolicy(data);
        await fetchPolicies(); // Refresh list
        return created;
    }, [fetchPolicies]);

    /**
     * Update a policy
     */
    const updatePolicy = useCallback(async (key, data) => {
        const updated = await companyService.updatePolicy(key, data);
        await fetchPolicies(); // Refresh list
        return updated;
    }, [fetchPolicies]);

    /**
     * Delete a policy
     */
    const deletePolicy = useCallback(async (key) => {
        await companyService.deletePolicy(key);
        await fetchPolicies(); // Refresh list
    }, [fetchPolicies]);

    // ============================================
    // DOCUMENT OPERATIONS
    // ============================================

    /**
     * Create a document
     */
    const createDocument = useCallback(async (data) => {
        const created = await companyService.createDocument(data);
        await fetchDocuments(); // Refresh list
        return created;
    }, [fetchDocuments]);

    /**
     * Update a document
     */
    const updateDocument = useCallback(async (key, data) => {
        const updated = await companyService.updateDocument(key, data);
        await fetchDocuments(); // Refresh list
        return updated;
    }, [fetchDocuments]);

    /**
     * Delete a document
     */
    const deleteDocument = useCallback(async (key) => {
        await companyService.deleteDocument(key);
        await fetchDocuments(); // Refresh list
    }, [fetchDocuments]);

    // ============================================
    // CONTEXT VALUE
    // ============================================

    const value = {
        // Data
        about,
        policies,
        documents,
        loading,
        error,

        // Fetch methods
        fetchAbout,
        fetchPolicies,
        fetchDocuments,
        fetchAll,

        // About operations
        updateAbout,

        // Policy operations
        createPolicy,
        updatePolicy,
        deletePolicy,

        // Document operations
        createDocument,
        updateDocument,
        deleteDocument,
    };

    return (
        <CompanyContext.Provider value={value}>
            {children}
        </CompanyContext.Provider>
    );
}

/**
 * Hook to access company context
 */
export function useCompany() {
    const context = useContext(CompanyContext);

    if (!context) {
        throw new Error('useCompany must be used within a CompanyProvider');
    }

    return context;
}
