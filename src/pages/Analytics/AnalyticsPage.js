import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  Skeleton,
  Alert,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  TrendingUp,
  Visibility,
  ThumbUp,
  Article,
  People,
  Schedule,
  Refresh,
  CalendarToday,
} from '@mui/icons-material';
import { Helmet } from 'react-helmet-async';
import { format, subDays, startOfWeek, endOfWeek, startOfMonth, endOfMonth } from 'date-fns';
import { vi } from 'date-fns/locale';

// import { adminService } from '../../services/adminService';

// Mock data for demo purposes
const mockAnalytics = {
  overview: {
    totalViews: 45670,
    totalLikes: 3420,
    totalArticles: 156,
    activeUsers: 7,
    viewsGrowth: 12.5,
    likesGrowth: 8.2,
    articlesGrowth: 15.3,
    usersGrowth: 16.7,
  },
  topArticles: [
    {
      _id: '1',
      title: 'Phát hiện lỗ hổng bảo mật nghiêm trọng trong hệ điều hành phổ biến',
      views: 2580,
      likes: 234,
      publishedAt: new Date(Date.now() - 86400000),
      category: 'cybersecurity',
    },
    {
      _id: '2',
      title: '10 mẹo bảo mật cơ bản mọi người dùng internet nên biết',
      views: 2100,
      likes: 189,
      publishedAt: new Date(Date.now() - 172800000),
      category: 'tips',
    },
    {
      _id: '3',
      title: 'Cảnh báo: Chiến dịch tấn công mạng mới nhắm vào doanh nghiệp nhỏ',
      views: 1890,
      likes: 145,
      publishedAt: new Date(Date.now() - 259200000),
      category: 'alerts',
    },
    {
      _id: '4',
      title: 'Hướng dẫn thiết lập xác thực hai yếu tố cho tài khoản quan trọng',
      views: 1650,
      likes: 123,
      publishedAt: new Date(Date.now() - 345600000),
      category: 'tips',
    },
    {
      _id: '5',
      title: 'Phân tích xu hướng tấn công ransomware trong năm 2024',
      views: 1420,
      likes: 98,
      publishedAt: new Date(Date.now() - 432000000),
      category: 'malware',
    },
  ],
  categoryStats: [
    { category: 'cybersecurity', name: 'An ninh mạng', views: 15670, articles: 45 },
    { category: 'tips', name: 'Mẹo bảo mật', views: 12340, articles: 38 },
    { category: 'malware', name: 'Phần mềm độc hại', views: 9850, articles: 32 },
    { category: 'alerts', name: 'Cảnh báo', views: 7820, articles: 25 },
    { category: 'data-breach', name: 'Rò rỉ dữ liệu', views: 6540, articles: 16 },
  ],
  recentActivity: [
    {
      type: 'article_published',
      title: 'Tin tức mới được xuất bản',
      description: 'Phát hiện lỗ hổng bảo mật nghiêm trọng...',
      timestamp: new Date(),
      author: 'Admin ViSecure',
    },
    {
      type: 'user_registered',
      title: 'Người dùng mới đăng ký',
      description: 'Nguyễn Văn A đã tạo tài khoản',
      timestamp: new Date(Date.now() - 3600000),
      author: 'System',
    },
    {
      type: 'article_liked',
      title: 'Tin tức được thích nhiều',
      description: '10 mẹo bảo mật cơ bản... đạt 100+ lượt thích',
      timestamp: new Date(Date.now() - 7200000),
      author: 'System',
    },
  ],
  dailyViews: [
    { date: '01/12', views: 1234 },
    { date: '02/12', views: 1567 },
    { date: '03/12', views: 1890 },
    { date: '04/12', views: 1432 },
    { date: '05/12', views: 1678 },
    { date: '06/12', views: 1823 },
    { date: '07/12', views: 2100 },
  ],
};

const StatCard = ({ title, value, growth, icon: Icon, color = 'primary' }) => {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box>
            <Typography color="textSecondary" gutterBottom variant="body2">
              {title}
            </Typography>
            <Typography variant="h4" component="h2" sx={{ fontWeight: 600, color: `${color}.main` }}>
              {typeof value === 'number' ? value.toLocaleString('vi-VN') : value}
            </Typography>
            {growth !== undefined && (
              <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                <TrendingUp 
                  sx={{ 
                    fontSize: 16, 
                    color: growth >= 0 ? 'success.main' : 'error.main', 
                    mr: 0.5 
                  }} 
                />
                <Typography 
                  variant="caption" 
                  sx={{ 
                    color: growth >= 0 ? 'success.main' : 'error.main',
                    fontWeight: 500,
                  }}
                >
                  {growth >= 0 ? '+' : ''}{growth}% so với tháng trước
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

const AnalyticsPage = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [timeRange, setTimeRange] = useState('7d');

  useEffect(() => {
    loadAnalytics();
  }, [timeRange]);

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      setError(null);

      // For now, use mock data since MongoDB might not be connected
      // In production, uncomment this:
      // const data = await adminService.getAnalytics({
      //   timeRange,
      // });
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setAnalytics(mockAnalytics);
    } catch (error) {
      console.error('Error loading analytics:', error);
      setError('Không thể tải dữ liệu phân tích');
      // Use mock data as fallback
      setAnalytics(mockAnalytics);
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

  const getActivityIcon = (type) => {
    switch (type) {
      case 'article_published':
        return <Article sx={{ fontSize: 16, color: 'primary.main' }} />;
      case 'user_registered':
        return <People sx={{ fontSize: 16, color: 'success.main' }} />;
      case 'article_liked':
        return <ThumbUp sx={{ fontSize: 16, color: 'warning.main' }} />;
      default:
        return <Schedule sx={{ fontSize: 16, color: 'text.secondary' }} />;
    }
  };

  const getTimeRangeText = (range) => {
    switch (range) {
      case '7d':
        return '7 ngày qua';
      case '30d':
        return '30 ngày qua';
      case '90d':
        return '90 ngày qua';
      case '1y':
        return '1 năm qua';
      default:
        return range;
    }
  };

  if (error && !analytics) {
    return (
      <>
        <Helmet>
          <title>Phân tích - ViSecure Admin</title>
        </Helmet>
        <Alert 
          severity="error" 
          action={
            <IconButton color="inherit" size="small" onClick={loadAnalytics}>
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
        <title>Phân tích - ViSecure Admin</title>
      </Helmet>

      <Box sx={{ flexGrow: 1 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
              Phân tích & Thống kê
            </Typography>
            <Typography variant="body1" color="textSecondary">
              Báo cáo chi tiết về hoạt động và hiệu suất của hệ thống
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <FormControl size="small" sx={{ minWidth: 150 }}>
              <InputLabel>Khoảng thời gian</InputLabel>
              <Select
                value={timeRange}
                label="Khoảng thời gian"
                onChange={(e) => setTimeRange(e.target.value)}
              >
                <MenuItem value="7d">7 ngày qua</MenuItem>
                <MenuItem value="30d">30 ngày qua</MenuItem>
                <MenuItem value="90d">90 ngày qua</MenuItem>
                <MenuItem value="1y">1 năm qua</MenuItem>
              </Select>
            </FormControl>

            <Tooltip title={loading ? "" : "Làm mới dữ liệu"}>
              <span>
                <IconButton onClick={loadAnalytics} disabled={loading}>
                  <Refresh />
                </IconButton>
              </span>
            </Tooltip>
          </Box>
        </Box>

        {/* Overview Stats */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            {loading ? (
              <Skeleton variant="rectangular" height={140} />
            ) : (
              <StatCard
                title="Tổng lượt xem"
                value={analytics?.overview?.totalViews}
                growth={analytics?.overview?.viewsGrowth}
                icon={Visibility}
                color="primary"
              />
            )}
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            {loading ? (
              <Skeleton variant="rectangular" height={140} />
            ) : (
              <StatCard
                title="Tổng lượt thích"
                value={analytics?.overview?.totalLikes}
                growth={analytics?.overview?.likesGrowth}
                icon={ThumbUp}
                color="success"
              />
            )}
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            {loading ? (
              <Skeleton variant="rectangular" height={140} />
            ) : (
              <StatCard
                title="Tổng tin tức"
                value={analytics?.overview?.totalArticles}
                growth={analytics?.overview?.articlesGrowth}
                icon={Article}
                color="info"
              />
            )}
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            {loading ? (
              <Skeleton variant="rectangular" height={140} />
            ) : (
              <StatCard
                title="Người dùng hoạt động"
                value={analytics?.overview?.activeUsers}
                growth={analytics?.overview?.usersGrowth}
                icon={People}
                color="warning"
              />
            )}
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          {/* Top Articles */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 3, height: '100%' }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Tin tức phổ biến nhất ({getTimeRangeText(timeRange)})
              </Typography>
              
              {loading ? (
                <Box>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Skeleton key={i} height={80} sx={{ mb: 2 }} />
                  ))}
                </Box>
              ) : (
                <List>
                  {analytics?.topArticles?.map((article, index) => (
                    <ListItem
                      key={article._id}
                      divider={index < analytics.topArticles.length - 1}
                      sx={{ px: 0 }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, width: '100%' }}>
                        <Typography 
                          variant="h6" 
                          sx={{ 
                            color: 'primary.main', 
                            fontWeight: 600,
                            minWidth: 24,
                            fontSize: '1.1rem',
                          }}
                        >
                          #{index + 1}
                        </Typography>
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="body1" sx={{ fontWeight: 500, mb: 1 }}>
                            {article.title}
                          </Typography>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                            <Chip
                              label={getCategoryName(article.category)}
                              size="small"
                              variant="outlined"
                            />
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                              <Visibility sx={{ fontSize: 16, color: 'text.secondary' }} />
                              <Typography variant="caption" color="textSecondary">
                                {article.views?.toLocaleString('vi-VN')} lượt xem
                              </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                              <ThumbUp sx={{ fontSize: 16, color: 'text.secondary' }} />
                              <Typography variant="caption" color="textSecondary">
                                {article.likes?.toLocaleString('vi-VN')} lượt thích
                              </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                              <CalendarToday sx={{ fontSize: 16, color: 'text.secondary' }} />
                              <Typography variant="caption" color="textSecondary">
                                {format(new Date(article.publishedAt), 'dd/MM/yyyy', { locale: vi })}
                              </Typography>
                            </Box>
                          </Box>
                        </Box>
                      </Box>
                    </ListItem>
                  ))}
                </List>
              )}
            </Paper>
          </Grid>

          {/* Category Stats */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, height: '100%' }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Thống kê theo danh mục
              </Typography>
              
              {loading ? (
                <Box>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Skeleton key={i} height={60} sx={{ mb: 1 }} />
                  ))}
                </Box>
              ) : (
                <List>
                  {analytics?.categoryStats?.map((category, index) => (
                    <ListItem
                      key={category.category}
                      divider={index < analytics.categoryStats.length - 1}
                      sx={{ px: 0 }}
                    >
                      <ListItemText
                        primary={category.name}
                        primaryTypographyProps={{
                          variant: 'body2',
                          sx: { fontWeight: 500 }
                        }}
                        secondary={
                          <>
                            <Typography variant="caption" component="span" sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 0.5 }}>
                              <Typography variant="caption" component="span" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <Article sx={{ fontSize: 12, color: 'text.secondary' }} />
                                <span>{category.articles} bài</span>
                              </Typography>
                              <Typography variant="caption" component="span" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <Visibility sx={{ fontSize: 12, color: 'text.secondary' }} />
                                <span>{category.views?.toLocaleString('vi-VN')} lượt xem</span>
                              </Typography>
                            </Typography>
                          </>
                        }
                        secondaryTypographyProps={{
                          component: 'div'
                        }}
                      />
                    </ListItem>
                  ))}
                </List>
              )}
            </Paper>
          </Grid>

          {/* Recent Activity */}
          <Grid item xs={12}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Hoạt động gần đây
              </Typography>
              
              {loading ? (
                <Box>
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} height={60} sx={{ mb: 1 }} />
                  ))}
                </Box>
              ) : (
                <List>
                  {analytics?.recentActivity?.map((activity, index) => (
                    <ListItem
                      key={index}
                      divider={index < analytics.recentActivity.length - 1}
                      sx={{ px: 0 }}
                    >
                      <Box sx={{ mr: 2 }}>
                        {getActivityIcon(activity.type)}
                      </Box>
                      <ListItemText
                        primary={activity.title}
                        primaryTypographyProps={{
                          variant: 'body2',
                          sx: { fontWeight: 500 }
                        }}
                        secondary={
                          <>
                            <Typography variant="body2" color="textSecondary" component="span" sx={{ display: 'block' }}>
                              {activity.description}
                            </Typography>
                            <Typography variant="caption" color="textSecondary" component="span" sx={{ display: 'block' }}>
                              {activity.author} • {format(new Date(activity.timestamp), 'HH:mm dd/MM/yyyy', { locale: vi })}
                            </Typography>
                          </>
                        }
                        secondaryTypographyProps={{
                          component: 'div'
                        }}
                      />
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

export default AnalyticsPage;