import axios from 'axios';
import { mockUsers } from '../data/mockData';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('skillswap_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getMe: () => api.get('/auth/me'),
};

// Users API
export const usersAPI = {
  getUsers: () => api.get('/users'),
  getUser: (id) => api.get(`/users/${id}`),
  updateUser: (id, userData) => api.put(`/users/${id}`, userData),
  addOfferedSkill: (id, skillData) => api.post(`/users/${id}/skills/offered`, skillData),
  addWantedSkill: (id, skillData) => api.post(`/users/${id}/skills/wanted`, skillData),
};

// Skills API
export const skillsAPI = {
  getSwaps: () => api.get('/swaps'),
  createSwap: (swapData) => api.post('/swaps', swapData),
  updateSwap: (id, swapData) => api.put(`/swaps/${id}`, swapData),
  addMessage: (id, messageData) => api.post(`/swaps/${id}/messages`, messageData),
  getUserSwaps: (userId) => api.get(`/swaps/user/${userId}`),
};

// Fallback functions if API is not available
export const getMockUsers = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ data: { success: true, data: mockUsers } });
    }, 500);
  });
};

export default api;