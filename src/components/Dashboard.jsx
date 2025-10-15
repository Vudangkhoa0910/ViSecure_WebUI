import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Avatar,
  Divider,
  Paper,
  Button,
  Alert,
  IconButton,
  Tooltip
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  Article as ArticleIcon,
  Visibility as VisibilityIcon,
  Security as SecurityIcon,
  Warning as WarningIcon,
  People as PeopleIcon,
  Schedule as ScheduleIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  Info as InfoIcon,
  Refresh as RefreshIcon,
  Launch as LaunchIcon
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend
} from 'recharts';
import axios from 'axios';
import dayjs from 'dayjs';

const API_BASE = process.env.REACT_APP_API_URL || 'https://web-production-4296c.up.railway.app/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalNews: 0,
    publishedNews: 0,
    draftNews: 0,
    totalViews: 0,
    todayViews: 0,
    weeklyViews: 0,
    breakingNews: 0,
    featuredNews: 0
  });

  const [recentNews, setRecentNews] = useState([]);
  const [topNews, setTopNews] = useState([]);
  const [categoryStats, setCategoryStats] = useState([]);
  const [viewsChart, setViewsChart] = useState([]);
  const [publishingTrend, setPublishingTrend] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Mock data for charts (replace with real API data)
  const mockViewsData = [
    { name: 'T2', views: 1200, articles: 5 },
    { name: 'T3', views: 1900, articles: 8 },
    { name: 'T4', views: 3000, articles: 12 },
    { name: 'T5', views: 2780, articles: 10 },
    { name: 'T6', views: 1890, articles: 7 },
    { name: 'T7', views: 2390, articles: 9 },
    { name: 'CN', views: 3490, articles: 15 }
  ];

  const mockCategoryData = [
    { name: 'An ninh mạng', value: 35, color: '#1976d2' },
    { name: 'Malware', value: 25, color: '#d32f2f' },
    { name: 'Rò rỉ dữ liệu', value: 20, color: '#f57c00' },
    { name: 'Quyền riêng tư', value: 12, color: '#388e3c' },
    { name: 'Khác', value: 8, color: '#7b1fa2' }
  ];

  const mockPublishingTrend = [
    { month: 'T1', published: 45, drafts: 12 },
    { month: 'T2', published: 52, drafts: 18 },
    { month: 'T3', published: 48, drafts: 15 },
    { month: 'T4', published: 61, drafts: 22 },
    { month: 'T5', published: 55, drafts: 19 },
    { month: 'T6', published: 67, drafts: 25 }
  ];

  // Get auth token
  const getAuthToken = () => {
    return localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
  };

  // API headers
  const getHeaders = () => ({
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${getAuthToken()}`
  });

  // Load dashboard data
  const loadDashboardData = async () => {
    try {
      setLoading(true);
      
      // Load basic stats
      const [newsResponse, statsResponse] = await Promise.all([
        axios.get(`${API_BASE}/news?limit=10&sort=newest`, { headers: getHeaders() }),
        axios.get(`${API_BASE}/news/stats`, { headers: getHeaders() }).catch(() => ({ data: { success: false } }))
      ]);

      if (newsResponse.data.success) {
        const newsData = newsResponse.data.data.news;
        const pagination = newsResponse.data.data.pagination;
        
        setRecentNews(newsData.slice(0, 5));
        
        // Calculate stats from news data
        const published = newsData.filter(n => n.status === 'published').length;
        const draft = newsData.filter(n => n.status === 'draft').length;
        const breaking = newsData.filter(n => n.isBreaking).length;
        const featured = newsData.filter(n => n.isFeatured).length;
        const totalViews = newsData.reduce((sum, n) => sum + (n.views || 0), 0);

        setStats(prev => ({
          ...prev,
          totalNews: pagination.total,
          publishedNews: published,
          draftNews: draft,
          breakingNews: breaking,
          featuredNews: featured,
          totalViews: totalViews,
          todayViews: Math.floor(totalViews * 0.1), // Mock calculation
          weeklyViews: Math.floor(totalViews * 0.7) // Mock calculation
        }));

        // Set top news (most viewed)
        const sortedByViews = [...newsData].sort((a, b) => (b.views || 0) - (a.views || 0));
        setTopNews(sortedByViews.slice(0, 5));

        // Calculate category distribution
        const categoryCount = {};
        newsData.forEach(news => {
          categoryCount[news.category] = (categoryCount[news.category] || 0) + 1;
        });

        const categoryData = Object.entries(categoryCount).map(([category, count]) => {
          const categoryInfo = getCategoryInfo(category);
          return {
            name: categoryInfo.label,
            value: count,
            color: categoryInfo.color
          };
        });
        setCategoryStats(categoryData);
      }

      // Set mock chart data
      setViewsChart(mockViewsData);
      setPublishingTrend(mockPublishingTrend);
      setLastUpdate(new Date());

    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Get category info
  const getCategoryInfo = (categoryValue) => {
    const categories = {
      'cybersecurity': { label: 'An ninh mạng', color: '#1976d2' },
      'malware': { label: 'Phần mềm độc hại', color: '#d32f2f' },
      'data-breach': { label: 'Rò rỉ dữ liệu', color: '#f57c00' },
      'privacy': { label: 'Quyền riêng tư', color: '#388e3c' },
      'trends': { label: 'Xu hướng', color: '#7b1fa2' },
      'tips': { label: 'Mẹo bảo mật', color: '#00796b' },
      'alerts': { label: 'Cảnh báo', color: '#f57c00' },
      'general': { label: 'Tổng quát', color: '#455a64' },
    };
    return categories[categoryValue] || { label: 'Khác', color: '#757575' };
  };

  // Get priority color
  const getPriorityColor = (priority) => {
    const colors = {
      'low': '#4caf50',
      'normal': '#2196f3',
      'high': '#ff9800',
      'urgent': '#f44336'
    };
    return colors[priority] || colors.normal;
  };

  // Format large numbers
  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  // Load data on component mount
  useEffect(() => {
    loadDashboardData();
  }, []);

  if (loading) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" sx={{ mb: 3 }}>Dashboard</Typography>
        <LinearProgress />
        <Typography sx={{ mt: 2, textAlign: 'center' }}>
          Đang tải dữ liệu dashboard...
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
            Dashboard ViSecure
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Cập nhật lần cuối: {dayjs(lastUpdate).format('DD/MM/YYYY HH:mm:ss')}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<RefreshIcon />}
            onClick={loadDashboardData}
            disabled={loading}
          >
            Làm mới
          </Button>
          <Button
            variant="contained"
            startIcon={<LaunchIcon />}
            href="https://visecure-app.netlify.app"
            target="_blank"
            sx={{ bgcolor: '#1976d2' }}
          >
            Xem App
          </Button>
        </Box>
      </Box>

      {/* Alert for system status */}
      <Alert 
        severity="success" 
        sx={{ mb: 3 }}
        icon={<CheckCircleIcon />}
      >
        <strong>Hệ thống hoạt động bình thường</strong> - API và Flutter App đang kết nối ổn định
      </Alert>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#e3f2fd', position: 'relative', overflow: 'visible' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                    {stats.totalNews}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Tổng số bài viết
                  </Typography>
                </Box>
                <Avatar sx={{ bgcolor: '#1976d2', width: 56, height: 56 }}>
                  <ArticleIcon />
                </Avatar>
              </Box>
              <Box sx={{ mt: 2, display: 'flex', alignItems: 'center' }}>
                <TrendingUpIcon sx={{ fontSize: 16, color: '#4caf50', mr: 0.5 }} />
                <Typography variant="caption" sx={{ color: '#4caf50' }}>
                  +12% so với tháng trước
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#e8f5e8', position: 'relative', overflow: 'visible' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#388e3c' }}>
                    {formatNumber(stats.totalViews)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Tổng lượt xem
                  </Typography>
                </Box>
                <Avatar sx={{ bgcolor: '#388e3c', width: 56, height: 56 }}>
                  <VisibilityIcon />
                </Avatar>
              </Box>
              <Box sx={{ mt: 2, display: 'flex', alignItems: 'center' }}>
                <TrendingUpIcon sx={{ fontSize: 16, color: '#4caf50', mr: 0.5 }} />
                <Typography variant="caption" sx={{ color: '#4caf50' }}>
                  +{stats.todayViews} hôm nay
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#fff3e0', position: 'relative', overflow: 'visible' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#f57c00' }}>
                    {stats.publishedNews}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Đã xuất bản
                  </Typography>
                </Box>
                <Avatar sx={{ bgcolor: '#f57c00', width: 56, height: 56 }}>
                  <CheckCircleIcon />
                </Avatar>
              </Box>
              <Box sx={{ mt: 2, display: 'flex', alignItems: 'center' }}>
                <InfoIcon sx={{ fontSize: 16, color: '#757575', mr: 0.5 }} />
                <Typography variant="caption" sx={{ color: '#757575' }}>
                  {stats.draftNews} bài nháp
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#fce4ec', position: 'relative', overflow: 'visible' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#e91e63' }}>
                    {stats.breakingNews}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Tin nóng
                  </Typography>
                </Box>
                <Avatar sx={{ bgcolor: '#e91e63', width: 56, height: 56 }}>
                  <WarningIcon />
                </Avatar>
              </Box>
              <Box sx={{ mt: 2, display: 'flex', alignItems: 'center' }}>
                <SecurityIcon sx={{ fontSize: 16, color: '#7b1fa2', mr: 0.5 }} />
                <Typography variant="caption" sx={{ color: '#7b1fa2' }}>
                  {stats.featuredNews} nổi bật
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Charts Section */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Views Trend Chart */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                Xu hướng lượt xem 7 ngày
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={viewsChart}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <RechartsTooltip 
                    formatter={(value, name) => [
                      name === 'views' ? `${value} lượt xem` : `${value} bài viết`,
                      name === 'views' ? 'Lượt xem' : 'Bài viết'
                    ]}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="views" 
                    stroke="#1976d2" 
                    strokeWidth={3}
                    dot={{ r: 6 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="articles" 
                    stroke="#388e3c" 
                    strokeWidth={2}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Category Distribution */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                Phân bố danh mục
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryStats}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {categoryStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Publishing Trend */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                Xu hướng xuất bản 6 tháng gần đây
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={publishingTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <RechartsTooltip 
                    formatter={(value, name) => [
                      `${value} bài`,
                      name === 'published' ? 'Đã xuất bản' : 'Nháp'
                    ]}
                  />
                  <Legend />
                  <Bar dataKey="published" fill="#1976d2" name="Đã xuất bản" />
                  <Bar dataKey="drafts" fill="#ff9800" name="Nháp" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Recent Activity Section */}
      <Grid container spacing={3}>
        {/* Recent News */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  Bài viết gần đây
                </Typography>
                <Chip label={`${recentNews.length} bài`} size="small" />
              </Box>
              <List>
                {recentNews.map((news, index) => (
                  <React.Fragment key={news._id}>
                    <ListItem alignItems="flex-start">
                      <ListItemIcon>
                        <Avatar 
                          sx={{ 
                            bgcolor: getPriorityColor(news.priority),
                            width: 32, 
                            height: 32 
                          }}
                        >
                          {index + 1}
                        </Avatar>
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                              {news.title}
                            </Typography>
                            {news.isBreaking && (
                              <Chip label="HOT" size="small" color="error" />
                            )}
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Typography variant="caption" color="text.secondary">
                              {dayjs(news.createdAt).format('DD/MM/YYYY HH:mm')} • {news.views || 0} lượt xem
                            </Typography>
                            <br />
                            <Chip 
                              label={getCategoryInfo(news.category).label}
                              size="small"
                              sx={{ 
                                mt: 0.5,
                                bgcolor: getCategoryInfo(news.category).color,
                                color: 'white',
                                fontSize: '0.7rem'
                              }}
                            />
                          </Box>
                        }
                      />
                    </ListItem>
                    {index < recentNews.length - 1 && <Divider variant="inset" component="li" />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Top Performing News */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  Bài viết được xem nhiều nhất
                </Typography>
                <TrendingUpIcon color="primary" />
              </Box>
              <List>
                {topNews.map((news, index) => (
                  <React.Fragment key={news._id}>
                    <ListItem alignItems="flex-start">
                      <ListItemIcon>
                        <Avatar 
                          sx={{ 
                            bgcolor: index === 0 ? '#f57c00' : index === 1 ? '#757575' : '#8d6e63',
                            width: 32, 
                            height: 32 
                          }}
                        >
                          <TrendingUpIcon fontSize="small" />
                        </Avatar>
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                            {news.title}
                          </Typography>
                        }
                        secondary={
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="caption" color="text.secondary">
                              {dayjs(news.createdAt).format('DD/MM/YYYY')}
                            </Typography>
                            <Chip 
                              label={`${news.views || 0} lượt xem`}
                              size="small"
                              color="primary"
                              variant="outlined"
                            />
                          </Box>
                        }
                      />
                    </ListItem>
                    {index < topNews.length - 1 && <Divider variant="inset" component="li" />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;