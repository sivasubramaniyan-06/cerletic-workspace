/**
 * Company Service
 * 
 * @description Business logic for company info operations
 * @author Cerletic Automation
 */

const { CompanyInfo } = require('../models');

/**
 * Company service with business logic
 */
const CompanyService = {
    /**
     * Get all company info
     * @returns {Promise<Object>} Organized company info
     */
    async getAllInfo() {
        const allInfo = await CompanyInfo.findAll();

        // Organize by category
        const organized = {};
        allInfo.forEach(info => {
            const category = info.category || 'general';
            if (!organized[category]) {
                organized[category] = [];
            }
            organized[category].push(info);
        });

        return organized;
    },

    /**
     * Get about section
     * @returns {Promise<Object|null>} About info
     */
    async getAbout() {
        return CompanyInfo.findByKey('about');
    },

    /**
     * Get all policies
     * @returns {Promise<Array>} Policy documents
     */
    async getPolicies() {
        return CompanyInfo.findByCategory('policy');
    },

    /**
     * Get all documents
     * @returns {Promise<Array>} Internal documents
     */
    async getDocuments() {
        return CompanyInfo.findByCategory('document');
    },

    /**
     * Get info by key
     * @param {string} key - Info key
     * @returns {Promise<Object|null>} Info entry
     */
    async getInfoByKey(key) {
        return CompanyInfo.findByKey(key);
    },

    /**
     * Create or update company info
     * @param {Object} data - Info data
     * @returns {Promise<Object>} Created/updated entry
     */
    async upsertInfo(data) {
        return CompanyInfo.upsert(data);
    },

    /**
     * Delete info entry
     * @param {string} key - Info key
     * @returns {Promise<boolean>} Success status
     */
    async deleteInfo(key) {
        return CompanyInfo.delete(key);
    }
};

module.exports = CompanyService;
