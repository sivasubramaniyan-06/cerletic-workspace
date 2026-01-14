/**
 * Company Controller
 * 
 * @description Request handlers for company info endpoints
 * @author Cerletic Automation
 */

const { CompanyService } = require('../services');
const { successResponse, errorResponse } = require('../utils/apiResponse');

/**
 * Company controller
 */
const CompanyController = {
    /**
     * Get all company info
     * GET /api/company
     */
    async getAll(req, res) {
        try {
            const info = await CompanyService.getAllInfo();
            return successResponse(res, info, 'Company info retrieved');
        } catch (error) {
            return errorResponse(res, error.message);
        }
    },

    /**
     * Get about section
     * GET /api/company/about
     */
    async getAbout(req, res) {
        try {
            const about = await CompanyService.getAbout();
            return successResponse(res, about, 'About info retrieved');
        } catch (error) {
            return errorResponse(res, error.message);
        }
    },

    /**
     * Get policies
     * GET /api/company/policies
     */
    async getPolicies(req, res) {
        try {
            const policies = await CompanyService.getPolicies();
            return successResponse(res, policies, 'Policies retrieved');
        } catch (error) {
            return errorResponse(res, error.message);
        }
    },

    /**
     * Get documents
     * GET /api/company/documents
     */
    async getDocuments(req, res) {
        try {
            const documents = await CompanyService.getDocuments();
            return successResponse(res, documents, 'Documents retrieved');
        } catch (error) {
            return errorResponse(res, error.message);
        }
    },

    /**
     * Create or update company info
     * POST /api/company
     */
    async createInfo(req, res) {
        try {
            const { key, title, content, category } = req.body;

            if (!key || !title) {
                return errorResponse(res, 'Key and title are required', 400);
            }

            const info = await CompanyService.upsertInfo({ key, title, content, category });
            return successResponse(res, info, 'Company info created successfully', 201);
        } catch (error) {
            return errorResponse(res, error.message);
        }
    },

    /**
     * Update company info by key
     * PUT /api/company/:key
     */
    async updateInfo(req, res) {
        try {
            const { key } = req.params;
            const { title, content, category } = req.body;

            const info = await CompanyService.upsertInfo({ key, title, content, category });
            return successResponse(res, info, 'Company info updated successfully');
        } catch (error) {
            return errorResponse(res, error.message);
        }
    },

    /**
     * Delete company info by key
     * DELETE /api/company/:key
     */
    async deleteInfo(req, res) {
        try {
            const { key } = req.params;

            const deleted = await CompanyService.deleteInfo(key);
            if (!deleted) {
                return errorResponse(res, 'Company info not found', 404);
            }

            return successResponse(res, null, 'Company info deleted successfully');
        } catch (error) {
            return errorResponse(res, error.message);
        }
    }
};

module.exports = CompanyController;
