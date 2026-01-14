/**
 * API Client
 * 
 * @description Axios instance with base configuration
 * @author Cerletic Automation
 */

import axios from 'axios';

// Create axios instance
const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor
api.interceptors.request.use(
    (config) => {
        // Add role header for development (replace with auth token in production)
        const userRole = typeof window !== 'undefined'
            ? localStorage.getItem('userRole')
            : 'employee';

        if (userRole) {
            config.headers['x-user-role'] = userRole;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor
api.interceptors.response.use(
    (response) => {
        return response.data;
    },
    (error) => {
        // Handle common errors
        const message = error.response?.data?.message || 'An error occurred';
        console.error('API Error:', message);
        return Promise.reject(error);
    }
);

export default api;
