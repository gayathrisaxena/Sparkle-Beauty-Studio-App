import axios from 'axios';
import Cookies from 'js-cookie';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = Cookies.get('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      Cookies.remove('token');
      Cookies.remove('user');
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
  changePassword: (data) => api.put('/auth/change-password', data),
};

export const servicesAPI = {
  getAll: (params) => api.get('/services', { params }),
  getById: (id) => api.get(`/services/${id}`),
  getCategories: () => api.get('/services/categories'),
  create: (data) => api.post('/services', data),
  update: (id, data) => api.put(`/services/${id}`, data),
  delete: (id) => api.delete(`/services/${id}`),
};

export const appointmentsAPI = {
  getSlots: (params) => api.get('/appointments/slots', { params }),
  create: (data) => api.post('/appointments', data),
  getMyAppointments: (params) => api.get('/appointments/my', { params }),
  getById: (id) => api.get(`/appointments/${id}`),
  cancel: (id, data) => api.put(`/appointments/${id}/cancel`, data),
  reschedule: (id, data) => api.put(`/appointments/${id}/reschedule`, data),
};

export const reviewsAPI = {
  getAll: () => api.get('/reviews'),
  getForService: (serviceId) => api.get(`/reviews/service/${serviceId}`),
  create: (data) => api.post('/reviews', data),
  like: (id) => api.put(`/reviews/${id}/like`),
  adminReply: (id, data) => api.put(`/reviews/${id}/reply`, data),
};

export const adminAPI = {
  getStats: () => api.get('/admin/stats'),
  getAppointments: (params) => api.get('/admin/appointments', { params }),
  updateAppointmentStatus: (id, data) => api.put(`/admin/appointments/${id}/status`, data),
  getCustomers: (params) => api.get('/admin/customers', { params }),
};

export default api;
