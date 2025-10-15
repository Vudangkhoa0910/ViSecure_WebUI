import React, { useState, useEffect } from 'react';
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
  CircularProgress,
  Skeleton,
} from '@mui/material';
import {
  Save,
  Preview,
  ArrowBack,
  Edit,
} from '@mui/icons-material';
import { Helmet } from 'react-helmet-async';
import { useNavigate, useParams } from 'react-router-dom';
import { format } from 'date-fns';

import { useAuth } from '../../contexts/AuthContext';
import RichTextEditor from '../../components/RichTextEditor/RichTextEditor';
import { newsService } from '../../services/newsService';

// Mock data for demo purposes
const mockArticle = {
  _id: '1',
  title: 'Phát hiện lỗ hổng bảo mật nghiêm trọng trong hệ điều hành phổ biến',
  excerpt: 'Các chuyên gia bảo mật vừa phát hiện một lỗ hổng nghiêm trọng có thể ảnh hưởng đến hàng triệu người dùng trên toàn thế giới.',
  content: `# Phát hiện lỗ hổng bảo mật nghiêm trọng

Các chuyên gia bảo mật vừa phát hiện một lỗ hổng nghiêm trọng trong hệ điều hành phổ biến có thể ảnh hưởng đến hàng triệu người dùng trên toàn thế giới.

## Chi tiết lỗ hổng

Lỗ hổng này được đánh giá ở mức độ nghiêm trọng cao với điểm CVSS 9.8/10. Nó cho phép kзлонамеренный код thực thi từ xa mà không cần quyền truy cập đặc biệt.

### Các hệ thống bị ảnh hưởng:
- Windows 10 và 11
- Windows Server 2019, 2022
- Một số phiên bản Linux

## Khuyến nghị bảo mật

1. **Cập nhật ngay lập tức**: Cài đặt các bản vá bảo mật mới nhất
2. **Giám sát hệ thống**: Theo dõi các hoạt động bất thường
3. **Backup dữ liệu**: Sao lưu dữ liệu quan trọng

## Kết luận

Đây là một trong những lỗ hổng nghiêm trọng nhất được phát hiện trong năm nay. Người dùng cần cập nhật hệ thống ngay lập tức để bảo vệ dữ liệu.`,
  category: 'cybersecurity',
  tags: ['bảo mật', 'lỗ hổng', 'hệ điều hành'],
  status: 'published',
  publishedAt: new Date(),
  author: { _id: '1', name: 'Admin ViSecure' },
  metaTitle: 'Cảnh báo: Lỗ hổng nghiêm trọng trong hệ điều hành',
  metaDescription: 'Phát hiện lỗ hổng bảo mật nghiêm trọng ảnh hưởng hàng triệu người dùng. Cập nhật ngay để bảo vệ dữ liệu.',
};

const NewsEditPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [article, setArticle] = useState(null);
  
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: '',
    tags: '',
    status: 'draft',
    publishNow: true,
    scheduledDate: '',
    metaTitle: '',
    metaDescription: '',
    featuredImage: null,
  });

  const [errors, setErrors] = useState({});
  const [originalData, setOriginalData] = useState({});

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

  useEffect(() => {
    loadArticle();
  }, [id]);

  const loadArticle = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await newsService.getNewsById(id);
      setArticle(data);
      
      const initialFormData = {
        title: data.title || '',
        excerpt: data.excerpt || '',
        content: data.content || '',
        category: data.category || '',
        tags: data.tags ? data.tags.join(', ') : '',
        status: data.status || 'draft',
        publishNow: !!data.publishedAt,
        scheduledDate: data.publishedAt ? format(new Date(data.publishedAt), "yyyy-MM-dd'T'HH:mm") : '',
        metaTitle: data.metaTitle || data.title || '',
        metaDescription: data.metaDescription || data.excerpt || '',
        featuredImage: data.featuredImage || null,
      };
      
      setFormData(initialFormData);
      setOriginalData(initialFormData);
      
    } catch (error) {
      console.error('Error loading article:', error);
      setError('Không thể tải tin tức. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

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
      setSaving(true);
      setError(null);

      const submitData = {
        ...formData,
        status: status || formData.status,
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
        publishedAt: formData.publishNow ? new Date() : formData.scheduledDate,
      };

      const result = await newsService.updateNews(id, submitData);
      
      setSuccess(true);
      
      // Update original data to reflect saved state
      setOriginalData(formData);
      
      // Show success message briefly then redirect
      setTimeout(() => {
        navigate('/news');
      }, 2000);
      
    } catch (error) {
      console.error('Error updating news:', error);
      setError(error.response?.data?.message || 'Không thể cập nhật tin tức. Vui lòng thử lại.');
    } finally {
      setSaving(false);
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

  const canEdit = () => {
    console.log('=== NewsEditPage canEdit DEBUG ===');
    console.log('User:', user);
    console.log('User role:', user?.role);
    console.log('Article:', article);
    console.log('Article author:', article?.author);
    
    // Check for admin (lowercase)
    if (user?.role === 'admin') return true;
    if (user?.role === 'Admin') return true; // Also check uppercase just in case
    if (user?.role === 'editor') return true;
    if (user?.role === 'Editor') return true;
    if ((user?.role === 'author' || user?.role === 'Author') && article?.author?._id === user?._id) return true;
    
    console.log('No permission found, returning false');
    console.log('================================');
    return false;
  };

  const hasUnsavedChanges = () => {
    return JSON.stringify(formData) !== JSON.stringify(originalData);
  };

  if (loading) {
    return (
      <>
        <Helmet>
          <title>Chỉnh sửa tin tức - ViSecure Admin</title>
        </Helmet>
        <Box sx={{ flexGrow: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
            <Skeleton variant="rectangular" width={100} height={36} />
            <Skeleton variant="text" width={300} height={40} />
          </Box>
          <Box sx={{ display: 'flex', gap: 3 }}>
            <Box sx={{ flex: 1 }}>
              <Paper sx={{ p: 3 }}>
                <Skeleton variant="text" width={200} height={32} />
                <Skeleton variant="rectangular" width="100%" height={56} sx={{ mt: 2 }} />
                <Skeleton variant="rectangular" width="100%" height={100} sx={{ mt: 2 }} />
                <Skeleton variant="rectangular" width="100%" height={400} sx={{ mt: 2 }} />
              </Paper>
            </Box>
            <Box sx={{ width: 320 }}>
              <Skeleton variant="rectangular" height={200} />
            </Box>
          </Box>
        </Box>
      </>
    );
  }

  if (error && !article) {
    return (
      <>
        <Helmet>
          <title>Lỗi - ViSecure Admin</title>
        </Helmet>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
          <Alert severity="error" sx={{ minWidth: 400 }}>
            <Typography variant="h6">Có lỗi xảy ra</Typography>
            <Typography variant="body2">{error}</Typography>
            <Button onClick={loadArticle} sx={{ mt: 2 }}>
              Thử lại
            </Button>
          </Alert>
        </Box>
      </>
    );
  }

  if (!canEdit()) {
    return (
      <>
        <Helmet>
          <title>Không có quyền truy cập - ViSecure Admin</title>
        </Helmet>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
          <Alert severity="warning" sx={{ minWidth: 400 }}>
            <Typography variant="h6">Không có quyền chỉnh sửa</Typography>
            <Typography variant="body2">
              Bạn không có quyền chỉnh sửa tin tức này.
            </Typography>
            <Button onClick={() => navigate('/news')} sx={{ mt: 2 }}>
              Quay lại danh sách
            </Button>
          </Alert>
        </Box>
      </>
    );
  }

  if (success) {
    return (
      <>
        <Helmet>
          <title>Cập nhật thành công - ViSecure Admin</title>
        </Helmet>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
          <Alert severity="success" sx={{ minWidth: 400 }}>
            <Typography variant="h6">Cập nhật tin tức thành công!</Typography>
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
        <title>Chỉnh sửa: {article?.title} - ViSecure Admin</title>
      </Helmet>

      <Box sx={{ flexGrow: 1 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Button
              startIcon={<ArrowBack />}
              onClick={() => navigate('/news')}
              variant="outlined"
            >
              Quay lại
            </Button>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 600 }}>
                Chỉnh sửa tin tức
              </Typography>
              <Typography variant="body1" color="textSecondary">
                {article?.title}
              </Typography>
              {hasUnsavedChanges() && (
                <Typography variant="caption" color="warning.main" sx={{ fontStyle: 'italic' }}>
                  • Có thay đổi chưa được lưu
                </Typography>
              )}
            </Box>
          </Box>

          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              startIcon={<Preview />}
              variant="outlined"
              onClick={handlePreview}
              disabled={saving}
            >
              Xem trước
            </Button>
          </Box>
        </Box>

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
                  Cập nhật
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
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    {(user?.role === 'admin' || user?.role === 'Admin' || user?.role === 'editor' || user?.role === 'Editor') && (
                      <Button
                        variant="contained"
                        startIcon={saving ? <CircularProgress size={16} /> : <Save />}
                        onClick={handlePublish}
                        disabled={saving}
                        fullWidth
                      >
                        {saving ? 'Đang xử lý...' : 'Cập nhật & Xuất bản'}
                      </Button>
                    )}

                    <Button
                      variant="outlined"
                      startIcon={saving ? <CircularProgress size={16} /> : <Edit />}
                      onClick={handleSaveDraft}
                      disabled={saving}
                      fullWidth
                    >
                      {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
                    </Button>
                  </Box>
                </Box>
              </CardContent>
            </Card>

            {/* Article Info */}
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                  Thông tin bài viết
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  <Box>
                    <Typography variant="caption" color="textSecondary">
                      Tác giả
                    </Typography>
                    <Typography variant="body2">
                      {article?.author?.name}
                    </Typography>
                  </Box>

                  <Box>
                    <Typography variant="caption" color="textSecondary">
                      Trạng thái hiện tại
                    </Typography>
                    <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                      {article?.status === 'published' ? 'Đã xuất bản' : 
                       article?.status === 'draft' ? 'Bản nháp' : 
                       article?.status === 'archived' ? 'Đã lưu trữ' : article?.status}
                    </Typography>
                  </Box>

                  {article?.publishedAt && (
                    <Box>
                      <Typography variant="caption" color="textSecondary">
                        Ngày xuất bản
                      </Typography>
                      <Typography variant="body2">
                        {format(new Date(article.publishedAt), 'dd/MM/yyyy HH:mm')}
                      </Typography>
                    </Box>
                  )}

                  <Box>
                    <Typography variant="caption" color="textSecondary">
                      ID bài viết
                    </Typography>
                    <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                      {article?._id}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default NewsEditPage;