/**
 * Task Controller
 * 
 * @description Request handlers for task endpoints
 * @author Cerletic Automation
 */

const { TaskService } = require('../services');
const { successResponse, errorResponse } = require('../utils/apiResponse');

/**
 * Task controller
 */
const TaskController = {
    /**
     * Get all tasks (with optional filters)
     * GET /api/tasks
     */
    async getAll(req, res) {
        try {
            const { projectId, assigneeId, status, priority } = req.query;

            const filters = {};
            if (projectId) filters.projectId = parseInt(projectId, 10);
            if (assigneeId) filters.assigneeId = parseInt(assigneeId, 10);
            if (status) filters.status = status;
            if (priority) filters.priority = priority;

            const tasks = await TaskService.getAllTasks(filters);
            return successResponse(res, tasks, 'Tasks retrieved');
        } catch (error) {
            return errorResponse(res, error.message);
        }
    },

    /**
     * Get task by ID
     * GET /api/tasks/:id
     */
    async getById(req, res) {
        try {
            const { id } = req.params;
            const task = await TaskService.getTaskById(parseInt(id, 10));

            if (!task) {
                return errorResponse(res, 'Task not found', 404);
            }

            return successResponse(res, task, 'Task retrieved');
        } catch (error) {
            return errorResponse(res, error.message);
        }
    },

    /**
     * Create task
     * POST /api/tasks
     */
    async create(req, res) {
        try {
            const task = await TaskService.createTask(req.body);
            return successResponse(res, task, 'Task created', 201);
        } catch (error) {
            return errorResponse(res, error.message);
        }
    },

    /**
     * Update task
     * PUT /api/tasks/:id
     */
    async update(req, res) {
        try {
            const { id } = req.params;
            const task = await TaskService.updateTask(parseInt(id, 10), req.body);

            if (!task) {
                return errorResponse(res, 'Task not found', 404);
            }

            return successResponse(res, task, 'Task updated');
        } catch (error) {
            return errorResponse(res, error.message);
        }
    },

    /**
     * Update task status only
     * PATCH /api/tasks/:id/status
     */
    async updateStatus(req, res) {
        try {
            const { id } = req.params;
            const { status } = req.body;

            if (!status) {
                return errorResponse(res, 'Status is required', 400);
            }

            const task = await TaskService.updateTaskStatus(parseInt(id, 10), status);

            if (!task) {
                return errorResponse(res, 'Task not found', 404);
            }

            return successResponse(res, task, 'Task status updated');
        } catch (error) {
            return errorResponse(res, error.message);
        }
    },

    /**
     * Delete task
     * DELETE /api/tasks/:id
     */
    async delete(req, res) {
        try {
            const { id } = req.params;
            const deleted = await TaskService.deleteTask(parseInt(id, 10));

            if (!deleted) {
                return errorResponse(res, 'Task not found', 404);
            }

            return successResponse(res, null, 'Task deleted');
        } catch (error) {
            return errorResponse(res, error.message);
        }
    }
};

module.exports = TaskController;
