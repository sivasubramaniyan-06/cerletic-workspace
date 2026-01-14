/**
 * Announcement Routes
 * 
 * @description API routes for announcement endpoints
 * @author Cerletic Automation
 */

const express = require('express');
const router = express.Router();
const { AnnouncementController } = require('../controllers');
const { roleCheck } = require('../middleware/roleCheck');

/**
 * @route   GET /api/announcements
 * @desc    Get all announcements
 * @access  All employees
 */
router.get('/', AnnouncementController.getAll);

/**
 * @route   GET /api/announcements/:id
 * @desc    Get announcement by ID
 * @access  All employees
 */
router.get('/:id', AnnouncementController.getById);

/**
 * @route   POST /api/announcements
 * @desc    Create new announcement
 * @access  Founder only
 */
router.post('/', roleCheck('founder'), AnnouncementController.create);

/**
 * @route   DELETE /api/announcements/:id
 * @desc    Delete announcement
 * @access  Founder only
 */
router.delete('/:id', roleCheck('founder'), AnnouncementController.delete);

module.exports = router;
