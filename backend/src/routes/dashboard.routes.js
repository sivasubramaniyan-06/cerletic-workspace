/**
 * Dashboard Routes
 * 
 * @description API routes for dashboard endpoints
 * @author Cerletic Automation
 */

const express = require('express');
const router = express.Router();
const { DashboardController } = require('../controllers');
const { roleCheck } = require('../middleware/roleCheck');

/**
 * @route   GET /api/dashboard/founder
 * @desc    Get founder dashboard overview
 * @access  Founder only
 */
router.get('/founder', roleCheck('founder'), DashboardController.getFounderDashboard);

/**
 * @route   GET /api/dashboard/employee
 * @desc    Get employee dashboard overview
 * @access  All employees
 */
router.get('/employee', DashboardController.getEmployeeDashboard);

module.exports = router;
