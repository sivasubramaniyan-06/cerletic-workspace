/**
 * Task Service
 * 
 * @description API calls for tasks
 * @author Cerletic Automation
 */

import api from './api';

const taskService = {
    getAll: (filters = {}) => api.get('/tasks', { params: filters }),
    getById: (id) => api.get(`/tasks/${id}`),
    create: (data) => api.post('/tasks', data),
    update: (id, data) => api.put(`/tasks/${id}`, data),
    updateStatus: (id, status) => api.patch(`/tasks/${id}/status`, { status }),
    delete: (id) => api.delete(`/tasks/${id}`),
};

export default taskService;
