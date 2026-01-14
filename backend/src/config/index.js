/**
 * Configuration Module Exports
 * 
 * @description Central export for all configuration modules
 * @author Cerletic Automation
 */

const env = require('./env');
const database = require('./database');

module.exports = {
    env,
    database
};
