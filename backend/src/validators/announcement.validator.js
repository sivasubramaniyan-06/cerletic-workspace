/**
 * Announcement Validator
 * 
 * @description Validation rules for announcement endpoints
 * @author Cerletic Automation
 */

const { body, param } = require('express-validator');

const announcementValidators = {
    /**
     * Create announcement validation
     */
    create: [
        body('title')
            .trim()
            .notEmpty()
            .withMessage('Announcement title is required')
            .isLength({ max: 255 })
            .withMessage('Title must be less than 255 characters'),
        body('content')
            .trim()
            .notEmpty()
            .withMessage('Announcement content is required'),
        body('priority')
            .optional()
            .isIn(['normal', 'important', 'critical'])
            .withMessage('Invalid announcement priority'),
        body('authorId')
            .optional()
            .isInt({ min: 1 })
            .withMessage('Invalid author ID')
    ],

    /**
     * Get by ID validation
     */
    getById: [
        param('id')
            .isInt({ min: 1 })
            .withMessage('Invalid announcement ID')
    ],

    /**
     * Delete validation
     */
    delete: [
        param('id')
            .isInt({ min: 1 })
            .withMessage('Invalid announcement ID')
    ]
};

module.exports = announcementValidators;
