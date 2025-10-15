import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Avatar,
  TextField,
  Button,
  Grid,
  Card,
  CardContent,
  Divider,
  Alert,
  Switch,
  FormControlLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Chip,
} from '@mui/material';
import {
  Edit,
  Camera,
  Lock,
  Notifications,
  Security,
  Language,
  History,
  Key,
  Delete,
  Visibility,
} from '@mui/icons-material';
import { Helmet } from 'react-helmet-async';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';

import { useAuth } from '../../contexts/AuthContext';

const ProfilePage = () => {
  const { user, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [changePasswordOpen, setChangePasswordOpen] = useState(false);
  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    bio: user?.bio || '',
    phone: user?.phone || '',
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    twoFactorAuth: false,
    activityEmails: true,
    newsletterSubscription: true,
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Mock activity data
  const recentActivity = [
    {
      id: 1,
      action: 'Đăng nhập từ Chrome trên Windows',
      timestamp: new Date(),
      ip: '192.168.1.1',
      location: 'Ho Chi Minh City, VN',
    },
    {
      id: 2,
      action: 'Cập nhật thông tin cá nhân',
      timestamp: new Date(Date.now() - 3600000),
      ip: '192.168.1.1',
      location: 'Ho Chi Minh City, VN',
    },
    {
      id: 3,
      action: 'Thay đổi mật khẩu',
      timestamp: new Date(Date.now() - 86400000),
      ip: '192.168.1.1',
      location: 'Ho Chi Minh City, VN',
    },
  ];

  const handleSave = async () => {
    try {
      setError('');
      setSuccess('');

      // Validate form
      if (!formData.fullName?.trim()) {
        setError('Họ và tên không được để trống');
        return;
      }

      if (!formData.email?.trim()) {
        setError('Email không được để trống');
        return;
      }

      // Update profile
      await updateProfile(formData);
      setSuccess('Cập nhật thông tin thành công');
      setEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
      setError('Không thể cập nhật thông tin');
    }
  };

  const handleChangePassword = async () => {
    try {
      setError('');
      setSuccess('');

      // Validate passwords
      if (!passwordData.currentPassword) {
        setError('Vui lòng nhập mật khẩu hiện tại');
        return;
      }

      if (!passwordData.newPassword) {
        setError('Vui lòng nhập mật khẩu mới');
        return;
      }

      if (passwordData.newPassword.length < 6) {
        setError('Mật khẩu mới phải có ít nhất 6 ký tự');
        return;
      }

      if (passwordData.newPassword !== passwordData.confirmPassword) {
        setError('Xác nhận mật khẩu không khớp');
        return;
      }

      // Change password (mock)
      // await authService.changePassword(passwordData);
      
      setSuccess('Đổi mật khẩu thành công');
      setChangePasswordOpen(false);
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
    } catch (error) {
      console.error('Error changing password:', error);
      setError('Không thể đổi mật khẩu');
    }
  };

  const handleSettingChange = (setting) => (event) => {
    setSettings(prev => ({
      ...prev,
      [setting]: event.target.checked,
    }));
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'Admin':
        return 'error';
      case 'Editor':
        return 'warning';
      case 'Author':
        return 'info';
      default:
        return 'default';
    }
  };

  const getRoleText = (role) => {
    switch (role) {
      case 'Admin':
        return 'Quản trị viên';
      case 'Editor':
        return 'Biên tập viên';
      case 'Author':
        return 'Tác giả';
      default:
        return role;
    }
  };

  const getInitials = (name) => {
    if (!name) return '?';
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <>
      <Helmet>
        <title>Thông tin cá nhân - ViSecure Admin</title>
      </Helmet>

      <Box sx={{ flexGrow: 1 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, mb: 3 }}>
          Thông tin cá nhân
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {success}
          </Alert>
        )}

        <Grid container spacing={3}>
          {/* Profile Information */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Thông tin cơ bản
                </Typography>
                {!editing ? (
                  <Button
                    startIcon={<Edit />}
                    onClick={() => setEditing(true)}
                  >
                    Chỉnh sửa
                  </Button>
                ) : (
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button
                      onClick={() => {
                        setEditing(false);
                        setFormData({
                          fullName: user?.fullName || '',
                          email: user?.email || '',
                          bio: user?.bio || '',
                          phone: user?.phone || '',
                        });
                        setError('');
                      }}
                    >
                      Hủy
                    </Button>
                    <Button
                      variant="contained"
                      onClick={handleSave}
                    >
                      Lưu
                    </Button>
                  </Box>
                )}
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                <Box sx={{ position: 'relative' }}>
                  <Avatar
                    src={user?.avatar}
                    sx={{ 
                      width: 100, 
                      height: 100, 
                      bgcolor: 'primary.main',
                      fontSize: '2rem',
                    }}
                  >
                    {getInitials(user?.fullName)}
                  </Avatar>
                  {editing && (
                    <IconButton
                      sx={{
                        position: 'absolute',
                        bottom: 0,
                        right: 0,
                        bgcolor: 'background.paper',
                        border: 2,
                        borderColor: 'divider',
                        '&:hover': {
                          bgcolor: 'background.paper',
                        },
                      }}
                      size="small"
                    >
                      <Camera fontSize="small" />
                    </IconButton>
                  )}
                </Box>
                <Box sx={{ ml: 3 }}>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    {user?.fullName}
                  </Typography>
                  <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
                    @{user?.username}
                  </Typography>
                  <Chip
                    label={getRoleText(user?.role)}
                    size="small"
                    color={getRoleColor(user?.role)}
                  />
                </Box>
              </Box>

              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Họ và tên"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    fullWidth
                    disabled={!editing}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    fullWidth
                    disabled={!editing}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Số điện thoại"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    fullWidth
                    disabled={!editing}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Tên đăng nhập"
                    value={user?.username || ''}
                    fullWidth
                    disabled
                    helperText="Không thể thay đổi tên đăng nhập"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    label="Tiểu sử"
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    fullWidth
                    multiline
                    rows={3}
                    disabled={!editing}
                  />
                </Grid>
              </Grid>
            </Paper>

            {/* Security Settings */}
            <Paper sx={{ p: 3, mt: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Bảo mật
              </Typography>

              <List>
                <ListItem>
                  <Security sx={{ mr: 2, color: 'text.secondary' }} />
                  <ListItemText
                    primary="Mật khẩu"
                    secondary="Thay đổi mật khẩu đăng nhập của bạn"
                  />
                  <ListItemSecondaryAction>
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<Lock />}
                      onClick={() => setChangePasswordOpen(true)}
                    >
                      Đổi mật khẩu
                    </Button>
                  </ListItemSecondaryAction>
                </ListItem>

                <Divider />

                <ListItem>
                  <Key sx={{ mr: 2, color: 'text.secondary' }} />
                  <ListItemText
                    primary="Xác thực hai yếu tố (2FA)"
                    secondary="Tăng cường bảo mật tài khoản với xác thực hai yếu tố"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={settings.twoFactorAuth}
                      onChange={handleSettingChange('twoFactorAuth')}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
              </List>
            </Paper>

            {/* Notification Settings */}
            <Paper sx={{ p: 3, mt: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Thông báo
              </Typography>

              <List>
                <ListItem>
                  <ListItemText
                    primary="Email thông báo"
                    secondary="Nhận thông báo qua email về hoạt động của bạn"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={settings.emailNotifications}
                      onChange={handleSettingChange('emailNotifications')}
                    />
                  </ListItemSecondaryAction>
                </ListItem>

                <ListItem>
                  <ListItemText
                    primary="Thông báo đẩy"
                    secondary="Nhận thông báo đẩy trên trình duyệt"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={settings.pushNotifications}
                      onChange={handleSettingChange('pushNotifications')}
                    />
                  </ListItemSecondaryAction>
                </ListItem>

                <ListItem>
                  <ListItemText
                    primary="Email hoạt động"
                    secondary="Nhận email khi có hoạt động đăng nhập bất thường"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={settings.activityEmails}
                      onChange={handleSettingChange('activityEmails')}
                    />
                  </ListItemSecondaryAction>
                </ListItem>

                <ListItem>
                  <ListItemText
                    primary="Đăng ký nhận tin"
                    secondary="Nhận bản tin và cập nhật từ ViSecure"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={settings.newsletterSubscription}
                      onChange={handleSettingChange('newsletterSubscription')}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
              </List>
            </Paper>
          </Grid>

          {/* Recent Activity */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Hoạt động gần đây
              </Typography>

              <List>
                {recentActivity.map((activity, index) => (
                  <ListItem key={activity.id} divider={index < recentActivity.length - 1}>
                    <ListItemText
                      primary={
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {activity.action}
                        </Typography>
                      }
                      secondary={
                        <Box>
                          <Typography variant="caption" color="textSecondary">
                            {format(activity.timestamp, 'HH:mm dd/MM/yyyy', { locale: vi })}
                          </Typography>
                          <Typography variant="caption" color="textSecondary" display="block">
                            {activity.location} • {activity.ip}
                          </Typography>
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>

              <Button
                fullWidth
                variant="outlined"
                startIcon={<History />}
                sx={{ mt: 2 }}
              >
                Xem tất cả hoạt động
              </Button>
            </Paper>

            {/* Account Statistics */}
            <Paper sx={{ p: 3, mt: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Thống kê tài khoản
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Card variant="outlined">
                    <CardContent sx={{ textAlign: 'center', py: 2 }}>
                      <Typography variant="h6" color="primary.main" sx={{ fontWeight: 600 }}>
                        {user?.role === 'Author' ? '12' : user?.role === 'Editor' ? '45' : '156'}
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        Tin tức
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={6}>
                  <Card variant="outlined">
                    <CardContent sx={{ textAlign: 'center', py: 2 }}>
                      <Typography variant="h6" color="success.main" sx={{ fontWeight: 600 }}>
                        {user?.createdAt ? format(new Date(user.createdAt), 'MM/yyyy') : '01/2024'}
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        Tham gia
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
        </Grid>

        {/* Change Password Dialog */}
        <Dialog
          open={changePasswordOpen}
          onClose={() => setChangePasswordOpen(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>Đổi mật khẩu</DialogTitle>
          <DialogContent>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
              <TextField
                label="Mật khẩu hiện tại"
                type="password"
                value={passwordData.currentPassword}
                onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                fullWidth
              />
              <TextField
                label="Mật khẩu mới"
                type="password"
                value={passwordData.newPassword}
                onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                fullWidth
              />
              <TextField
                label="Xác nhận mật khẩu mới"
                type="password"
                value={passwordData.confirmPassword}
                onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                fullWidth
              />
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setChangePasswordOpen(false)}>
              Hủy
            </Button>
            <Button onClick={handleChangePassword} variant="contained">
              Đổi mật khẩu
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </>
  );
};

export default ProfilePage;