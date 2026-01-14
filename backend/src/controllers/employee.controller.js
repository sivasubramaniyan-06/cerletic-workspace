/**
 * Employee Controller
 * 
 * @description Request handlers for employee endpoints
 * @author Cerletic Automation
 */

const { EmployeeService } = require('../services');
const { successResponse, errorResponse } = require('../utils/apiResponse');

/**
 * Employee controller
 */
const EmployeeController = {
    /**
     * Get all employees
     * GET /api/employees
     */
    async getAll(req, res) {
        try {
            const employees = await EmployeeService.getAllEmployees();
            return successResponse(res, employees, 'Employees retrieved');
        } catch (error) {
            return errorResponse(res, error.message);
        }
    },

    /**
     * Get employee by ID
     * GET /api/employees/:id
     */
    async getById(req, res) {
        try {
            const { id } = req.params;
            const employee = await EmployeeService.getEmployeeById(parseInt(id, 10));

            if (!employee) {
                return errorResponse(res, 'Employee not found', 404);
            }

            return successResponse(res, employee, 'Employee retrieved');
        } catch (error) {
            return errorResponse(res, error.message);
        }
    },

    /**
     * Create employee
     * POST /api/employees
     */
    async create(req, res) {
        try {
            const employee = await EmployeeService.createEmployee(req.body);
            return successResponse(res, employee, 'Employee created', 201);
        } catch (error) {
            return errorResponse(res, error.message);
        }
    },

    /**
     * Update employee
     * PUT /api/employees/:id
     */
    async update(req, res) {
        try {
            const { id } = req.params;
            const employee = await EmployeeService.updateEmployee(parseInt(id, 10), req.body);

            if (!employee) {
                return errorResponse(res, 'Employee not found', 404);
            }

            return successResponse(res, employee, 'Employee updated');
        } catch (error) {
            return errorResponse(res, error.message);
        }
    },

    /**
     * Delete employee
     * DELETE /api/employees/:id
     */
    async delete(req, res) {
        try {
            const { id } = req.params;
            const deleted = await EmployeeService.deleteEmployee(parseInt(id, 10));

            if (!deleted) {
                return errorResponse(res, 'Employee not found', 404);
            }

            return successResponse(res, null, 'Employee deleted');
        } catch (error) {
            return errorResponse(res, error.message);
        }
    }
};

module.exports = EmployeeController;
