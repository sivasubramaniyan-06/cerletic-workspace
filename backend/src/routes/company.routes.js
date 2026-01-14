/**
 * Company Routes
 * 
 * @description API routes for company info endpoints
 * @author Cerletic Automation
 */

const express = require('express');
const router = express.Router();
const { CompanyController } = require('../controllers');
const { roleCheck } = require('../middleware/roleCheck');
const { USER_ROLES } = require('../utils/constants');

/**
 * @route   GET /api/company
 * @desc    Get all company info
 * @access  All employees
 */
router.get('/', CompanyController.getAll);

/**
 * @route   GET /api/company/about
 * @desc    Get about section
 * @access  All employees
 */
router.get('/about', CompanyController.getAbout);

/**
 * @route   GET /api/company/policies
 * @desc    Get policies
 * @access  All employees
 */
router.get('/policies', CompanyController.getPolicies);

/**
 * @route   GET /api/company/documents
 * @desc    Get internal documents
 * @access  All employees
 */
router.get('/documents', CompanyController.getDocuments);

/**
 * @route   POST /api/company
 * @desc    Create company info
 * @access  Founder only
 */
router.post('/', roleCheck(USER_ROLES.FOUNDER), CompanyController.createInfo);

/**
 * @route   PUT /api/company/:key
 * @desc    Update company info by key
 * @access  Founder only
 */
router.put('/:key', roleCheck(USER_ROLES.FOUNDER), CompanyController.updateInfo);

/**
 * @route   DELETE /api/company/:key
 * @desc    Delete company info by key
 * @access  Founder only
 */
router.delete('/:key', roleCheck(USER_ROLES.FOUNDER), CompanyController.deleteInfo);

module.exports = router;

