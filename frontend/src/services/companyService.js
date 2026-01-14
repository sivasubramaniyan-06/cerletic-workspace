/**
 * Company Service
 * 
 * @description API client for company data operations
 * @author Cerletic Automation
 */

import api from './api';

/**
 * Company service with API methods
 */
const companyService = {
    // ============================================
    // ABOUT US
    // ============================================

    /**
     * Get about section
     * @returns {Promise<Object>} About data
     */
    async getAbout() {
        const response = await api.get('/company/about');
        return response.data;
    },

    /**
     * Update about section
     * @param {Object} data - About content { title, content }
     * @returns {Promise<Object>} Updated about data
     */
    async updateAbout(data) {
        const response = await api.put('/company/about', {
            key: 'about',
            title: data.title || 'About Us',
            content: data.content,
            category: 'general'
        });
        return response.data;
    },

    // ============================================
    // POLICIES
    // ============================================

    /**
     * Get all policies
     * @returns {Promise<Array>} List of policies
     */
    async getPolicies() {
        const response = await api.get('/company/policies');
        return response.data || [];
    },

    /**
     * Create a new policy
     * @param {Object} data - Policy data { key, title, content, category }
     * @returns {Promise<Object>} Created policy
     */
    async createPolicy(data) {
        const response = await api.post('/company', {
            key: data.key || `policy-${Date.now()}`,
            title: data.title,
            content: data.content,
            category: 'policy'
        });
        return response.data;
    },

    /**
     * Update a policy
     * @param {string} key - Policy key
     * @param {Object} data - Policy data { title, content }
     * @returns {Promise<Object>} Updated policy
     */
    async updatePolicy(key, data) {
        const response = await api.put(`/company/${key}`, {
            title: data.title,
            content: data.content,
            category: 'policy'
        });
        return response.data;
    },

    /**
     * Delete a policy
     * @param {string} key - Policy key
     * @returns {Promise<void>}
     */
    async deletePolicy(key) {
        await api.delete(`/company/${key}`);
    },

    // ============================================
    // DOCUMENTS
    // ============================================

    /**
     * Get all documents
     * @returns {Promise<Array>} List of documents
     */
    async getDocuments() {
        const response = await api.get('/company/documents');
        return response.data || [];
    },

    /**
     * Create a new document
     * @param {Object} data - Document data { key, title, content (description + url) }
     * @returns {Promise<Object>} Created document
     */
    async createDocument(data) {
        const response = await api.post('/company', {
            key: data.key || `document-${Date.now()}`,
            title: data.title,
            content: JSON.stringify({
                description: data.description,
                url: data.url,
                documentCategory: data.documentCategory
            }),
            category: 'document'
        });
        return response.data;
    },

    /**
     * Update a document
     * @param {string} key - Document key
     * @param {Object} data - Document data
     * @returns {Promise<Object>} Updated document
     */
    async updateDocument(key, data) {
        const response = await api.put(`/company/${key}`, {
            title: data.title,
            content: JSON.stringify({
                description: data.description,
                url: data.url,
                documentCategory: data.documentCategory
            }),
            category: 'document'
        });
        return response.data;
    },

    /**
     * Delete a document
     * @param {string} key - Document key
     * @returns {Promise<void>}
     */
    async deleteDocument(key) {
        await api.delete(`/company/${key}`);
    }
};

export default companyService;
