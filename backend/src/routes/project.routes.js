/**
 * Project Routes
 * 
 * @description API routes for project endpoints
 * @author Cerletic Automation
 */

const express = require('express');
const router = express.Router();
const { ProjectController } = require('../controllers');
const { roleCheck } = require('../middleware/roleCheck');

/**
 * @route   GET /api/projects
 * @desc    Get all projects
 * @access  Founder only
 */
router.get('/', roleCheck('founder'), ProjectController.getAll);

/**
 * @route   GET /api/projects/:id
 * @desc    Get project by ID
 * @access  All employees
 */
router.get('/:id', ProjectController.getById);

/**
 * @route   POST /api/projects
 * @desc    Create new project
 * @access  Founder only
 */
router.post('/', roleCheck('founder'), ProjectController.create);

/**
 * @route   PUT /api/projects/:id
 * @desc    Update project
 * @access  Founder only
 */
router.put('/:id', roleCheck('founder'), ProjectController.update);

/**
 * @route   DELETE /api/projects/:id
 * @desc    Delete project
 * @access  Founder only
 */
router.delete('/:id', roleCheck('founder'), ProjectController.delete);

module.exports = router;
