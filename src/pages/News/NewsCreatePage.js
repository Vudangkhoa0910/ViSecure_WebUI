import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  Alert,
  Divider,
  Card,
  CardContent,
  Switch,
  FormControlLabel,
  Chip,
} from '@mui/material';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';

import { useAuth } from '../../contexts/AuthContext';
import RichTextEditor from '../../components/RichTextEditor/RichTextEditor';
import { newsService } from '../../services/newsService';

const NewsCreatePage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: '',
    tags: '',
    status: (user?.role === 'Author' || user?.role === 'author') ? 'draft' : 'published',
    publishNow: true,
    scheduledDate: '',
    metaTitle: '',
    metaDescription: '',
    featuredImage: null,
  });

  const [errors, setErrors] = useState({});

  const categories = [
    { value: 'cybersecurity', label: 'An ninh mạng' },
    { value: 'malware', label: 'Phần mềm độc hại' },
    { value: 'data-breach', label: 'Rò rỉ dữ liệu' },
    { value: 'privacy', label: 'Quyền riêng tư' },
    { value: 'trends', label: 'Xu hướng' },
    { value: 'tips', label: 'Mẹo bảo mật' },
    { value: 'alerts', label: 'Cảnh báo' },
    { value: 'general', label: 'Tổng quát' },
  ];

  const handleInputChange = (field) => (event) => {
    const value = event.target.value;
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }

    // Auto-generate meta title and description if not manually set
    if (field === 'title' && !formData.metaTitle) {
      setFormData(prev => ({
        ...prev,
        metaTitle: value
      }));
    }
    
    if (field === 'excerpt' && !formData.metaDescription) {
      setFormData(prev => ({
        ...prev,
        metaDescription: value
      }));
    }
  };

  const handleSwitchChange = (field) => (event) => {
    setFormData(prev => ({
      ...prev,
      [field]: event.target.checked
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Tiêu đề là bắt buộc';
    } else if (formData.title.length < 10) {
      newErrors.title = 'Tiêu đề phải có ít nhất 10 ký tự';
    } else if (formData.title.length > 200) {
      newErrors.title = 'Tiêu đề không được vượt quá 200 ký tự';
    }

    if (!formData.excerpt.trim()) {
      newErrors.excerpt = 'Tóm tắt là bắt buộc';
    } else if (formData.excerpt.length < 50) {
      newErrors.excerpt = 'Tóm tắt phải có ít nhất 50 ký tự';
    } else if (formData.excerpt.length > 500) {
      newErrors.excerpt = 'Tóm tắt không được vượt quá 500 ký tự';
    }

    const contentText = formData.content.replace(/<[^>]*>/g, '').trim();
    if (!contentText) {
      newErrors.content = 'Nội dung là bắt buộc';
    } else if (contentText.length < 100) {
      newErrors.content = 'Nội dung phải có ít nhất 100 ký tự';
    }

    if (!formData.category) {
      newErrors.category = 'Danh mục là bắt buộc';
    }

    if (!formData.publishNow && !formData.scheduledDate) {
      newErrors.scheduledDate = 'Ngày xuất bản là bắt buộc khi không xuất bản ngay';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (status = null) => {
    if (!validateForm()) {
      setError('Vui lòng kiểm tra lại thông tin đã nhập');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const submitData = {
        ...formData,
        status: status || formData.status,
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
        publishedAt: formData.publishNow ? new Date() : formData.scheduledDate,
      };

      console.log('Submit data before sending:', submitData);

      // Create news via API
      const result = await newsService.createNews(submitData);
      console.log('News created:', result);
      
      setSuccess(true);
      
      // Redirect after success
      setTimeout(() => {
        navigate('/news');
      }, 2000);
      
    } catch (error) {
      console.error('Error creating news:', error);
      console.error('Error response:', error.response?.data);
      console.error('Validation details:', error.response?.data?.details);
      
      // Show detailed validation errors if available
      if (error.response?.data?.details && error.response.data.details.length > 0) {
        const validationErrors = error.response.data.details
          .map(e => `${e.param}: ${e.msg}`)
          .join('; ');
        setError(`Lỗi xác thực: ${validationErrors}`);
      } else {
        setError(error.response?.data?.message || 'Không thể tạo tin tức. Vui lòng thử lại.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSaveDraft = () => {
    handleSubmit('draft');
  };

  const handlePublish = () => {
    handleSubmit('published');
  };

  const handlePreview = () => {
    // Open preview in new tab or modal
    console.log('Preview functionality would be implemented here');
  };

  if (success) {
    return (
      <>
        <Helmet>
          <title>Tạo tin tức - ViSecure Admin</title>
        </Helmet>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
          <Alert severity="success" sx={{ minWidth: 400 }}>
            <Typography variant="h6">Tạo tin tức thành công!</Typography>
            <Typography variant="body2">
              Đang chuyển hướng về danh sách tin tức...
            </Typography>
          </Alert>
        </Box>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Tạo tin tức mới - ViSecure Admin</title>
      </Helmet>

      <Box sx={{ flexGrow: 1 }}>
        {/* Header */}
        <Paper 
          elevation={0}
          sx={{ 
            p: 4, 
            mb: 4, 
            borderRadius: 3,
            background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
            color: 'white',
            border: 'none'
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 3 }}>
            <Box sx={{ flex: 1 }}>
              <Chip 
                label="Bài viết mới" 
                size="small"
                sx={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  color: 'white',
                  fontWeight: 600,
                  mb: 2,
                }}
              />
              <Typography variant="h3" sx={{ fontWeight: 800, mb: 1.5, color: 'white' }}>
                Tạo tin tức mới
              </Typography>
              <Typography variant="body1" sx={{ color: 'rgba(255, 255, 255, 0.9)', mb: 2 }}>
                Thêm tin tức bảo mật mới vào hệ thống
              </Typography>
              <Chip 
                label={`Tác giả: ${user?.fullName || 'Admin'}`}
                size="small"
                variant="outlined"
                sx={{ 
                  borderColor: 'rgba(255, 255, 255, 0.4)',
                  color: 'white',
                  fontWeight: 500,
                }}
              />
            </Box>

            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <Button
                onClick={() => navigate('/news')}
                variant="outlined"
                sx={{
                  borderColor: 'rgba(255, 255, 255, 0.4)',
                  color: 'white',
                  borderWidth: '1.5px',
                  '&:hover': {
                    borderColor: 'white',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    borderWidth: '1.5px',
                  }
                }}
              >
                Quay lại
              </Button>
              <Button
                variant="contained"
                onClick={handlePreview}
                disabled={loading}
                sx={{
                  backgroundColor: 'white',
                  color: 'primary.main',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  }
                }}
              >
                Xem trước
              </Button>
            </Box>
          </Box>
        </Paper>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <Box sx={{ display: 'flex', gap: 3 }}>
          {/* Main Content */}
          <Box sx={{ flex: 1 }}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                Thông tin cơ bản
              </Typography>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {/* Title */}
                <TextField
                  label="Tiêu đề *"
                  fullWidth
                  value={formData.title}
                  onChange={handleInputChange('title')}
                  error={!!errors.title}
                  helperText={errors.title || `${formData.title.length}/200 ký tự`}
                  placeholder="Nhập tiêu đề tin tức..."
                />

                {/* Excerpt */}
                <TextField
                  label="Tóm tắt *"
                  fullWidth
                  multiline
                  rows={3}
                  value={formData.excerpt}
                  onChange={handleInputChange('excerpt')}
                  error={!!errors.excerpt}
                  helperText={errors.excerpt || `${formData.excerpt.length}/500 ký tự`}
                  placeholder="Viết tóm tắt ngắn gọn về tin tức..."
                />

                {/* Content */}
                <Box>
                  <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 600 }}>
                    Nội dung *
                  </Typography>
                  <RichTextEditor
                    value={formData.content}
                    onChange={(value) => setFormData(prev => ({ ...prev, content: value }))}
                    placeholder="Viết nội dung chi tiết tin tức..."
                    error={!!errors.content}
                  />
                  {(errors.content || formData.content) && (
                    <Typography 
                      variant="caption" 
                      color={errors.content ? 'error' : 'textSecondary'}
                      sx={{ mt: 0.5, ml: 1.5, display: 'block' }}
                    >
                      {errors.content || `${formData.content.replace(/<[^>]*>/g, '').length} ký tự`}
                    </Typography>
                  )}
                </Box>

                {/* Category and Tags */}
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <FormControl fullWidth error={!!errors.category}>
                    <InputLabel>Danh mục *</InputLabel>
                    <Select
                      value={formData.category}
                      label="Danh mục *"
                      onChange={handleInputChange('category')}
                    >
                      {categories.map(category => (
                        <MenuItem key={category.value} value={category.value}>
                          {category.label}
                        </MenuItem>
                      ))}
                    </Select>
                    {errors.category && (
                      <FormHelperText>{errors.category}</FormHelperText>
                    )}
                  </FormControl>

                  <TextField
                    label="Thẻ (tags)"
                    fullWidth
                    value={formData.tags}
                    onChange={handleInputChange('tags')}
                    placeholder="bảo mật, an ninh mạng, lỗ hổng"
                    helperText="Phân cách bằng dấu phẩy"
                  />
                </Box>
              </Box>
            </Paper>

            {/* SEO Settings */}
            <Paper sx={{ p: 3, mt: 3 }}>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                Tối ưu SEO
              </Typography>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <TextField
                  label="Meta Title"
                  fullWidth
                  value={formData.metaTitle}
                  onChange={handleInputChange('metaTitle')}
                  helperText={`${formData.metaTitle.length}/60 ký tự (khuyến nghị)`}
                  placeholder="Tiêu đề hiển thị trên kết quả tìm kiếm..."
                />

                <TextField
                  label="Meta Description"
                  fullWidth
                  multiline
                  rows={2}
                  value={formData.metaDescription}
                  onChange={handleInputChange('metaDescription')}
                  helperText={`${formData.metaDescription.length}/160 ký tự (khuyến nghị)`}
                  placeholder="Mô tả ngắn gọn hiển thị trên kết quả tìm kiếm..."
                />
              </Box>
            </Paper>
          </Box>

          {/* Sidebar */}
          <Box sx={{ width: 320 }}>
            {/* Publish Settings */}
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                  Xuất bản
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={formData.publishNow}
                        onChange={handleSwitchChange('publishNow')}
                      />
                    }
                    label="Xuất bản ngay"
                  />

                  {!formData.publishNow && (
                    <TextField
                      label="Ngày xuất bản"
                      type="datetime-local"
                      fullWidth
                      value={formData.scheduledDate}
                      onChange={handleInputChange('scheduledDate')}
                      error={!!errors.scheduledDate}
                      helperText={errors.scheduledDate}
                      InputLabelProps={{
                        shrink: true,
                      }}
                    />
                  )}

                  <Divider sx={{ my: 1 }} />

                  {/* Action Buttons */}
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                    {(user?.role === 'Admin' || user?.role === 'Editor') && (
                      <Button
                        variant="contained"
                        onClick={handlePublish}
                        disabled={loading}
                        fullWidth
                        size="large"
                        sx={{ 
                          py: 1.5,
                        }}
                      >
                        {loading ? 'Đang xuất bản...' : 'Xuất bản ngay'}
                      </Button>
                    )}

                    <Button
                      variant="outlined"
                      onClick={handleSaveDraft}
                      disabled={loading}
                      fullWidth
                      size="large"
                      sx={{
                        py: 1.5,
                      }}
                    >
                      {loading ? 'Đang lưu...' : 'Lưu bản nháp'}
                    </Button>
                  </Box>
                </Box>
              </CardContent>
            </Card>

            {/* Featured Image */}
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                  Ảnh đại diện
                </Typography>

                <Box
                  sx={{
                    border: '2px dashed #ccc',
                    borderRadius: 1,
                    p: 3,
                    textAlign: 'center',
                    cursor: 'pointer',
                    '&:hover': {
                      borderColor: 'primary.main',
                      bgcolor: 'action.hover',
                    },
                  }}
                >
                  <Typography variant="body2" color="textSecondary">
                    Kéo thả hoặc click để chọn ảnh
                  </Typography>
                  <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mt: 1 }}>
                    JPG, PNG tối đa 5MB
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default NewsCreatePage;