/**
 * Employee Service
 * 
 * @description Business logic for employee operations
 * @author Cerletic Automation
 */

const { Employee, Task, Project } = require('../models');

/**
 * Employee service with business logic
 */
const EmployeeService = {
    /**
     * Get all employees
     * @returns {Promise<Array>} All employees
     */
    async getAllEmployees() {
        return Employee.findAll();
    },

    /**
     * Get employee by ID with stats
     * @param {number} id - Employee ID
     * @returns {Promise<Object|null>} Employee with stats or null
     */
    async getEmployeeById(id) {
        const [employee, taskCounts, projects] = await Promise.all([
            Employee.findById(id),
            Task.countByStatus({ assigneeId: id }),
            Project.findByOwner(id)
        ]);

        if (!employee) {
            return null;
        }

        return {
            ...employee,
            stats: {
                tasks: taskCounts,
                projectsOwned: projects.length
            },
            projects
        };
    },

    /**
     * Create new employee
     * @param {Object} data - Employee data
     * @returns {Promise<Object>} Created employee
     */
    async createEmployee(data) {
        // Check for duplicate email
        const existing = await Employee.findByEmail(data.email);
        if (existing) {
            throw new Error('Employee with this email already exists');
        }
        return Employee.create(data);
    },

    /**
     * Update employee
     * @param {number} id - Employee ID
     * @param {Object} data - Update data
     * @returns {Promise<Object>} Updated employee
     */
    async updateEmployee(id, data) {
        return Employee.update(id, data);
    },

    /**
     * Delete employee
     * @param {number} id - Employee ID
     * @returns {Promise<boolean>} Success status
     */
    async deleteEmployee(id) {
        // Note: Consider handling task reassignment in production
        return Employee.delete(id);
    },

    /**
     * Get employees by role
     * @param {string} role - Role filter
     * @returns {Promise<Array>} Filtered employees
     */
    async getEmployeesByRole(role) {
        return Employee.findByRole(role);
    }
};

module.exports = EmployeeService;
