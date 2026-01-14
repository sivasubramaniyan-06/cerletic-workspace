/**
 * Request Validation Middleware
 * 
 * @description Express-validator result handler
 * @author Cerletic Automation
 */

const { validationResult } = require('express-validator');

/**
 * Validate request middleware
 * Checks express-validator results and returns errors if any
 * @param {Object} req - Express request
 * @param {Object} res - Express response
 * @param {Function} next - Next middleware
 */
const validateRequest = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: errors.array().map(err => ({
                field: err.path,
                message: err.msg
            }))
        });
    }

    next();
};

module.exports = { validateRequest };
