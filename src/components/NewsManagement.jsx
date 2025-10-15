import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
  Grid,
  Alert,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Tooltip,
  Switch,
  FormControlLabel,
  Fab,
  Snackbar,
  LinearProgress
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
  TrendingUp as TrendingIcon,
  Warning as WarningIcon,
  Security as SecurityIcon,
  Article as ArticleIcon,
  Refresh as RefreshIcon
} from '@mui/icons-material';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import axios from 'axios';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

const API_BASE = process.env.REACT_APP_API_URL || 'https://web-production-4296c.up.railway.app/api';

const categories = [
  { value: 'cybersecurity', label: 'An ninh mạng', icon: SecurityIcon, color: '#1976d2' },
  { value: 'malware', label: 'Phần mềm độc hại', icon: WarningIcon, color: '#d32f2f' },
  { value: 'data-breach', label: 'Rò rỉ dữ liệu', icon: WarningIcon, color: '#f57c00' },
  { value: 'privacy', label: 'Quyền riêng tư', icon: SecurityIcon, color: '#388e3c' },
  { value: 'trends', label: 'Xu hướng', icon: TrendingIcon, color: '#7b1fa2' },
  { value: 'tips', label: 'Mẹo bảo mật', icon: ArticleIcon, color: '#00796b' },
  { value: 'alerts', label: 'Cảnh báo', icon: WarningIcon, color: '#f57c00' },
  { value: 'general', label: 'Tổng quát', icon: ArticleIcon, color: '#455a64' },
];

const priorities = [
  { value: 'low', label: 'Thấp', color: '#4caf50' },
  { value: 'normal', label: 'Bình thường', color: '#2196f3' },
  { value: 'high', label: 'Cao', color: '#ff9800' },
  { value: 'urgent', label: 'Khẩn cấp', color: '#f44336' },
];

const NewsManagement = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingNews, setEditingNews] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' });
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [newsToDelete, setNewsToDelete] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    summary: '',
    content: '',
    category: 'general',
    tags: '',
    imageUrl: '',
    status: 'draft',
    priority: 'normal',
    isBreaking: false,
    isFeatured: false,
    publishedAt: null
  });

  const [formErrors, setFormErrors] = useState({});

  // Get auth token from localStorage
  const getAuthToken = () => {
    return localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
  };

  // API headers with auth
  const getHeaders = () => ({
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${getAuthToken()}`
  });

  // Load news data
  const loadNews = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE}/news`, {
        headers: getHeaders(),
        params: {
          page: page + 1,
          limit: rowsPerPage,
          sort: 'newest'
        }
      });

      if (response.data.success) {
        setNews(response.data.data.news);
        setTotalCount(response.data.data.pagination.total);
      }
    } catch (error) {
      console.error('Error loading news:', error);
      showSnackbar('Lỗi khi tải tin tức: ' + (error.response?.data?.message || error.message), 'error');
    } finally {
      setLoading(false);
    }
  };

  // Load news on component mount and when page changes
  useEffect(() => {
    loadNews();
  }, [page, rowsPerPage]);

  // Show snackbar message
  const showSnackbar = (message, severity = 'info') => {
    setSnackbar({ open: true, message, severity });
  };

  // Handle form input changes
  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear error when user starts typing
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  // Validate form
  const validateForm = () => {
    const errors = {};
    
    if (!formData.title.trim()) errors.title = 'Tiêu đề là bắt buộc';
    if (!formData.summary.trim()) errors.summary = 'Tóm tắt là bắt buộc';
    if (!formData.content.trim()) errors.content = 'Nội dung là bắt buộc';
    if (formData.title.length > 200) errors.title = 'Tiêu đề không được vượt quá 200 ký tự';
    if (formData.summary.length > 500) errors.summary = 'Tóm tắt không được vượt quá 500 ký tự';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      title: '',
      summary: '',
      content: '',
      category: 'general',
      tags: '',
      imageUrl: '',
      status: 'draft',
      priority: 'normal',
      isBreaking: false,
      isFeatured: false,
      publishedAt: null
    });
    setFormErrors({});
    setEditingNews(null);
  };

  // Handle create/update
  const handleSave = async () => {
    if (!validateForm()) return;

    try {
      setLoading(true);
      
      const payload = {
        ...formData,
        tags: formData.tags ? formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag) : [],
        publishedAt: formData.status === 'published' ? (formData.publishedAt || new Date()) : null
      };

      let response;
      if (editingNews) {
        response = await axios.put(`${API_BASE}/news/${editingNews._id}`, payload, { headers: getHeaders() });
      } else {
        response = await axios.post(`${API_BASE}/news`, payload, { headers: getHeaders() });
      }

      if (response.data.success) {
        showSnackbar(
          editingNews ? 'Cập nhật tin tức thành công!' : 'Tạo tin tức thành công!', 
          'success'
        );
        setOpenDialog(false);
        resetForm();
        loadNews();
      }
    } catch (error) {
      console.error('Error saving news:', error);
      showSnackbar('Lỗi khi lưu tin tức: ' + (error.response?.data?.message || error.message), 'error');
    } finally {
      setLoading(false);
    }
  };

  // Handle edit
  const handleEdit = (newsItem) => {
    setEditingNews(newsItem);
    setFormData({
      title: newsItem.title || '',
      summary: newsItem.summary || '',
      content: newsItem.content || '',
      category: newsItem.category || 'general',
      tags: newsItem.tags ? newsItem.tags.join(', ') : '',
      imageUrl: newsItem.imageUrl || '',
      status: newsItem.status || 'draft',
      priority: newsItem.priority || 'normal',
      isBreaking: newsItem.isBreaking || false,
      isFeatured: newsItem.isFeatured || false,
      publishedAt: newsItem.publishedAt ? dayjs(newsItem.publishedAt) : null
    });
    setOpenDialog(true);
  };

  // Handle delete
  const handleDelete = async () => {
    if (!newsToDelete) return;

    try {
      setLoading(true);
      const response = await axios.delete(`${API_BASE}/news/${newsToDelete._id}`, { 
        headers: getHeaders() 
      });

      if (response.data.success) {
        showSnackbar('Xóa tin tức thành công!', 'success');
        setDeleteConfirmOpen(false);
        setNewsToDelete(null);
        loadNews();
      }
    } catch (error) {
      console.error('Error deleting news:', error);
      showSnackbar('Lỗi khi xóa tin tức: ' + (error.response?.data?.message || error.message), 'error');
    } finally {
      setLoading(false);
    }
  };

  // Quick status toggle
  const handleStatusToggle = async (newsItem) => {
    try {
      const newStatus = newsItem.status === 'published' ? 'draft' : 'published';
      const response = await axios.put(`${API_BASE}/news/${newsItem._id}`, 
        { 
          ...newsItem,
          status: newStatus,
          publishedAt: newStatus === 'published' ? new Date() : null
        }, 
        { headers: getHeaders() }
      );

      if (response.data.success) {
        showSnackbar(`Đã ${newStatus === 'published' ? 'xuất bản' : 'chuyển về nháp'}!`, 'success');
        loadNews();
      }
    } catch (error) {
      showSnackbar('Lỗi khi thay đổi trạng thái: ' + (error.response?.data?.message || error.message), 'error');
    }
  };

  // Get category info
  const getCategoryInfo = (categoryValue) => {
    return categories.find(cat => cat.value === categoryValue) || categories[categories.length - 1];
  };

  // Get priority info
  const getPriorityInfo = (priorityValue) => {
    return priorities.find(p => p.value === priorityValue) || priorities[1];
  };

  // Format date
  const formatDate = (dateString) => {
    return dayjs(dateString).format('DD/MM/YYYY HH:mm');
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box sx={{ p: 3 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
            Quản lý Tin tức Bảo mật
          </Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="outlined"
              startIcon={<RefreshIcon />}
              onClick={loadNews}
              disabled={loading}
            >
              Làm mới
            </Button>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => {
                resetForm();
                setOpenDialog(true);
              }}
              sx={{ bgcolor: '#1976d2' }}
            >
              Tạo tin mới
            </Button>
          </Box>
        </Box>

        {/* Stats Cards */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ bgcolor: '#e3f2fd' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                      {totalCount}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Tổng số tin
                    </Typography>
                  </Box>
                  <ArticleIcon sx={{ fontSize: 40, color: '#1976d2' }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ bgcolor: '#e8f5e8' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#388e3c' }}>
                      {news.filter(n => n.status === 'published').length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Đã xuất bản
                    </Typography>
                  </Box>
                  <ViewIcon sx={{ fontSize: 40, color: '#388e3c' }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ bgcolor: '#fff3e0' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#f57c00' }}>
                      {news.filter(n => n.isBreaking).length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Tin nóng
                    </Typography>
                  </Box>
                  <WarningIcon sx={{ fontSize: 40, color: '#f57c00' }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ bgcolor: '#fce4ec' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#e91e63' }}>
                      {news.filter(n => n.isFeatured).length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Nổi bật
                    </Typography>
                  </Box>
                  <TrendingIcon sx={{ fontSize: 40, color: '#e91e63' }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* News Table */}
        <Card>
          <CardContent>
            {loading && <LinearProgress />}
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 'bold' }}>Tiêu đề</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Danh mục</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Trạng thái</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Ưu tiên</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Lượt xem</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Ngày tạo</TableCell>
                    <TableCell sx={{ fontWeight: 'bold', width: 120 }}>Thao tác</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {news.map((item) => {
                    const categoryInfo = getCategoryInfo(item.category);
                    const priorityInfo = getPriorityInfo(item.priority);
                    return (
                      <TableRow key={item._id} hover>
                        <TableCell>
                          <Box>
                            <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                              {item.title}
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                              {item.isBreaking && (
                                <Chip label="HOT" size="small" color="error" />
                              )}
                              {item.isFeatured && (
                                <Chip label="Nổi bật" size="small" color="secondary" />
                              )}
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={categoryInfo.label} 
                            size="small" 
                            sx={{ 
                              bgcolor: categoryInfo.color, 
                              color: 'white',
                              fontWeight: 'medium'
                            }} 
                          />
                        </TableCell>
                        <TableCell>
                          <FormControlLabel
                            control={
                              <Switch 
                                checked={item.status === 'published'}
                                onChange={() => handleStatusToggle(item)}
                                size="small"
                              />
                            }
                            label={item.status === 'published' ? 'Đã xuất bản' : 'Nháp'}
                          />
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={priorityInfo.label} 
                            size="small" 
                            sx={{ 
                              bgcolor: priorityInfo.color, 
                              color: 'white',
                              fontWeight: 'medium'
                            }} 
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {item.views || 0}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {formatDate(item.createdAt)}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', gap: 1 }}>
                            <Tooltip title="Chỉnh sửa">
                              <IconButton 
                                size="small" 
                                color="primary"
                                onClick={() => handleEdit(item)}
                              >
                                <EditIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Xóa">
                              <IconButton 
                                size="small" 
                                color="error"
                                onClick={() => {
                                  setNewsToDelete(item);
                                  setDeleteConfirmOpen(true);
                                }}
                              >
                                <DeleteIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </Box>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
            <TablePagination
              component="div"
              count={totalCount}
              page={page}
              onPageChange={(event, newPage) => setPage(newPage)}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={(event) => {
                setRowsPerPage(parseInt(event.target.value, 10));
                setPage(0);
              }}
              labelRowsPerPage="Số dòng mỗi trang:"
              labelDisplayedRows={({ from, to, count }) => 
                `${from}–${to} / ${count !== -1 ? count : `hơn ${to}`}`
              }
            />
          </CardContent>
        </Card>

        {/* Create/Edit Dialog */}
        <Dialog 
          open={openDialog} 
          onClose={() => setOpenDialog(false)}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle>
            {editingNews ? 'Chỉnh sửa tin tức' : 'Tạo tin tức mới'}
          </DialogTitle>
          <DialogContent>
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Tiêu đề *"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  error={!!formErrors.title}
                  helperText={formErrors.title}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Tóm tắt *"
                  multiline
                  rows={3}
                  value={formData.summary}
                  onChange={(e) => handleInputChange('summary', e.target.value)}
                  error={!!formErrors.summary}
                  helperText={formErrors.summary}
                />
              </Grid>
              <Grid item xs={12}>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>
                  Nội dung *
                </Typography>
                <ReactQuill
                  value={formData.content}
                  onChange={(value) => handleInputChange('content', value)}
                  modules={{
                    toolbar: [
                      [{ 'header': '1'}, {'header': '2'}, { 'font': [] }],
                      [{size: []}],
                      ['bold', 'italic', 'underline', 'strike', 'blockquote'],
                      [{'list': 'ordered'}, {'list': 'bullet'}, 
                       {'indent': '-1'}, {'indent': '+1'}],
                      ['link', 'image'],
                      ['clean']
                    ],
                  }}
                  style={{ height: 200, marginBottom: 50 }}
                />
                {formErrors.content && (
                  <Typography variant="caption" color="error">
                    {formErrors.content}
                  </Typography>
                )}
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Danh mục</InputLabel>
                  <Select
                    value={formData.category}
                    onChange={(e) => handleInputChange('category', e.target.value)}
                    label="Danh mục"
                  >
                    {categories.map(cat => (
                      <MenuItem key={cat.value} value={cat.value}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <cat.icon fontSize="small" sx={{ color: cat.color }} />
                          {cat.label}
                        </Box>
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Ưu tiên</InputLabel>
                  <Select
                    value={formData.priority}
                    onChange={(e) => handleInputChange('priority', e.target.value)}
                    label="Ưu tiên"
                  >
                    {priorities.map(priority => (
                      <MenuItem key={priority.value} value={priority.value}>
                        <Chip 
                          label={priority.label} 
                          size="small" 
                          sx={{ bgcolor: priority.color, color: 'white' }}
                        />
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Trạng thái</InputLabel>
                  <Select
                    value={formData.status}
                    onChange={(e) => handleInputChange('status', e.target.value)}
                    label="Trạng thái"
                  >
                    <MenuItem value="draft">Nháp</MenuItem>
                    <MenuItem value="published">Xuất bản</MenuItem>
                    <MenuItem value="archived">Lưu trữ</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                {formData.status === 'published' && (
                  <DateTimePicker
                    label="Thời gian xuất bản"
                    value={formData.publishedAt}
                    onChange={(newValue) => handleInputChange('publishedAt', newValue)}
                    renderInput={(params) => <TextField {...params} fullWidth />}
                  />
                )}
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Tags (phân cách bằng dấu phẩy)"
                  value={formData.tags}
                  onChange={(e) => handleInputChange('tags', e.target.value)}
                  placeholder="bảo mật, lỗ hổng, cập nhật"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="URL hình ảnh"
                  value={formData.imageUrl}
                  onChange={(e) => handleInputChange('imageUrl', e.target.value)}
                  placeholder="https://example.com/image.jpg"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControlLabel
                  control={
                    <Switch 
                      checked={formData.isBreaking}
                      onChange={(e) => handleInputChange('isBreaking', e.target.checked)}
                    />
                  }
                  label="Tin nóng"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControlLabel
                  control={
                    <Switch 
                      checked={formData.isFeatured}
                      onChange={(e) => handleInputChange('isFeatured', e.target.checked)}
                    />
                  }
                  label="Tin nổi bật"
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDialog(false)}>
              Hủy
            </Button>
            <Button 
              onClick={handleSave}
              variant="contained"
              disabled={loading}
            >
              {loading ? 'Đang lưu...' : (editingNews ? 'Cập nhật' : 'Tạo mới')}
            </Button>
          </DialogActions>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <Dialog open={deleteConfirmOpen} onClose={() => setDeleteConfirmOpen(false)}>
          <DialogTitle>Xác nhận xóa</DialogTitle>
          <DialogContent>
            <Typography>
              Bạn có chắc chắn muốn xóa tin tức "{newsToDelete?.title}"?
            </Typography>
            <Alert severity="warning" sx={{ mt: 2 }}>
              Hành động này không thể hoàn tác!
            </Alert>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDeleteConfirmOpen(false)}>
              Hủy
            </Button>
            <Button 
              onClick={handleDelete}
              color="error"
              variant="contained"
              disabled={loading}
            >
              {loading ? 'Đang xóa...' : 'Xóa'}
            </Button>
          </DialogActions>
        </Dialog>

        {/* Floating Action Button */}
        <Fab
          color="primary"
          aria-label="add"
          sx={{
            position: 'fixed',
            bottom: 16,
            right: 16,
          }}
          onClick={() => {
            resetForm();
            setOpenDialog(true);
          }}
        >
          <AddIcon />
        </Fab>

        {/* Snackbar */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={6000}
          onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
        >
          <Alert 
            onClose={() => setSnackbar(prev => ({ ...prev, open: false }))} 
            severity={snackbar.severity}
            sx={{ width: '100%' }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Box>
    </LocalizationProvider>
  );
};

export default NewsManagement;