/**
 * Routes Aggregator
 * 
 * @description Central route configuration
 * @author Cerletic Automation
 */

const express = require('express');
const router = express.Router();

// Import route modules
const dashboardRoutes = require('./dashboard.routes');
const projectRoutes = require('./project.routes');
const taskRoutes = require('./task.routes');
const announcementRoutes = require('./announcement.routes');
const employeeRoutes = require('./employee.routes');
const companyRoutes = require('./company.routes');

// Mount routes
router.use('/dashboard', dashboardRoutes);
router.use('/projects', projectRoutes);
router.use('/tasks', taskRoutes);
router.use('/announcements', announcementRoutes);
router.use('/employees', employeeRoutes);
router.use('/company', companyRoutes);

// API info endpoint
router.get('/', (req, res) => {
    res.json({
        name: 'Cerletic Workspace API',
        version: '1.0.0',
        endpoints: {
            dashboard: '/api/dashboard',
            projects: '/api/projects',
            tasks: '/api/tasks',
            announcements: '/api/announcements',
            employees: '/api/employees',
            company: '/api/company'
        }
    });
});

module.exports = router;
