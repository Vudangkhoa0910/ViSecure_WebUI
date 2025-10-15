import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  Alert,
  Skeleton,
  InputAdornment,
  Fab,
  Tooltip,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  MoreVert,
  Search,
  FilterList,
  Visibility,
  ThumbUp,
  Schedule,
  Archive,
  Publish,
  Whatshot,
  Star,
  StarBorder,
} from '@mui/icons-material';
import { Helmet } from 'react-helmet-async';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import { useNavigate } from 'react-router-dom';

import { useAuth } from '../../contexts/AuthContext';
import { newsService } from '../../services/newsService';

// Mock data for demo purposes
const mockNews = {
  articles: [
    {
      _id: '1',
      title: 'Phát hiện lỗ hổng bảo mật nghiêm trọng trong hệ điều hành phổ biến',
      category: 'cybersecurity',
      author: { name: 'Admin ViSecure' },
      status: 'published',
      publishedAt: new Date(),
      views: 1250,
      likes: 89,
      excerpt: 'Các chuyên gia bảo mật vừa phát hiện một lỗ hổng nghiêm trọng...',
    },
    {
      _id: '2',
      title: '10 mẹo bảo mật cơ bản mọi người dùng internet nên biết',
      category: 'tips',
      author: { name: 'Editor ViSecure' },
      status: 'published',
      publishedAt: new Date(Date.now() - 86400000),
      views: 2100,
      likes: 156,
      excerpt: 'Trong thời đại số hóa hiện nay, việc bảo vệ thông tin cá nhân...',
    },
    {
      _id: '3',
      title: 'Cảnh báo: Chiến dịch tấn công mạng mới nhắm vào doanh nghiệp nhỏ',
      category: 'alerts',
      author: { name: 'Security Analyst' },
      status: 'draft',
      views: 0,
      likes: 0,
      excerpt: 'Các nhóm hacker đang tập trung tấn công vào các doanh nghiệp...',
    },
  ],
  total: 156,
  page: 1,
  totalPages: 16,
};

const NewsListPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  // Debug user object
  console.log('=== DEBUG USER OBJECT DETAILED ===');
  console.log('User object:', user);
  console.log('User role:', user?.role);
  console.log('User role type:', typeof user?.role);
  console.log('User role === "admin":', user?.role === 'admin');
  console.log('User role === "Admin":', user?.role === 'Admin');
  console.log('User permissions:', user?.permissions);
  console.log('User keys:', user ? Object.keys(user) : 'No user');
  console.log('JSON stringify user:', JSON.stringify(user, null, 2));
  console.log('==================================');
  
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [articleToDelete, setArticleToDelete] = useState(null);

  useEffect(() => {
    loadNews();
  }, [page, rowsPerPage, searchTerm, statusFilter, categoryFilter]);

  const loadNews = async () => {
    try {
      setLoading(true);
      setError(null);

      // Load news from API
      const data = await newsService.getNews({
        page: page + 1,
        limit: rowsPerPage,
        search: searchTerm,
        status: statusFilter,
        category: categoryFilter,
      });
      
      setNews(data.news || data.articles || []);
      setTotalCount(data.total || 0);
    } catch (error) {
      console.error('Error loading news:', error);
      setError('Không thể tải danh sách tin tức');
      setNews(mockNews.articles);
      setTotalCount(mockNews.total);
    } finally {
      setLoading(false);
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleMenuClick = (event, article) => {
    console.log('Menu clicked for article:', article.title);
    console.log('Current user:', user);
    console.log('Can edit:', canEdit(article));
    console.log('Can delete:', canDelete(article));
    setAnchorEl(event.currentTarget);
    setSelectedArticle(article);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedArticle(null);
  };

  const handleEdit = () => {
    console.log('Edit clicked for:', selectedArticle?.title);
    if (selectedArticle) {
      console.log('Navigating to edit page for ID:', selectedArticle._id);
      navigate(`/news/edit/${selectedArticle._id}`);
    }
    handleMenuClose();
  };

  const handleView = () => {
    if (selectedArticle) {
      navigate(`/news/view/${selectedArticle._id}`);
    }
    handleMenuClose();
  };

  const handleDelete = () => {
    console.log('Delete clicked for:', selectedArticle?.title);
    setArticleToDelete(selectedArticle); // Lưu article trước khi đóng menu
    setDeleteDialogOpen(true);
    handleMenuClose();
  };

  const confirmDelete = async () => {
    if (!articleToDelete) {
      console.error('No article to delete');
      return;
    }
    
    try {
      console.log('Deleting article:', articleToDelete.title, 'with ID:', articleToDelete._id);
      await newsService.deleteNews(articleToDelete._id);
      setDeleteDialogOpen(false);
      setArticleToDelete(null);
      setSelectedArticle(null);
      loadNews();
    } catch (error) {
      console.error('Error deleting news:', error);
      setError('Không thể xóa tin tức');
    }
  };

  const handleStatusChange = async (articleId, newStatus) => {
    try {
      await newsService.updateStatus(articleId, newStatus);
      loadNews();
    } catch (error) {
      console.error('Error updating status:', error);
      setError('Không thể cập nhật trạng thái');
    }
    handleMenuClose();
  };

  const handleToggleBreaking = async (articleId) => {
    console.log('Toggle breaking clicked for article ID:', articleId);
    try {
      await newsService.toggleBreaking(articleId);
      loadNews();
    } catch (error) {
      console.error('Error toggling breaking news:', error);
      setError('Không thể cập nhật tin nóng');
    }
    handleMenuClose();
  };

  const handleToggleFeatured = async (articleId) => {
    try {
      await newsService.toggleFeatured(articleId);
      loadNews();
    } catch (error) {
      console.error('Error toggling featured news:', error);
      setError('Không thể cập nhật tin nổi bật');
    }
    handleMenuClose();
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

  const getStatusText = (status) => {
    switch (status) {
      case 'published':
        return 'Đã xuất bản';
      case 'draft':
        return 'Bản nháp';
      case 'archived':
        return 'Đã lưu trữ';
      default:
        return status;
    }
  };

  const canEdit = (article) => {
    console.log('=== CAN EDIT DEBUG ===');
    console.log('User role:', user?.role);
    console.log('User role type:', typeof user?.role);
    console.log('Role === "admin":', user?.role === 'admin');
    console.log('Role === "Admin":', user?.role === 'Admin');
    console.log('Article:', article?.title);
    console.log('Article author:', article?.author);
    const result = user?.role === 'admin' || user?.role === 'Admin' || user?.role === 'editor' || user?.role === 'Editor' || (user?.role === 'author' && article?.author?._id === user?._id);
    console.log('Final canEdit result:', result);
    console.log('====================');
    return result;
  };

  const canDelete = (article) => {
    console.log('=== CAN DELETE DEBUG ===');
    console.log('User role:', user?.role);
    console.log('User role type:', typeof user?.role);
    console.log('Role === "admin":', user?.role === 'admin');
    console.log('Role === "Admin":', user?.role === 'Admin');
    const result = user?.role === 'admin' || user?.role === 'Admin' || user?.role === 'editor' || user?.role === 'Editor';
    console.log('Final canDelete result:', result);
    console.log('======================');
    return result;
  };

  const canPublish = () => {
    console.log('=== CAN PUBLISH DEBUG ===');
    console.log('User role:', user?.role);
    const result = user?.role === 'admin' || user?.role === 'Admin' || user?.role === 'editor' || user?.role === 'Editor';
    console.log('Final canPublish result:', result);
    console.log('========================');
    return result;
  };

  return (
    <>
      <Helmet>
        <title>Quản lý tin tức - ViSecure Admin</title>
      </Helmet>

      <Box sx={{ flexGrow: 1 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
              Quản lý tin tức
            </Typography>
            <Typography variant="body1" color="textSecondary">
              Tạo, chỉnh sửa và quản lý các tin tức bảo mật
            </Typography>
          </Box>
          
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => navigate('/news/create')}
            sx={{ ml: 2 }}
          >
            Tạo tin tức mới
          </Button>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {/* Filters */}
        <Paper sx={{ p: 2, mb: 3 }}>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
            <TextField
              placeholder="Tìm kiếm tin tức..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
              sx={{ minWidth: 300 }}
            />
            
            <FormControl sx={{ minWidth: 150 }}>
              <InputLabel>Trạng thái</InputLabel>
              <Select
                value={statusFilter}
                label="Trạng thái"
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <MenuItem value="">Tất cả</MenuItem>
                <MenuItem value="published">Đã xuất bản</MenuItem>
                <MenuItem value="draft">Bản nháp</MenuItem>
                <MenuItem value="archived">Đã lưu trữ</MenuItem>
              </Select>
            </FormControl>

            <FormControl sx={{ minWidth: 150 }}>
              <InputLabel>Danh mục</InputLabel>
              <Select
                value={categoryFilter}
                label="Danh mục"
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <MenuItem value="">Tất cả</MenuItem>
                <MenuItem value="cybersecurity">An ninh mạng</MenuItem>
                <MenuItem value="malware">Phần mềm độc hại</MenuItem>
                <MenuItem value="data-breach">Rò rỉ dữ liệu</MenuItem>
                <MenuItem value="privacy">Quyền riêng tư</MenuItem>
                <MenuItem value="tips">Mẹo bảo mật</MenuItem>
                <MenuItem value="alerts">Cảnh báo</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Paper>

        {/* News Table */}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Tiêu đề</TableCell>
                <TableCell>Danh mục</TableCell>
                <TableCell>Tác giả</TableCell>
                <TableCell>Trạng thái</TableCell>
                <TableCell>Ngày xuất bản</TableCell>
                <TableCell>Thống kê</TableCell>
                <TableCell align="right">Thao tác</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                // Loading skeletons
                [...Array(rowsPerPage)].map((_, index) => (
                  <TableRow key={index}>
                    <TableCell><Skeleton width="80%" /></TableCell>
                    <TableCell><Skeleton width={60} /></TableCell>
                    <TableCell><Skeleton width={100} /></TableCell>
                    <TableCell><Skeleton width={80} /></TableCell>
                    <TableCell><Skeleton width={120} /></TableCell>
                    <TableCell><Skeleton width={100} /></TableCell>
                    <TableCell><Skeleton width={50} /></TableCell>
                  </TableRow>
                ))
              ) : news.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                    <Typography color="textSecondary">
                      Không tìm thấy tin tức nào
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                news.map((article) => (
                  <TableRow key={article._id} hover>
                    <TableCell>
                      <Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                          <Typography 
                            variant="body2" 
                            sx={{ 
                              fontWeight: 500,
                              cursor: 'pointer',
                              '&:hover': { color: 'primary.main' }
                            }}
                            onClick={() => navigate(`/news/view/${article._id}`)}
                          >
                            {article.title}
                          </Typography>
                          
                          {/* Breaking News Badge */}
                          {article.isBreaking && (
                            <Chip
                              label="HOT"
                              size="small"
                              color="error"
                              sx={{ height: 20, fontSize: '0.7rem' }}
                            />
                          )}
                          
                          {/* Featured News Badge */}
                          {article.isFeatured && (
                            <Chip
                              label="Nổi bật"
                              size="small"
                              color="warning"
                              sx={{ height: 20, fontSize: '0.7rem' }}
                            />
                          )}
                        </Box>
                        
                        {article.excerpt && (
                          <Typography 
                            variant="caption" 
                            color="textSecondary" 
                            sx={{ 
                              display: 'block',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                              maxWidth: 300,
                              mt: 0.5,
                            }}
                          >
                            {article.excerpt}
                          </Typography>
                        )}
                      </Box>
                    </TableCell>
                    
                    <TableCell>
                      <Chip 
                        label={getCategoryName(article.category)} 
                        size="small"
                        variant="outlined"
                      />
                    </TableCell>
                    
                    <TableCell>
                      <Typography variant="body2">
                        {article.author?.name}
                      </Typography>
                    </TableCell>
                    
                    <TableCell>
                      <Chip
                        label={getStatusText(article.status)}
                        size="small"
                        color={getStatusColor(article.status)}
                      />
                    </TableCell>
                    
                    <TableCell>
                      {article.publishedAt ? (
                        <Typography variant="body2">
                          {format(new Date(article.publishedAt), 'dd/MM/yyyy', { locale: vi })}
                        </Typography>
                      ) : (
                        <Typography variant="body2" color="textSecondary">
                          Chưa xuất bản
                        </Typography>
                      )}
                    </TableCell>
                    
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <Visibility sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="caption">
                            {article.views?.toLocaleString('vi-VN') || 0}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <ThumbUp sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="caption">
                            {article.likes?.toLocaleString('vi-VN') || 0}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    
                    <TableCell align="right">
                      <IconButton
                        onClick={(e) => handleMenuClick(e, article)}
                        disabled={!canEdit(article) && !canDelete(article)}
                      >
                        <MoreVert />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
          
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={totalCount}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            labelRowsPerPage="Số hàng mỗi trang:"
          />
        </TableContainer>

        {/* Action Menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
        >
          <MenuItem onClick={handleView}>
            <Visibility sx={{ mr: 1 }} /> Xem chi tiết
          </MenuItem>
          
          {canEdit(selectedArticle) && (
            <MenuItem onClick={handleEdit}>
              <Edit sx={{ mr: 1 }} /> Chỉnh sửa
            </MenuItem>
          )}
          
          {canPublish() && selectedArticle?.status === 'draft' && (
            <MenuItem onClick={() => handleStatusChange(selectedArticle._id, 'published')}>
              <Publish sx={{ mr: 1 }} /> Xuất bản
            </MenuItem>
          )}
          
          {canPublish() && selectedArticle?.status === 'published' && (
            <MenuItem onClick={() => handleStatusChange(selectedArticle._id, 'archived')}>
              <Archive sx={{ mr: 1 }} /> Lưu trữ
            </MenuItem>
          )}
          
          {/* Toggle Breaking News */}
          {canPublish() && selectedArticle && (
            <MenuItem onClick={() => handleToggleBreaking(selectedArticle._id)}>
              <Whatshot sx={{ mr: 1, color: selectedArticle.isBreaking ? 'error.main' : 'text.secondary' }} />
              {selectedArticle.isBreaking ? 'Bỏ tin nóng' : 'Đánh dấu tin nóng'}
            </MenuItem>
          )}
          
          {/* Toggle Featured News */}
          {canPublish() && selectedArticle && (
            <MenuItem onClick={() => handleToggleFeatured(selectedArticle._id)}>
              {selectedArticle.isFeatured ? (
                <Star sx={{ mr: 1, color: 'warning.main' }} />
              ) : (
                <StarBorder sx={{ mr: 1 }} />
              )}
              {selectedArticle.isFeatured ? 'Bỏ tin nổi bật' : 'Đánh dấu nổi bật'}
            </MenuItem>
          )}
          
          {canDelete(selectedArticle) && (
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
              Bạn có chắc chắn muốn xóa tin tức "{articleToDelete?.title}"?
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

        {/* Floating Action Button for mobile */}
        <Tooltip title="Tạo tin tức mới">
          <Fab
            color="primary"
            sx={{
              position: 'fixed',
              bottom: 16,
              right: 16,
              display: { xs: 'flex', sm: 'none' }
            }}
            onClick={() => navigate('/news/create')}
          >
            <Add />
          </Fab>
        </Tooltip>
      </Box>
    </>
  );
};

export default NewsListPage;