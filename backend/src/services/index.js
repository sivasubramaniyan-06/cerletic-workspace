/**
 * Services Module Exports
 * 
 * @description Central export for all service modules
 * @author Cerletic Automation
 */

const DashboardService = require('./dashboard.service');
const ProjectService = require('./project.service');
const TaskService = require('./task.service');
const AnnouncementService = require('./announcement.service');
const EmployeeService = require('./employee.service');
const CompanyService = require('./company.service');

module.exports = {
    DashboardService,
    ProjectService,
    TaskService,
    AnnouncementService,
    EmployeeService,
    CompanyService
};
