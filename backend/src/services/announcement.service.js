/**
 * Announcement Service
 * 
 * @description Business logic for announcement operations
 * @author Cerletic Automation
 */

const { Announcement } = require('../models');

/**
 * Announcement service with business logic
 */
const AnnouncementService = {
    /**
     * Get all announcements
     * @returns {Promise<Array>} All announcements
     */
    async getAllAnnouncements() {
        return Announcement.findAll();
    },

    /**
     * Get announcement by ID
     * @param {number} id - Announcement ID
     * @returns {Promise<Object|null>} Announcement or null
     */
    async getAnnouncementById(id) {
        return Announcement.findById(id);
    },

    /**
     * Get recent announcements
     * @param {number} limit - Max number to return
     * @returns {Promise<Array>} Recent announcements
     */
    async getRecentAnnouncements(limit = 5) {
        return Announcement.findRecent(limit);
    },

    /**
     * Create new announcement
     * @param {Object} data - Announcement data
     * @returns {Promise<Object>} Created announcement
     */
    async createAnnouncement(data) {
        return Announcement.create(data);
    },

    /**
     * Update announcement
     * @param {number} id - Announcement ID
     * @param {Object} data - Update data
     * @returns {Promise<Object>} Updated announcement
     */
    async updateAnnouncement(id, data) {
        return Announcement.update(id, data);
    },

    /**
     * Delete announcement
     * @param {number} id - Announcement ID
     * @returns {Promise<boolean>} Success status
     */
    async deleteAnnouncement(id) {
        return Announcement.delete(id);
    }
};

module.exports = AnnouncementService;
