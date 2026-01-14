/**
 * Dashboard Controller
 * 
 * @description Request handlers for dashboard endpoints
 * @author Cerletic Automation
 */

const { DashboardService } = require('../services');
const { successResponse, errorResponse } = require('../utils/apiResponse');

/**
 * Dashboard controller
 */
const DashboardController = {
    /**
     * Get founder dashboard
     * GET /api/dashboard/founder
     */
    async getFounderDashboard(req, res) {
        try {
            const data = await DashboardService.getFounderDashboard();
            return successResponse(res, data, 'Founder dashboard retrieved');
        } catch (error) {
            return errorResponse(res, error.message);
        }
    },

    /**
     * Get employee dashboard
     * GET /api/dashboard/employee
     */
    async getEmployeeDashboard(req, res) {
        try {
            // In production, get from auth context
            // For now, use query param or header
            const employeeId = req.query.employeeId || req.headers['x-employee-id'];

            if (!employeeId) {
                return errorResponse(res, 'Employee ID required', 400);
            }

            const data = await DashboardService.getEmployeeDashboard(parseInt(employeeId, 10));
            return successResponse(res, data, 'Employee dashboard retrieved');
        } catch (error) {
            return errorResponse(res, error.message);
        }
    }
};

module.exports = DashboardController;
