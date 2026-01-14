/**
 * Request Logger Middleware
 * 
 * @description Custom request logging for debugging
 * @author Cerletic Automation
 */

/**
 * Request logger middleware
 * @param {Object} req - Express request
 * @param {Object} res - Express response
 * @param {Function} next - Next middleware
 */
const requestLogger = (req, res, next) => {
    const startTime = Date.now();

    // Log on response finish
    res.on('finish', () => {
        const duration = Date.now() - startTime;
        const logData = {
            method: req.method,
            path: req.path,
            status: res.statusCode,
            duration: `${duration}ms`,
            userRole: req.headers['x-user-role'] || 'unknown'
        };

        console.log(JSON.stringify(logData));
    });

    next();
};

module.exports = { requestLogger };
