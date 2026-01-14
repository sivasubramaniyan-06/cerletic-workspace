/**
 * Project Validator
 * 
 * @description Validation rules for project endpoints
 * @author Cerletic Automation
 */

const { body, param } = require('express-validator');

const projectValidators = {
    /**
     * Create project validation
     */
    create: [
        body('name')
            .trim()
            .notEmpty()
            .withMessage('Project name is required')
            .isLength({ max: 255 })
            .withMessage('Project name must be less than 255 characters'),
        body('description')
            .optional()
            .trim(),
        body('status')
            .optional()
            .isIn(['active', 'on-hold', 'completed', 'cancelled'])
            .withMessage('Invalid project status'),
        body('ownerId')
            .optional()
            .isInt({ min: 1 })
            .withMessage('Invalid owner ID'),
        body('startDate')
            .optional()
            .isISO8601()
            .withMessage('Invalid start date format'),
        body('endDate')
            .optional()
            .isISO8601()
            .withMessage('Invalid end date format')
    ],

    /**
     * Update project validation
     */
    update: [
        param('id')
            .isInt({ min: 1 })
            .withMessage('Invalid project ID'),
        body('name')
            .optional()
            .trim()
            .notEmpty()
            .withMessage('Project name cannot be empty')
            .isLength({ max: 255 })
            .withMessage('Project name must be less than 255 characters'),
        body('status')
            .optional()
            .isIn(['active', 'on-hold', 'completed', 'cancelled'])
            .withMessage('Invalid project status')
    ],

    /**
     * Get by ID validation
     */
    getById: [
        param('id')
            .isInt({ min: 1 })
            .withMessage('Invalid project ID')
    ]
};

module.exports = projectValidators;
