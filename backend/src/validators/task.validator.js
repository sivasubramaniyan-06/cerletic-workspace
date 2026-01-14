/**
 * Task Validator
 * 
 * @description Validation rules for task endpoints
 * @author Cerletic Automation
 */

const { body, param, query } = require('express-validator');

const taskValidators = {
    /**
     * Create task validation
     */
    create: [
        body('title')
            .trim()
            .notEmpty()
            .withMessage('Task title is required')
            .isLength({ max: 255 })
            .withMessage('Task title must be less than 255 characters'),
        body('description')
            .optional()
            .trim(),
        body('status')
            .optional()
            .isIn(['todo', 'in-progress', 'completed'])
            .withMessage('Invalid task status'),
        body('priority')
            .optional()
            .isIn(['low', 'medium', 'high', 'urgent'])
            .withMessage('Invalid task priority'),
        body('projectId')
            .optional()
            .isInt({ min: 1 })
            .withMessage('Invalid project ID'),
        body('assigneeId')
            .optional()
            .isInt({ min: 1 })
            .withMessage('Invalid assignee ID'),
        body('deadline')
            .optional()
            .isISO8601()
            .withMessage('Invalid deadline format')
    ],

    /**
     * Update task validation
     */
    update: [
        param('id')
            .isInt({ min: 1 })
            .withMessage('Invalid task ID'),
        body('title')
            .optional()
            .trim()
            .notEmpty()
            .withMessage('Task title cannot be empty'),
        body('status')
            .optional()
            .isIn(['todo', 'in-progress', 'completed'])
            .withMessage('Invalid task status'),
        body('priority')
            .optional()
            .isIn(['low', 'medium', 'high', 'urgent'])
            .withMessage('Invalid task priority')
    ],

    /**
     * Update status validation
     */
    updateStatus: [
        param('id')
            .isInt({ min: 1 })
            .withMessage('Invalid task ID'),
        body('status')
            .notEmpty()
            .withMessage('Status is required')
            .isIn(['todo', 'in-progress', 'completed'])
            .withMessage('Invalid task status')
    ],

    /**
     * Query filters validation
     */
    list: [
        query('projectId')
            .optional()
            .isInt({ min: 1 })
            .withMessage('Invalid project ID'),
        query('assigneeId')
            .optional()
            .isInt({ min: 1 })
            .withMessage('Invalid assignee ID'),
        query('status')
            .optional()
            .isIn(['todo', 'in-progress', 'completed'])
            .withMessage('Invalid status filter'),
        query('priority')
            .optional()
            .isIn(['low', 'medium', 'high', 'urgent'])
            .withMessage('Invalid priority filter')
    ]
};

module.exports = taskValidators;
