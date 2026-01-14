/**
 * App Data Context
 * 
 * @description Central state management for all application data
 * Single source of truth for employees, projects, tasks, announcements, and activities
 * 
 * @author Cerletic Automation
 * @future Auth integration: Replace currentUser with authenticated user from AuthContext
 */

'use client';

import { createContext, useContext, useState, useCallback, useMemo } from 'react';

// ============================================
// INITIAL DATA (Dummy data - will be replaced by API)
// ============================================

const initialEmployees = [
    { id: 1, name: 'Alex Cerletic', email: 'founder@cerletic.com', role: 'founder', department: 'Executive', status: 'active', createdAt: '2025-01-01' },
    { id: 2, name: 'John Developer', email: 'john.dev@cerletic.com', role: 'employee', department: 'Engineering', status: 'active', createdAt: '2025-06-15' },
    { id: 3, name: 'Sarah Designer', email: 'sarah.designer@cerletic.com', role: 'employee', department: 'Design', status: 'active', createdAt: '2025-07-01' },
    { id: 4, name: 'Mike Operations', email: 'mike.ops@cerletic.com', role: 'employee', department: 'Operations', status: 'active', createdAt: '2025-08-10' },
    { id: 5, name: 'Lisa Marketing', email: 'lisa.marketing@cerletic.com', role: 'employee', department: 'Marketing', status: 'active', createdAt: '2025-09-01' },
    { id: 6, name: 'David Sales', email: 'david.sales@cerletic.com', role: 'employee', department: 'Sales', status: 'inactive', createdAt: '2025-10-15' },
];

const initialProjects = [
    { id: 1, name: 'Company Website Redesign', description: 'Complete overhaul of the public company website with modern design.', status: 'active', ownerId: 2, members: [2, 3], startDate: '2026-01-01', endDate: '2026-03-31', createdAt: '2026-01-01' },
    { id: 2, name: 'Internal Tools v2', description: 'Upgrade internal productivity tools and integrate with existing systems.', status: 'active', ownerId: 2, members: [2], startDate: '2026-01-15', endDate: '2026-04-30', createdAt: '2026-01-05' },
    { id: 3, name: 'Marketing Campaign Q1', description: 'First quarter marketing initiatives including digital ads.', status: 'active', ownerId: 5, members: [5], startDate: '2026-01-01', endDate: '2026-03-31', createdAt: '2026-01-01' },
    { id: 4, name: 'Customer Portal', description: 'Self-service portal for customers to manage accounts.', status: 'on-hold', ownerId: 2, members: [2, 3], startDate: '2026-02-01', endDate: '2026-05-31', createdAt: '2026-01-10' },
    { id: 5, name: 'Sales Dashboard', description: 'Real-time analytics dashboard for the sales team.', status: 'completed', ownerId: 6, members: [6, 2], startDate: '2025-10-01', endDate: '2025-12-31', createdAt: '2025-10-01' },
];

const initialTasks = [
    { id: 1, title: 'Design homepage mockup', description: 'Create wireframes and high-fidelity mockups.', status: 'completed', priority: 'high', projectId: 1, assigneeId: 3, deadline: '2026-01-15', createdAt: '2026-01-02' },
    { id: 2, title: 'Implement responsive layout', description: 'Build responsive grid system.', status: 'in-progress', priority: 'high', projectId: 1, assigneeId: 2, deadline: '2026-01-25', createdAt: '2026-01-05' },
    { id: 3, title: 'Content migration', description: 'Transfer content to new structure.', status: 'todo', priority: 'medium', projectId: 1, assigneeId: 2, deadline: '2026-02-10', createdAt: '2026-01-08' },
    { id: 4, title: 'API integration research', description: 'Document integration requirements.', status: 'completed', priority: 'medium', projectId: 2, assigneeId: 2, deadline: '2026-01-20', createdAt: '2026-01-10' },
    { id: 5, title: 'Database schema design', description: 'Design new database schema.', status: 'in-progress', priority: 'high', projectId: 2, assigneeId: 2, deadline: '2026-01-30', createdAt: '2026-01-12' },
    { id: 6, title: 'Social media calendar', description: 'Plan Q1 social media posts.', status: 'todo', priority: 'medium', projectId: 3, assigneeId: 5, deadline: '2026-01-20', createdAt: '2026-01-05' },
    { id: 7, title: 'Ad creative design', description: 'Design banner ads for campaigns.', status: 'in-progress', priority: 'high', projectId: 3, assigneeId: 3, deadline: '2026-01-18', createdAt: '2026-01-08' },
];

const initialAnnouncements = [
    { id: 1, title: 'Welcome to 2026!', content: 'Happy New Year everyone! Let\'s make 2026 our best year yet.', priority: 'important', authorId: 1, publishedAt: '2026-01-01', createdAt: '2026-01-01' },
    { id: 2, title: 'New Project Management System', content: 'We are launching our new internal project management system today.', priority: 'normal', authorId: 1, publishedAt: '2026-01-05', createdAt: '2026-01-05' },
    { id: 3, title: 'Q4 Results Announcement', content: 'I\'m thrilled to announce that we exceeded our Q4 targets by 15%!', priority: 'important', authorId: 1, publishedAt: '2026-01-03', createdAt: '2026-01-03' },
    { id: 4, title: 'Office Closed for Maintenance', content: 'The office will be closed on January 15th for scheduled maintenance.', priority: 'normal', authorId: 1, publishedAt: '2026-01-08', createdAt: '2026-01-08' },
    { id: 5, title: 'Team Building Event', content: 'Join us for our quarterly team building event on February 1st!', priority: 'normal', authorId: 1, publishedAt: '2026-01-10', createdAt: '2026-01-10' },
];

const initialActivities = [
    { id: 1, type: 'project_created', message: 'Created project "Company Website Redesign"', userId: 1, timestamp: '2026-01-01T09:00:00' },
    { id: 2, type: 'employee_added', message: 'Added employee "John Developer"', userId: 1, timestamp: '2025-06-15T10:30:00' },
    { id: 3, type: 'task_assigned', message: 'Assigned task "Design homepage mockup" to Sarah Designer', userId: 1, timestamp: '2026-01-02T14:00:00' },
    { id: 4, type: 'announcement_posted', message: 'Posted announcement "Welcome to 2026!"', userId: 1, timestamp: '2026-01-01T08:00:00' },
];

// ============================================
// CONTEXT
// ============================================

const AppDataContext = createContext(null);

// ============================================
// PROVIDER
// ============================================

export function AppDataProvider({ children }) {
    // State
    const [employees, setEmployees] = useState(initialEmployees);
    const [projects, setProjects] = useState(initialProjects);
    const [tasks, setTasks] = useState(initialTasks);
    const [announcements, setAnnouncements] = useState(initialAnnouncements);
    const [activities, setActivities] = useState(initialActivities);

    // ID generators
    const generateId = (items) => Math.max(0, ...items.map(i => i.id)) + 1;

    // ----------------------------------------
    // ACTIVITY LOGGING
    // ----------------------------------------
    const logActivity = useCallback((type, message, userId = 1) => {
        const activity = {
            id: Date.now(),
            type,
            message,
            userId,
            timestamp: new Date().toISOString(),
        };
        setActivities(prev => [activity, ...prev]);
    }, []);

    // ----------------------------------------
    // EMPLOYEE ACTIONS
    // ----------------------------------------
    const addEmployee = useCallback((employeeData) => {
        const newEmployee = {
            ...employeeData,
            id: generateId(employees),
            status: employeeData.status || 'active',
            createdAt: new Date().toISOString().split('T')[0],
        };
        setEmployees(prev => [...prev, newEmployee]);
        logActivity('employee_added', `Added employee "${newEmployee.name}"`, 1);
        return newEmployee;
    }, [employees, logActivity]);

    const updateEmployee = useCallback((id, updates) => {
        setEmployees(prev => prev.map(emp =>
            emp.id === id ? { ...emp, ...updates } : emp
        ));
        const employee = employees.find(e => e.id === id);
        logActivity('employee_updated', `Updated employee "${employee?.name || id}"`, 1);
    }, [employees, logActivity]);

    const toggleEmployeeStatus = useCallback((id) => {
        setEmployees(prev => prev.map(emp => {
            if (emp.id === id) {
                const newStatus = emp.status === 'active' ? 'inactive' : 'active';
                logActivity('employee_status_changed', `${newStatus === 'active' ? 'Activated' : 'Deactivated'} employee "${emp.name}"`, 1);
                return { ...emp, status: newStatus };
            }
            return emp;
        }));
    }, [logActivity]);

    const deleteEmployee = useCallback((id) => {
        const employee = employees.find(e => e.id === id);
        setEmployees(prev => prev.filter(emp => emp.id !== id));
        logActivity('employee_deleted', `Deleted employee "${employee?.name || id}"`, 1);
    }, [employees, logActivity]);

    // ----------------------------------------
    // PROJECT ACTIONS
    // ----------------------------------------
    const addProject = useCallback((projectData) => {
        const newProject = {
            ...projectData,
            id: generateId(projects),
            members: projectData.members || [],
            createdAt: new Date().toISOString().split('T')[0],
        };
        setProjects(prev => [...prev, newProject]);
        logActivity('project_created', `Created project "${newProject.name}"`, 1);
        return newProject;
    }, [projects, logActivity]);

    const updateProject = useCallback((id, updates) => {
        setProjects(prev => prev.map(proj =>
            proj.id === id ? { ...proj, ...updates } : proj
        ));
        const project = projects.find(p => p.id === id);
        logActivity('project_updated', `Updated project "${project?.name || id}"`, 1);
    }, [projects, logActivity]);

    const deleteProject = useCallback((id) => {
        const project = projects.find(p => p.id === id);
        setProjects(prev => prev.filter(proj => proj.id !== id));
        // Also delete associated tasks
        setTasks(prev => prev.filter(task => task.projectId !== id));
        logActivity('project_deleted', `Deleted project "${project?.name || id}"`, 1);
    }, [projects, logActivity]);

    // ----------------------------------------
    // TASK ACTIONS
    // ----------------------------------------
    const addTask = useCallback((taskData) => {
        const newTask = {
            ...taskData,
            id: generateId(tasks),
            status: taskData.status || 'todo',
            createdAt: new Date().toISOString().split('T')[0],
        };
        setTasks(prev => [...prev, newTask]);
        const assignee = employees.find(e => e.id === newTask.assigneeId);
        logActivity('task_created', `Created task "${newTask.title}" assigned to ${assignee?.name || 'unassigned'}`, 1);
        return newTask;
    }, [tasks, employees, logActivity]);

    const updateTask = useCallback((id, updates) => {
        setTasks(prev => prev.map(task =>
            task.id === id ? { ...task, ...updates } : task
        ));
        const task = tasks.find(t => t.id === id);
        logActivity('task_updated', `Updated task "${task?.title || id}"`, 1);
    }, [tasks, logActivity]);

    const updateTaskStatus = useCallback((id, status) => {
        setTasks(prev => prev.map(task =>
            task.id === id ? { ...task, status } : task
        ));
        const task = tasks.find(t => t.id === id);
        logActivity('task_status_changed', `Changed task "${task?.title}" status to ${status}`, 1);
    }, [tasks, logActivity]);

    const deleteTask = useCallback((id) => {
        const task = tasks.find(t => t.id === id);
        setTasks(prev => prev.filter(task => task.id !== id));
        logActivity('task_deleted', `Deleted task "${task?.title || id}"`, 1);
    }, [tasks, logActivity]);

    // ----------------------------------------
    // ANNOUNCEMENT ACTIONS
    // ----------------------------------------
    const addAnnouncement = useCallback((announcementData) => {
        const newAnnouncement = {
            ...announcementData,
            id: generateId(announcements),
            authorId: 1, // Hardcoded founder for now
            publishedAt: new Date().toISOString().split('T')[0],
            createdAt: new Date().toISOString().split('T')[0],
        };
        setAnnouncements(prev => [newAnnouncement, ...prev]);
        logActivity('announcement_posted', `Posted announcement "${newAnnouncement.title}"`, 1);
        return newAnnouncement;
    }, [announcements, logActivity]);

    const deleteAnnouncement = useCallback((id) => {
        const announcement = announcements.find(a => a.id === id);
        setAnnouncements(prev => prev.filter(ann => ann.id !== id));
        logActivity('announcement_deleted', `Deleted announcement "${announcement?.title || id}"`, 1);
    }, [announcements, logActivity]);

    // ----------------------------------------
    // COMPUTED VALUES (for dashboards)
    // ----------------------------------------
    const stats = useMemo(() => ({
        totalEmployees: employees.filter(e => e.status === 'active').length,
        activeProjects: projects.filter(p => p.status === 'active').length,
        openTasks: tasks.filter(t => t.status !== 'completed').length,
        completedTasks: tasks.filter(t => t.status === 'completed').length,
        totalAnnouncements: announcements.length,
    }), [employees, projects, tasks, announcements]);

    // Get tasks/projects for specific employee
    const getEmployeeTasks = useCallback((employeeId) => {
        return tasks.filter(t => t.assigneeId === employeeId);
    }, [tasks]);

    const getEmployeeProjects = useCallback((employeeId) => {
        return projects.filter(p => p.members.includes(employeeId) || p.ownerId === employeeId);
    }, [projects]);

    const getProjectTasks = useCallback((projectId) => {
        return tasks.filter(t => t.projectId === projectId);
    }, [tasks]);

    // Get employee by ID
    const getEmployee = useCallback((id) => {
        return employees.find(e => e.id === id);
    }, [employees]);

    // Get active employees only
    const activeEmployees = useMemo(() => {
        return employees.filter(e => e.status === 'active');
    }, [employees]);

    // ----------------------------------------
    // CONTEXT VALUE
    // ----------------------------------------
    const value = {
        // Data
        employees,
        projects,
        tasks,
        announcements,
        activities,

        // Computed
        stats,
        activeEmployees,

        // Employee actions
        addEmployee,
        updateEmployee,
        toggleEmployeeStatus,
        deleteEmployee,
        getEmployee,

        // Project actions
        addProject,
        updateProject,
        deleteProject,
        getEmployeeProjects,
        getProjectTasks,

        // Task actions
        addTask,
        updateTask,
        updateTaskStatus,
        deleteTask,
        getEmployeeTasks,

        // Announcement actions
        addAnnouncement,
        deleteAnnouncement,

        // Activity
        logActivity,
    };

    return (
        <AppDataContext.Provider value={value}>
            {children}
        </AppDataContext.Provider>
    );
}

// ============================================
// HOOK
// ============================================

export function useAppData() {
    const context = useContext(AppDataContext);

    if (!context) {
        throw new Error('useAppData must be used within an AppDataProvider');
    }

    return context;
}
