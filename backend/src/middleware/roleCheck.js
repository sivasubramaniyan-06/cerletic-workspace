/**
 * Role Check Middleware
 * 
 * @description Hardcoded role-based access control (future: auth integration)
 * @author Cerletic Automation
 */

const { USER_ROLES } = require('../utils/constants');

/**
 * Role check middleware factory
 * 
 * IMPORTANT: This is a placeholder for future authentication.
 * Currently reads role from x-user-role header for development.
 * Replace with JWT/session-based auth in production.
 * 
 * @param {string|string[]} allowedRoles - Role(s) allowed to access
 * @returns {Function} Express middleware
 */
const roleCheck = (allowedRoles) => {
    // Normalize to array
    const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];

    return (req, res, next) => {
        // Get role from header (DEV ONLY - replace with auth in production)
        const userRole = req.headers['x-user-role'] || 'employee';

        // Validate role exists
        if (!Object.values(USER_ROLES).includes(userRole)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid user role'
            });
        }

        // Check if user role is allowed
        if (!roles.includes(userRole)) {
            return res.status(403).json({
                success: false,
                message: 'Access denied. Insufficient permissions.'
            });
        }

        // Add role to request for downstream use
        req.userRole = userRole;
        next();
    };
};

module.exports = { roleCheck };
