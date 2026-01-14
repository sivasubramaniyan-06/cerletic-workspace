/**
 * Task Routes
 * 
 * @description API routes for task endpoints
 * @author Cerletic Automation
 */

const express = require('express');
const router = express.Router();
const { TaskController } = require('../controllers');
const { roleCheck } = require('../middleware/roleCheck');

/**
 * @route   GET /api/tasks
 * @desc    Get all tasks (filtered by role/assignment)
 * @access  All employees
 */
router.get('/', TaskController.getAll);

/**
 * @route   GET /api/tasks/:id
 * @desc    Get task by ID
 * @access  All employees
 */
router.get('/:id', TaskController.getById);

/**
 * @route   POST /api/tasks
 * @desc    Create new task
 * @access  Founder only
 */
router.post('/', roleCheck('founder'), TaskController.create);

/**
 * @route   PUT /api/tasks/:id
 * @desc    Update task
 * @access  All employees (but limited for regular employees)
 */
router.put('/:id', TaskController.update);

/**
 * @route   PATCH /api/tasks/:id/status
 * @desc    Update task status only
 * @access  All employees
 */
router.patch('/:id/status', TaskController.updateStatus);

/**
 * @route   DELETE /api/tasks/:id
 * @desc    Delete task
 * @access  Founder only
 */
router.delete('/:id', roleCheck('founder'), TaskController.delete);

module.exports = router;
