/**
 * Helper Utilities
 * 
 * @description General utility functions
 * @author Cerletic Automation
 */

/**
 * Format date to ISO string
 * @param {Date|string} date - Date to format
 * @returns {string} ISO date string
 */
const formatDate = (date) => {
    if (!date) return null;
    return new Date(date).toISOString();
};

/**
 * Convert camelCase to snake_case
 * @param {string} str - String to convert
 * @returns {string} Snake case string
 */
const toSnakeCase = (str) => {
    return str.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`);
};

/**
 * Convert snake_case to camelCase
 * @param {string} str - String to convert
 * @returns {string} Camel case string
 */
const toCamelCase = (str) => {
    return str.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
};

/**
 * Convert object keys from snake_case to camelCase
 * @param {Object} obj - Object to convert
 * @returns {Object} Object with camelCase keys
 */
const keysToCamelCase = (obj) => {
    if (obj === null || typeof obj !== 'object') {
        return obj;
    }

    if (Array.isArray(obj)) {
        return obj.map(keysToCamelCase);
    }

    return Object.keys(obj).reduce((acc, key) => {
        acc[toCamelCase(key)] = keysToCamelCase(obj[key]);
        return acc;
    }, {});
};

/**
 * Delay execution (for testing/debugging)
 * @param {number} ms - Milliseconds to delay
 * @returns {Promise} Promise that resolves after delay
 */
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Generate random ID (for testing/development)
 * @param {number} length - Length of ID
 * @returns {string} Random ID
 */
const generateId = (length = 8) => {
    return Math.random().toString(36).substring(2, 2 + length);
};

module.exports = {
    formatDate,
    toSnakeCase,
    toCamelCase,
    keysToCamelCase,
    delay,
    generateId
};
