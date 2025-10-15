import api from './authService';

export const newsService = {
  // Get all news with pagination and filters
  async getNews(params = {}) {
    // Filter out empty string parameters
    const filteredParams = Object.entries(params).reduce((acc, [key, value]) => {
      if (value !== '' && value !== null && value !== undefined) {
        acc[key] = value;
      }
      return acc;
    }, {});
    
    const response = await api.get('/news', { params: filteredParams });
    return response.data;
  },

  // Get single news by ID
  async getNewsById(id) {
    const response = await api.get(`/news/${id}`);
    return response.data.news;
  },

  // Create new news
  async createNews(newsData) {
    // Map frontend fields to backend fields
    const backendData = {
      title: newsData.title?.trim() || '',
      summary: newsData.excerpt?.trim() || '',
      content: newsData.content?.trim() || '',
      category: newsData.category || '',
      tags: Array.isArray(newsData.tags) ? newsData.tags : [],
      status: newsData.status || 'draft',
      publishedAt: newsData.publishedAt,
    };

    // Only add optional fields if they have values
    if (newsData.featuredImage) {
      backendData.imageUrl = newsData.featuredImage;
    }

    if (newsData.metaTitle || newsData.title) {
      backendData.seoMetadata = {
        title: newsData.metaTitle || newsData.title,
        description: newsData.metaDescription || newsData.excerpt || '',
      };
    }
    
    console.log('Creating news with data:', backendData);
    
    const response = await api.post('/news', backendData);
    return response.data.news;
  },

  // Update news
  async updateNews(id, newsData) {
    const response = await api.put(`/news/${id}`, newsData);
    return response.data.news;
  },

  // Delete news
  async deleteNews(id) {
    const response = await api.delete(`/news/${id}`);
    return response.data;
  },

  // Get featured news
  async getFeaturedNews(limit = 5) {
    const response = await api.get('/news/featured', { 
      params: { limit } 
    });
    return response.data.news;
  },

  // Get breaking news
  async getBreakingNews() {
    const response = await api.get('/news/breaking');
    return response.data.news;
  },

  // Like news
  async likeNews(id) {
    const response = await api.post(`/news/${id}/like`);
    return response.data;
  },

  // Share news
  async shareNews(id) {
    const response = await api.post(`/news/${id}/share`);
    return response.data;
  },

  // Get news by category
  async getNewsByCategory(category, params = {}) {
    const response = await api.get('/news', { 
      params: { ...params, category } 
    });
    return response.data;
  },

  // Search news
  async searchNews(searchTerm, params = {}) {
    const response = await api.get('/news', { 
      params: { ...params, search: searchTerm } 
    });
    return response.data;
  },



  // Quick status update (Admin only)
  async updateStatus(id, status) {
    const response = await api.patch(`/news/${id}/status`, { status });
    return response.data;
  },

  // Toggle breaking news (Admin only)
  async toggleBreaking(id) {
    const response = await api.patch(`/news/${id}/toggle-breaking`);
    return response.data;
  },

  // Toggle featured news (Admin only)
  async toggleFeatured(id) {
    const response = await api.patch(`/news/${id}/toggle-featured`);
    return response.data;
  },

  // Get news statistics (Admin only)
  async getStats() {
    const response = await api.get('/news/stats');
    return response.data;
  },
};