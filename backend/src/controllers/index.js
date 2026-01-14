/**
 * Controllers Module Exports
 * 
 * @description Central export for all controller modules
 * @author Cerletic Automation
 */

const DashboardController = require('./dashboard.controller');
const ProjectController = require('./project.controller');
const TaskController = require('./task.controller');
const AnnouncementController = require('./announcement.controller');
const EmployeeController = require('./employee.controller');
const CompanyController = require('./company.controller');

module.exports = {
    DashboardController,
    ProjectController,
    TaskController,
    AnnouncementController,
    EmployeeController,
    CompanyController
};
