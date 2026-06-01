import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const authService = {
  register: (firstName: string, lastName: string, email: string, password: string, phone: string) =>
    api.post('/auth/register', { firstName, lastName, email, password, phone }),
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
};

export const applicationService = {
  getApplications: () => api.get('/applications'),
  getApplication: (id: string) => api.get(`/applications/${id}`),
  createApplication: (data: any) => api.post('/applications', data),
  updateApplication: (id: string, data: any) => api.put(`/applications/${id}`, data),
};

export const appointmentService = {
  getAppointments: () => api.get('/appointments'),
  createAppointment: (data: any) => api.post('/appointments', data),
};

export const userService = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data: any) => api.put('/users/profile', data),
};

export const adminService = {
  getAllApplications: () => api.get('/admin/applications'),
  updateApplicationStatus: (id: string, status: string, comments: string) =>
    api.put(`/admin/applications/${id}`, { status, comments }),
};

export default api;
