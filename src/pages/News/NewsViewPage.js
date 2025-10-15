import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Chip,
  Button,
  IconButton,
  Avatar,
  Divider,
  Card,
  CardContent,
  Grid,
  Skeleton,
  Alert,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  ArrowBack,
  Edit,
  Delete,
  Share,
  Favorite,
  FavoriteBorder,
  Visibility,
  ThumbUp,
  MoreVert,
  CalendarToday,
  Person,
  Category,
  Schedule,
} from '@mui/icons-material';
import { Helmet } from 'react-helmet-async';
import { useNavigate, useParams } from 'react-router-dom';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';

import { useAuth } from '../../contexts/AuthContext';
// import { newsService } from '../../services/newsService';

// Mock data for demo
const mockArticle = {
  _id: '1',
  title: 'Phát hiện lỗ hổng bảo mật nghiêm trọng trong hệ điều hành phổ biến',
  excerpt: 'Các chuyên gia bảo mật vừa phát hiện một lỗ hổng nghiêm trọng có thể cho phép kзлоумышленники truy cập trái phép vào hệ thống.',
  content: `
    <p>Trong một báo cáo mới được công bố, các nhà nghiên cứu bảo mật đã phát hiện ra một lỗ hổng nghiêm trọng trong hệ điều hành được sử dụng rộng rãi. Lỗ hổng này, được đánh mã CVE-2024-12345, có thể cho phép kẻ tấn công thực thi mã từ xa và chiếm quyền kiểm soát hoàn toàn hệ thống.</p>

    <h3>Chi tiết lỗ hổng</h3>
    <p>Lỗ hổng được phát hiện trong thành phần xử lý gói tin mạng của kernel. Khi một gói tin được tạo đặc biệt được gửi đến hệ thống, nó có thể gây ra tràn bộ đệm và cho phép thực thi mã độc hại.</p>

    <h3>Tác động</h3>
    <ul>
      <li>Thực thi mã từ xa với quyền root</li>
      <li>Truy cập trái phép vào dữ liệu nhạy cảm</li>
      <li>Cài đặt backdoor vĩnh viễn</li>
      <li>Tấn công từ chối dịch vụ (DoS)</li>
    </ul>

    <h3>Khuyến nghị bảo mật</h3>
    <p>Người dùng được khuyến nghị thực hiện ngay các biện pháp sau:</p>
    <ol>
      <li>Cập nhật hệ điều hành lên phiên bản mới nhất</li>
      <li>Bật tường lửa và cấu hình quy tắc bảo mật</li>
      <li>Giám sát hoạt động mạng bất thường</li>
      <li>Sao lưu dữ liệu quan trọng</li>
    </ol>

    <p>Các nhà cung cấp đã phát hành bản vá bảo mật khẩn cấp và khuyến nghị người dùng cập nhật ngay lập tức.</p>
  `,
  category: 'cybersecurity',
  tags: ['lỗ hổng', 'bảo mật', 'hệ điều hành', 'cập nhật'],
  author: {
    _id: 'author1',
    name: 'Admin ViSecure',
    avatar: null,
    role: 'Admin',
  },
  status: 'published',
  publishedAt: new Date(),
  createdAt: new Date(Date.now() - 86400000),
  views: 2580,
  likes: 234,
  featuredImage: null,
  allowComments: true,
  seoTitle: 'Lỗ hổng bảo mật nghiêm trọng phát hiện',
  seoDescription: 'Phát hiện lỗ hổng CVE-2024-12345 trong hệ điều hành cho phép thực thi mã từ xa',
};

const NewsViewPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useAuth();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [liked, setLiked] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  useEffect(() => {
    loadArticle();
  }, [id]);

  const loadArticle = async () => {
    try {
      setLoading(true);
      setError(null);

      // TODO: Replace with actual API call
      // const data = await newsService.getNews(id);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setArticle(mockArticle);
    } catch (error) {
      console.error('Error loading article:', error);
      setError('Không thể tải tin tức');
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    try {
      // TODO: Implement like functionality
      // await newsService.likeNews(id);
      setLiked(!liked);
      setArticle(prev => ({
        ...prev,
        likes: liked ? prev.likes - 1 : prev.likes + 1,
      }));
    } catch (error) {
      console.error('Error liking article:', error);
    }
  };

  const handleShare = async () => {
    try {
      await navigator.share({
        title: article.title,
        text: article.excerpt,
        url: window.location.href,
      });
    } catch (error) {
      // Fallback to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleEdit = () => {
    navigate(`/news/edit/${id}`);
    handleMenuClose();
  };

  const handleDelete = () => {
    setDeleteDialogOpen(true);
    handleMenuClose();
  };

  const confirmDelete = async () => {
    try {
      // await newsService.deleteNews(id);
      navigate('/news');
    } catch (error) {
      console.error('Error deleting article:', error);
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

  const canEdit = () => {
    if (!user || !article) return false;
    if (user.role === 'Admin') return true;
    if (user.role === 'Editor') return true;
    if (user.role === 'Author' && article.author._id === user._id) return true;
    return false;
  };

  const canDelete = () => {
    if (!user || !article) return false;
    if (user.role === 'Admin') return true;
    if (user.role === 'Editor') return true;
    return false;
  };

  if (loading) {
    return (
      <>
        <Helmet>
          <title>Đang tải... - ViSecure Admin</title>
        </Helmet>
        <Box sx={{ flexGrow: 1 }}>
          <Skeleton variant="rectangular" height={60} sx={{ mb: 3 }} />
          <Skeleton variant="text" width="60%" height={40} sx={{ mb: 2 }} />
          <Skeleton variant="text" width="40%" height={30} sx={{ mb: 3 }} />
          <Skeleton variant="rectangular" height={400} />
        </Box>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Helmet>
          <title>Lỗi - ViSecure Admin</title>
        </Helmet>
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      </>
    );
  }

  if (!article) {
    return (
      <>
        <Helmet>
          <title>Không tìm thấy - ViSecure Admin</title>
        </Helmet>
        <Alert severity="info" sx={{ mb: 3 }}>
          Không tìm thấy tin tức
        </Alert>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>{article.title} - ViSecure Admin</title>
        <meta name="description" content={article.excerpt} />
      </Helmet>

      <Box sx={{ flexGrow: 1 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <IconButton onClick={() => navigate('/news')} sx={{ mr: 2 }}>
            <ArrowBack />
          </IconButton>
          <Typography variant="h5" sx={{ fontWeight: 600, flex: 1 }}>
            Chi tiết tin tức
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              variant="outlined"
              startIcon={<Share />}
              onClick={handleShare}
            >
              Chia sẻ
            </Button>
            {(canEdit() || canDelete()) && (
              <IconButton onClick={handleMenuClick}>
                <MoreVert />
              </IconButton>
            )}
          </Box>
        </Box>

        <Grid container spacing={3}>
          {/* Main Content */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 4 }}>
              {/* Article Header */}
              <Box sx={{ mb: 4 }}>
                <Typography variant="h3" sx={{ fontWeight: 700, mb: 2, lineHeight: 1.2 }}>
                  {article.title}
                </Typography>
                
                <Typography variant="h6" color="textSecondary" sx={{ mb: 3, lineHeight: 1.5 }}>
                  {article.excerpt}
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                  <Chip 
                    label={getCategoryName(article.category)}
                    color="primary"
                    size="small"
                  />
                  {article.tags?.map((tag, index) => (
                    <Chip 
                      key={index}
                      label={tag}
                      variant="outlined"
                      size="small"
                    />
                  ))}
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, color: 'text.secondary', fontSize: '0.875rem' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <CalendarToday sx={{ fontSize: 16 }} />
                    {format(new Date(article.publishedAt), 'dd/MM/yyyy HH:mm', { locale: vi })}
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Visibility sx={{ fontSize: 16 }} />
                    {article.views?.toLocaleString('vi-VN')} lượt xem
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <ThumbUp sx={{ fontSize: 16 }} />
                    {article.likes?.toLocaleString('vi-VN')} lượt thích
                  </Box>
                </Box>
              </Box>

              <Divider sx={{ my: 3 }} />

              {/* Article Content */}
              <Box 
                sx={{ 
                  '& h3': { 
                    fontWeight: 600, 
                    fontSize: '1.25rem', 
                    mt: 3, 
                    mb: 2, 
                    color: 'text.primary' 
                  },
                  '& p': { 
                    lineHeight: 1.7, 
                    mb: 2 
                  },
                  '& ul, & ol': { 
                    pl: 3, 
                    mb: 2 
                  },
                  '& li': { 
                    mb: 0.5 
                  },
                }}
                dangerouslySetInnerHTML={{ __html: article.content }}
              />

              <Divider sx={{ my: 4 }} />

              {/* Actions */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Button
                  variant={liked ? 'contained' : 'outlined'}
                  startIcon={liked ? <Favorite /> : <FavoriteBorder />}
                  onClick={handleLike}
                  color={liked ? 'error' : 'primary'}
                >
                  {liked ? 'Đã thích' : 'Thích'} ({article.likes})
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<Share />}
                  onClick={handleShare}
                >
                  Chia sẻ
                </Button>
              </Box>
            </Paper>
          </Grid>

          {/* Sidebar */}
          <Grid item xs={12} md={4}>
            {/* Author Info */}
            <Paper sx={{ p: 3, mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Tác giả
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar
                  src={article.author.avatar}
                  sx={{ width: 50, height: 50, bgcolor: 'primary.main' }}
                >
                  {article.author.name.charAt(0)}
                </Avatar>
                <Box>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    {article.author.name}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    {article.author.role === 'Admin' ? 'Quản trị viên' :
                     article.author.role === 'Editor' ? 'Biên tập viên' : 'Tác giả'}
                  </Typography>
                </Box>
              </Box>
            </Paper>

            {/* Article Info */}
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Thông tin
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box>
                  <Typography variant="body2" color="textSecondary">
                    Ngày tạo
                  </Typography>
                  <Typography variant="body2">
                    {format(new Date(article.createdAt), 'dd/MM/yyyy HH:mm', { locale: vi })}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="textSecondary">
                    Ngày xuất bản
                  </Typography>
                  <Typography variant="body2">
                    {format(new Date(article.publishedAt), 'dd/MM/yyyy HH:mm', { locale: vi })}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="textSecondary">
                    Trạng thái
                  </Typography>
                  <Chip 
                    label={article.status === 'published' ? 'Đã xuất bản' : 'Bản nháp'}
                    size="small"
                    color={article.status === 'published' ? 'success' : 'warning'}
                  />
                </Box>
              </Box>
            </Paper>
          </Grid>
        </Grid>

        {/* Action Menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
        >
          {canEdit() && (
            <MenuItem onClick={handleEdit}>
              <Edit sx={{ mr: 1 }} /> Chỉnh sửa
            </MenuItem>
          )}
          {canDelete() && (
            <MenuItem onClick={handleDelete} sx={{ color: 'error.main' }}>
              <Delete sx={{ mr: 1 }} /> Xóa
            </MenuItem>
          )}
        </Menu>

        {/* Delete Dialog */}
        <Dialog
          open={deleteDialogOpen}
          onClose={() => setDeleteDialogOpen(false)}
        >
          <DialogTitle>Xác nhận xóa</DialogTitle>
          <DialogContent>
            <Typography>
              Bạn có chắc chắn muốn xóa tin tức "{article.title}"?
            </Typography>
            <Typography variant="body2" color="error" sx={{ mt: 1 }}>
              Hành động này không thể hoàn tác.
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDeleteDialogOpen(false)}>
              Hủy
            </Button>
            <Button onClick={confirmDelete} color="error" variant="contained">
              Xóa
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </>
  );
};

export default NewsViewPage;