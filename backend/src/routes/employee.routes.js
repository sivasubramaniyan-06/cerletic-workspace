/**
 * Employee Routes
 * 
 * @description API routes for employee endpoints
 * @author Cerletic Automation
 */

const express = require('express');
const router = express.Router();
const { EmployeeController } = require('../controllers');
const { roleCheck } = require('../middleware/roleCheck');

/**
 * @route   GET /api/employees
 * @desc    Get all employees
 * @access  Founder only
 */
router.get('/', roleCheck('founder'), EmployeeController.getAll);

/**
 * @route   GET /api/employees/:id
 * @desc    Get employee by ID
 * @access  All employees
 */
router.get('/:id', EmployeeController.getById);

/**
 * @route   POST /api/employees
 * @desc    Create new employee
 * @access  Founder only
 */
router.post('/', roleCheck('founder'), EmployeeController.create);

/**
 * @route   PUT /api/employees/:id
 * @desc    Update employee
 * @access  Founder only
 */
router.put('/:id', roleCheck('founder'), EmployeeController.update);

/**
 * @route   DELETE /api/employees/:id
 * @desc    Delete employee
 * @access  Founder only
 */
router.delete('/:id', roleCheck('founder'), EmployeeController.delete);

module.exports = router;
