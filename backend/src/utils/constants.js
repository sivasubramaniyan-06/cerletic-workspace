/**
 * Application Constants
 * 
 * @description Centralized constant definitions
 * @author Cerletic Automation
 */

/**
 * User roles
 */
const USER_ROLES = {
    FOUNDER: 'founder',
    EMPLOYEE: 'employee'
};

/**
 * Project statuses
 */
const PROJECT_STATUS = {
    ACTIVE: 'active',
    ON_HOLD: 'on-hold',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled'
};

/**
 * Task statuses
 */
const TASK_STATUS = {
    TODO: 'todo',
    IN_PROGRESS: 'in-progress',
    COMPLETED: 'completed'
};

/**
 * Task priorities
 */
const TASK_PRIORITY = {
    LOW: 'low',
    MEDIUM: 'medium',
    HIGH: 'high',
    URGENT: 'urgent'
};

/**
 * Announcement priorities
 */
const ANNOUNCEMENT_PRIORITY = {
    NORMAL: 'normal',
    IMPORTANT: 'important',
    CRITICAL: 'critical'
};

/**
 * Company info categories
 */
const COMPANY_INFO_CATEGORY = {
    GENERAL: 'general',
    POLICY: 'policy',
    DOCUMENT: 'document'
};

module.exports = {
    USER_ROLES,
    PROJECT_STATUS,
    TASK_STATUS,
    TASK_PRIORITY,
    ANNOUNCEMENT_PRIORITY,
    COMPANY_INFO_CATEGORY
};
