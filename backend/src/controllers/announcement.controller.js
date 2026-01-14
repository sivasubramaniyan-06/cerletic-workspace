/**
 * Announcement Controller
 * 
 * @description Request handlers for announcement endpoints
 * @author Cerletic Automation
 */

const { AnnouncementService } = require('../services');
const { successResponse, errorResponse } = require('../utils/apiResponse');

/**
 * Announcement controller
 */
const AnnouncementController = {
    /**
     * Get all announcements
     * GET /api/announcements
     */
    async getAll(req, res) {
        try {
            const announcements = await AnnouncementService.getAllAnnouncements();
            return successResponse(res, announcements, 'Announcements retrieved');
        } catch (error) {
            return errorResponse(res, error.message);
        }
    },

    /**
     * Get announcement by ID
     * GET /api/announcements/:id
     */
    async getById(req, res) {
        try {
            const { id } = req.params;
            const announcement = await AnnouncementService.getAnnouncementById(parseInt(id, 10));

            if (!announcement) {
                return errorResponse(res, 'Announcement not found', 404);
            }

            return successResponse(res, announcement, 'Announcement retrieved');
        } catch (error) {
            return errorResponse(res, error.message);
        }
    },

    /**
     * Create announcement
     * POST /api/announcements
     */
    async create(req, res) {
        try {
            const announcement = await AnnouncementService.createAnnouncement(req.body);
            return successResponse(res, announcement, 'Announcement created', 201);
        } catch (error) {
            return errorResponse(res, error.message);
        }
    },

    /**
     * Delete announcement
     * DELETE /api/announcements/:id
     */
    async delete(req, res) {
        try {
            const { id } = req.params;
            const deleted = await AnnouncementService.deleteAnnouncement(parseInt(id, 10));

            if (!deleted) {
                return errorResponse(res, 'Announcement not found', 404);
            }

            return successResponse(res, null, 'Announcement deleted');
        } catch (error) {
            return errorResponse(res, error.message);
        }
    }
};

module.exports = AnnouncementController;
