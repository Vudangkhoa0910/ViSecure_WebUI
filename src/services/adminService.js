import api from './authService';

export const adminService = {
  // Get dashboard statistics
  async getStats() {
    const response = await api.get('/admin/stats');
    return response.data;
  },

  // User Management
  async getUsers(params = {}) {
    const response = await api.get('/admin/users', { params });
    return response.data;
  },

  async updateUser(id, userData) {
    const response = await api.put(`/admin/users/${id}`, userData);
    return response.data.user;
  },

  async deleteUser(id) {
    const response = await api.delete(`/admin/users/${id}`);
    return response.data;
  },

  // Analytics
  async getNewsAnalytics(params = {}) {
    const response = await api.get('/admin/analytics/news', { params });
    return response.data;
  },

  // Seed data (for initial setup)
  async seedData() {
    const response = await api.post('/admin/seed');
    return response.data;
  },
};