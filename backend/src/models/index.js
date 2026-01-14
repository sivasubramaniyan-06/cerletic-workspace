/**
 * Models Module Exports
 * 
 * @description Central export for all database models
 * @author Cerletic Automation
 */

const Employee = require('./Employee');
const Project = require('./Project');
const Task = require('./Task');
const Announcement = require('./Announcement');
const CompanyInfo = require('./CompanyInfo');

module.exports = {
    Employee,
    Project,
    Task,
    Announcement,
    CompanyInfo
};
