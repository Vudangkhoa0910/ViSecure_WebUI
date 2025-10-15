import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Chip,
  IconButton,
  Skeleton,
  Alert,
} from '@mui/material';
import {
  Article,
  People,
  Visibility,
  ThumbUp,
  TrendingUp,
  TrendingDown,
  Refresh,
} from '@mui/icons-material';
import { Helmet } from 'react-helmet-async';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';

import { useAuth } from '../../contexts/AuthContext';
// import { adminService } from '../../services/adminService';

// Mock data for demo purposes
const mockStats = {
  stats: {
    news: {
      total: 156,
      published: 142,
      draft: 12,
      archived: 2,
      newThisMonth: 25,
    },
    users: {
      total: 8,
      active: 7,
      newThisMonth: 2,
    },
    engagement: {
      totalViews: 45670,
      totalLikes: 3420,
      viewsThisMonth: 8950,
    },
  },
  recentNews: [
    {
      _id: '1',
      title: 'Phát hiện lỗ hổng bảo mật nghiêm trọng trong hệ điều hành phổ biến',
      publishedAt: new Date(),
      views: 1250,
      likes: 89,
      author: { name: 'Admin ViSecure' },
      status: 'published',
    },
    {
      _id: '2', 
      title: '10 mẹo bảo mật cơ bản mọi người dùng internet nên biết',
      publishedAt: new Date(Date.now() - 86400000),
      views: 2100,
      likes: 156,
      author: { name: 'Editor ViSecure' },
      status: 'published',
    },
  ],
  topCategories: [
    { _id: 'cybersecurity', count: 45, totalViews: 15670 },
    { _id: 'malware', count: 32, totalViews: 12340 },
    { _id: 'tips', count: 28, totalViews: 9850 },
  ],
};

const StatCard = ({ title, value, subtitle, icon: Icon, trend, color = 'primary' }) => {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box>
            <Typography color="textSecondary" gutterBottom variant="body2">
              {title}
            </Typography>
            <Typography variant="h4" component="h2" sx={{ fontWeight: 600, color: `${color}.main` }}>
              {value?.toLocaleString('vi-VN') || 0}
            </Typography>
            {subtitle && (
              <Typography variant="body2" color="textSecondary">
                {subtitle}
              </Typography>
            )}
            {trend && (
              <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                {trend > 0 ? (
                  <TrendingUp sx={{ fontSize: 16, color: 'success.main', mr: 0.5 }} />
                ) : (
                  <TrendingDown sx={{ fontSize: 16, color: 'error.main', mr: 0.5 }} />
                )}
                <Typography 
                  variant="caption" 
                  sx={{ 
                    color: trend > 0 ? 'success.main' : 'error.main',
                    fontWeight: 500,
                  }}
                >
                  +{trend} tháng này
                </Typography>
              </Box>
            )}
          </Box>
          <Icon sx={{ fontSize: 40, color: `${color}.main`, opacity: 0.8 }} />
        </Box>
      </CardContent>
    </Card>
  );
};

const DashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // For now, use mock data since MongoDB might not be connected
      // In production, uncomment this:
      // const data = await adminService.getStats();
      // setStats(data);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStats(mockStats);
    } catch (error) {
      console.error('Error loading stats:', error);
      setError('Không thể tải dữ liệu thống kê');
      // Use mock data as fallback
      setStats(mockStats);
    } finally {
      setLoading(false);
    }
  };

  const getCategoryName = (category) => {
    const names = {
      cybersecurity: 'An ninh mạng',
      malware: 'Phần mềm độc hại', 
      'data-breach': 'Rò rỉ dữ liệu',
      privacy: 'Quyền riêng tư',
      trends: 'Xu hướng',
      tips: 'Mẹo bảo mật',
      alerts: 'Cảnh báo',
      general: 'Tổng quát',
    };
    return names[category] || category;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'published':
        return 'success';
      case 'draft':
        return 'warning';
      case 'archived':
        return 'default';
      default:
        return 'default';
    }
  };

  if (error && !stats) {
    return (
      <>
        <Helmet>
          <title>Dashboard - ViSecure Admin</title>
        </Helmet>
        <Alert 
          severity="error" 
          action={
            <IconButton color="inherit" size="small" onClick={loadStats}>
              <Refresh />
            </IconButton>
          }
        >
          {error}
        </Alert>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Dashboard - ViSecure Admin</title>
      </Helmet>

      <Box sx={{ flexGrow: 1 }}>
        {/* Welcome Section */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
            Chào mừng trở lại, {user?.fullName || user?.username}! 👋
          </Typography>
          <Typography variant="body1" color="textSecondary">
            Đây là tổng quan hoạt động của hệ thống quản lý tin tức ViSecure
          </Typography>
        </Box>

        {/* Stats Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            {loading ? (
              <Skeleton variant="rectangular" height={140} />
            ) : (
              <StatCard
                title="Tổng tin tức"
                value={stats?.stats?.news?.total}
                subtitle={`${stats?.stats?.news?.published} đã xuất bản`}
                icon={Article}
                trend={stats?.stats?.news?.newThisMonth}
                color="primary"
              />
            )}
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            {loading ? (
              <Skeleton variant="rectangular" height={140} />
            ) : (
              <StatCard
                title="Người dùng"
                value={stats?.stats?.users?.total}
                subtitle={`${stats?.stats?.users?.active} đang hoạt động`}
                icon={People}
                trend={stats?.stats?.users?.newThisMonth}
                color="success"
              />
            )}
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            {loading ? (
              <Skeleton variant="rectangular" height={140} />
            ) : (
              <StatCard
                title="Lượt xem"
                value={stats?.stats?.engagement?.totalViews}
                subtitle="Tổng lượt xem"
                icon={Visibility}
                trend={stats?.stats?.engagement?.viewsThisMonth}
                color="info"
              />
            )}
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            {loading ? (
              <Skeleton variant="rectangular" height={140} />
            ) : (
              <StatCard
                title="Lượt thích"
                value={stats?.stats?.engagement?.totalLikes}
                subtitle="Tổng lượt thích"
                icon={ThumbUp}
                color="warning"
              />
            )}
          </Grid>
        </Grid>

        {/* Recent News and Categories */}
        <Grid container spacing={3}>
          {/* Recent News */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 3, height: '100%' }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Tin tức gần đây
              </Typography>
              
              {loading ? (
                <Box>
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} height={60} sx={{ mb: 1 }} />
                  ))}
                </Box>
              ) : (
                <List>
                  {stats?.recentNews?.map((article, index) => (
                    <ListItem
                      key={article._id}
                      divider={index < stats.recentNews.length - 1}
                      sx={{ px: 0 }}
                    >
                      <Box sx={{ flex: 1, pr: 2 }}>
                        <Typography variant="body1" sx={{ fontWeight: 500, mb: 0.5 }}>
                          {article.title}
                        </Typography>
                        <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mb: 0.5 }}>
                          {article.author.name} • {' '}
                          {format(new Date(article.publishedAt), 'dd/MM/yyyy HH:mm', { locale: vi })}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <Visibility sx={{ fontSize: 16, color: 'text.secondary' }} />
                            <Typography variant="caption">
                              {article.views?.toLocaleString('vi-VN')}
                            </Typography>
                          </Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <ThumbUp sx={{ fontSize: 16, color: 'text.secondary' }} />
                            <Typography variant="caption">
                              {article.likes?.toLocaleString('vi-VN')}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                      <ListItemSecondaryAction>
                        <Chip
                          label={article.status}
                          size="small"
                          color={getStatusColor(article.status)}
                          variant="outlined"
                        />
                      </ListItemSecondaryAction>
                    </ListItem>
                  ))}
                </List>
              )}
            </Paper>
          </Grid>

          {/* Top Categories */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, height: '100%' }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Danh mục phổ biến
              </Typography>
              
              {loading ? (
                <Box>
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} height={50} sx={{ mb: 1 }} />
                  ))}
                </Box>
              ) : (
                <List>
                  {stats?.topCategories?.map((category, index) => (
                    <ListItem
                      key={category._id}
                      divider={index < stats.topCategories.length - 1}
                      sx={{ px: 0 }}
                    >
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.5 }}>
                          {getCategoryName(category._id)}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Typography variant="caption" color="textSecondary">
                            {category.count} bài viết
                          </Typography>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <Visibility sx={{ fontSize: 12, color: 'text.secondary' }} />
                            <Typography variant="caption" color="textSecondary">
                              {category.totalViews?.toLocaleString('vi-VN')}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </ListItem>
                  ))}
                </List>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default DashboardPage;