/**
 * Validators Module Exports
 * 
 * @description Central export for all validation modules
 * @author Cerletic Automation
 */

const projectValidators = require('./project.validator');
const taskValidators = require('./task.validator');
const announcementValidators = require('./announcement.validator');

module.exports = {
    projectValidators,
    taskValidators,
    announcementValidators
};
