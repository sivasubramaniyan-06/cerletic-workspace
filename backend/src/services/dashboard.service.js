/**
 * Dashboard Service
 * 
 * @description Business logic for dashboard operations
 * @author Cerletic Automation
 */

const { Employee, Project, Task, Announcement } = require('../models');

/**
 * Dashboard service with stats aggregation
 */
const DashboardService = {
    /**
     * Get founder dashboard overview
     * @returns {Promise<Object>} Dashboard data
     */
    async getFounderDashboard() {
        const [
            employeeCount,
            projectCountActive,
            projectCountCompleted,
            taskCounts,
            recentAnnouncements
        ] = await Promise.all([
            Employee.count(),
            Project.count('active'),
            Project.count('completed'),
            Task.countByStatus({}),
            Announcement.findRecent(3)
        ]);

        return {
            stats: {
                totalEmployees: employeeCount,
                activeProjects: projectCountActive,
                completedProjects: projectCountCompleted,
                tasks: taskCounts
            },
            recentAnnouncements
        };
    },

    /**
     * Get employee dashboard overview
     * @param {number} employeeId - Employee ID
     * @returns {Promise<Object>} Dashboard data
     */
    async getEmployeeDashboard(employeeId) {
        const [
            employee,
            tasks,
            taskCounts,
            recentAnnouncements
        ] = await Promise.all([
            Employee.findById(employeeId),
            Task.findByAssignee(employeeId),
            Task.countByStatus({ assigneeId: employeeId }),
            Announcement.findRecent(3)
        ]);

        // Get upcoming deadlines (next 7 days)
        const upcomingTasks = tasks
            .filter(t => t.deadline && t.status !== 'completed')
            .slice(0, 5);

        return {
            employee,
            stats: {
                tasks: taskCounts
            },
            upcomingTasks,
            recentAnnouncements
        };
    }
};

module.exports = DashboardService;
