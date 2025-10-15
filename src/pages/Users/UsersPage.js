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
  Switch,
  FormControlLabel,
  Avatar,
  Tooltip,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  MoreVert,
  Search,
  PersonAdd,
  Block,
  CheckCircle,
  Email,
  Phone,
  AdminPanelSettings,
  Edit as EditIcon,
  Create,
} from '@mui/icons-material';
import { Helmet } from 'react-helmet-async';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';

import { useAuth } from '../../contexts/AuthContext';
// import { adminService } from '../../services/adminService';

// Mock data for demo purposes
const mockUsers = {
  users: [
    {
      _id: '1',
      username: 'admin',
      email: 'admin@visecure.com',
      fullName: 'Administrator ViSecure',
      role: 'Admin',
      isActive: true,
      createdAt: new Date('2024-01-01'),
      lastLogin: new Date(),
      avatar: null,
    },
    {
      _id: '2',
      username: 'editor1',
      email: 'editor@visecure.com',
      fullName: 'Nguyễn Văn Editor',
      role: 'Editor',
      isActive: true,
      createdAt: new Date('2024-02-15'),
      lastLogin: new Date(Date.now() - 3600000),
      avatar: null,
    },
    {
      _id: '3',
      username: 'author1',
      email: 'author@visecure.com',
      fullName: 'Trần Thị Author',
      role: 'Author',
      isActive: true,
      createdAt: new Date('2024-03-10'),
      lastLogin: new Date(Date.now() - 86400000),
      avatar: null,
    },
    {
      _id: '4',
      username: 'author2',
      email: 'author2@visecure.com',
      fullName: 'Lê Văn Inactive',
      role: 'Author',
      isActive: false,
      createdAt: new Date('2024-01-20'),
      lastLogin: new Date(Date.now() - 604800000),
      avatar: null,
    },
  ],
  total: 8,
  page: 1,
  totalPages: 1,
};

const UsersPage = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    fullName: '',
    role: 'Author',
    password: '',
    confirmPassword: '',
  });
  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    loadUsers();
  }, [page, rowsPerPage, searchTerm, roleFilter, statusFilter]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError(null);

      // For now, use mock data since MongoDB might not be connected
      // In production, uncomment this:
      // const data = await adminService.getUsers({
      //   page: page + 1,
      //   limit: rowsPerPage,
      //   search: searchTerm,
      //   role: roleFilter,
      //   status: statusFilter,
      // });
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      setUsers(mockUsers.users);
      setTotalCount(mockUsers.total);
    } catch (error) {
      console.error('Error loading users:', error);
      setError('Không thể tải danh sách người dùng');
      setUsers(mockUsers.users);
      setTotalCount(mockUsers.total);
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

  const handleMenuClick = (event, user) => {
    setAnchorEl(event.currentTarget);
    setSelectedUser(user);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedUser(null);
  };

  const handleToggleStatus = async (userId, currentStatus) => {
    try {
      // await adminService.updateUserStatus(userId, !currentStatus);
      loadUsers();
    } catch (error) {
      console.error('Error updating user status:', error);
      setError('Không thể cập nhật trạng thái người dùng');
    }
    handleMenuClose();
  };

  const handleDelete = () => {
    setDeleteDialogOpen(true);
    handleMenuClose();
  };

  const confirmDelete = async () => {
    try {
      // await adminService.deleteUser(selectedUser._id);
      setDeleteDialogOpen(false);
      setSelectedUser(null);
      loadUsers();
    } catch (error) {
      console.error('Error deleting user:', error);
      setError('Không thể xóa người dùng');
    }
  };

  const handleCreateUser = () => {
    setCreateDialogOpen(true);
    setFormData({
      username: '',
      email: '',
      fullName: '',
      role: 'Author',
      password: '',
      confirmPassword: '',
    });
    setFormErrors({});
  };

  const validateForm = () => {
    const errors = {};
    
    if (!formData.username?.trim()) {
      errors.username = 'Tên đăng nhập là bắt buộc';
    }
    
    if (!formData.email?.trim()) {
      errors.email = 'Email là bắt buộc';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Email không hợp lệ';
    }
    
    if (!formData.fullName?.trim()) {
      errors.fullName = 'Họ và tên là bắt buộc';
    }
    
    if (!formData.password) {
      errors.password = 'Mật khẩu là bắt buộc';
    } else if (formData.password.length < 6) {
      errors.password = 'Mật khẩu phải có ít nhất 6 ký tự';
    }
    
    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Xác nhận mật khẩu không khớp';
    }

    return errors;
  };

  const handleSubmitCreate = async () => {
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    try {
      // await adminService.createUser({
      //   username: formData.username,
      //   email: formData.email,
      //   fullName: formData.fullName,
      //   role: formData.role,
      //   password: formData.password,
      // });
      
      setCreateDialogOpen(false);
      loadUsers();
    } catch (error) {
      console.error('Error creating user:', error);
      setError('Không thể tạo người dùng mới');
    }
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

  const canManageUser = (user) => {
    if (currentUser?.role !== 'Admin') return false;
    if (user?._id === currentUser?._id) return false; // Can't manage self
    return true;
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

  // Only show if user is Admin
  if (currentUser?.role !== 'Admin') {
    return (
      <>
        <Helmet>
          <title>Quản lý người dùng - ViSecure Admin</title>
        </Helmet>
        <Alert severity="error">
          Bạn không có quyền truy cập trang này.
        </Alert>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Quản lý người dùng - ViSecure Admin</title>
      </Helmet>

      <Box sx={{ flexGrow: 1 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
              Quản lý người dùng
            </Typography>
            <Typography variant="body1" color="textSecondary">
              Quản lý tài khoản và phân quyền người dùng hệ thống
            </Typography>
          </Box>
          
          <Button
            variant="contained"
            startIcon={<PersonAdd />}
            onClick={handleCreateUser}
            sx={{ ml: 2 }}
          >
            Thêm người dùng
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
              placeholder="Tìm kiếm người dùng..."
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
              <InputLabel>Vai trò</InputLabel>
              <Select
                value={roleFilter}
                label="Vai trò"
                onChange={(e) => setRoleFilter(e.target.value)}
              >
                <MenuItem value="">Tất cả</MenuItem>
                <MenuItem value="Admin">Quản trị viên</MenuItem>
                <MenuItem value="Editor">Biên tập viên</MenuItem>
                <MenuItem value="Author">Tác giả</MenuItem>
              </Select>
            </FormControl>

            <FormControl sx={{ minWidth: 150 }}>
              <InputLabel>Trạng thái</InputLabel>
              <Select
                value={statusFilter}
                label="Trạng thái"
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <MenuItem value="">Tất cả</MenuItem>
                <MenuItem value="active">Đang hoạt động</MenuItem>
                <MenuItem value="inactive">Đã vô hiệu hóa</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Paper>

        {/* Users Table */}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Người dùng</TableCell>
                <TableCell>Vai trò</TableCell>
                <TableCell>Trạng thái</TableCell>
                <TableCell>Ngày tạo</TableCell>
                <TableCell>Đăng nhập cuối</TableCell>
                <TableCell align="right">Thao tác</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                // Loading skeletons
                [...Array(rowsPerPage)].map((_, index) => (
                  <TableRow key={index}>
                    <TableCell><Skeleton width="80%" /></TableCell>
                    <TableCell><Skeleton width={80} /></TableCell>
                    <TableCell><Skeleton width={100} /></TableCell>
                    <TableCell><Skeleton width={120} /></TableCell>
                    <TableCell><Skeleton width={120} /></TableCell>
                    <TableCell><Skeleton width={50} /></TableCell>
                  </TableRow>
                ))
              ) : users.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                    <Typography color="textSecondary">
                      Không tìm thấy người dùng nào
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                users.map((user) => (
                  <TableRow key={user._id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Avatar 
                          src={user.avatar} 
                          sx={{ bgcolor: 'primary.main' }}
                        >
                          {getInitials(user.fullName)}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 500 }}>
                            {user.fullName}
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            @{user.username}
                          </Typography>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                            <Email sx={{ fontSize: 12, color: 'text.secondary' }} />
                            <Typography variant="caption" color="textSecondary">
                              {user.email}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </TableCell>
                    
                    <TableCell>
                      <Chip
                        label={getRoleText(user.role)}
                        size="small"
                        color={getRoleColor(user.role)}
                        icon={(user.role === 'Admin' || user.role === 'admin') ? <AdminPanelSettings /> : 
                              (user.role === 'Editor' || user.role === 'editor') ? <EditIcon /> : <Create />}
                      />
                    </TableCell>
                    
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {user.isActive ? (
                          <>
                            <CheckCircle sx={{ fontSize: 16, color: 'success.main' }} />
                            <Typography variant="body2" color="success.main">
                              Hoạt động
                            </Typography>
                          </>
                        ) : (
                          <>
                            <Block sx={{ fontSize: 16, color: 'error.main' }} />
                            <Typography variant="body2" color="error.main">
                              Vô hiệu hóa
                            </Typography>
                          </>
                        )}
                      </Box>
                    </TableCell>
                    
                    <TableCell>
                      <Typography variant="body2">
                        {format(new Date(user.createdAt), 'dd/MM/yyyy', { locale: vi })}
                      </Typography>
                    </TableCell>
                    
                    <TableCell>
                      {user.lastLogin ? (
                        <Typography variant="body2">
                          {format(new Date(user.lastLogin), 'dd/MM/yyyy HH:mm', { locale: vi })}
                        </Typography>
                      ) : (
                        <Typography variant="body2" color="textSecondary">
                          Chưa đăng nhập
                        </Typography>
                      )}
                    </TableCell>
                    
                    <TableCell align="right">
                      <IconButton
                        onClick={(e) => handleMenuClick(e, user)}
                        disabled={!canManageUser(user)}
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
          <MenuItem onClick={() => handleToggleStatus(selectedUser?._id, selectedUser?.isActive)}>
            {selectedUser?.isActive ? (
              <>
                <Block sx={{ mr: 1 }} /> Vô hiệu hóa
              </>
            ) : (
              <>
                <CheckCircle sx={{ mr: 1 }} /> Kích hoạt
              </>
            )}
          </MenuItem>
          
          <MenuItem onClick={handleDelete} sx={{ color: 'error.main' }}>
            <Delete sx={{ mr: 1 }} /> Xóa
          </MenuItem>
        </Menu>

        {/* Delete Dialog */}
        <Dialog
          open={deleteDialogOpen}
          onClose={() => setDeleteDialogOpen(false)}
        >
          <DialogTitle>Xác nhận xóa</DialogTitle>
          <DialogContent>
            <Typography>
              Bạn có chắc chắn muốn xóa người dùng "{selectedUser?.fullName}"?
            </Typography>
            <Typography variant="body2" color="error" sx={{ mt: 1 }}>
              Hành động này không thể hoàn tác và sẽ xóa tất cả dữ liệu liên quan.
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

        {/* Create User Dialog */}
        <Dialog
          open={createDialogOpen}
          onClose={() => setCreateDialogOpen(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>Thêm người dùng mới</DialogTitle>
          <DialogContent>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
              <TextField
                label="Tên đăng nhập"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                error={!!formErrors.username}
                helperText={formErrors.username}
                fullWidth
              />
              
              <TextField
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                error={!!formErrors.email}
                helperText={formErrors.email}
                fullWidth
              />
              
              <TextField
                label="Họ và tên"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                error={!!formErrors.fullName}
                helperText={formErrors.fullName}
                fullWidth
              />
              
              <FormControl fullWidth>
                <InputLabel>Vai trò</InputLabel>
                <Select
                  value={formData.role}
                  label="Vai trò"
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                >
                  <MenuItem value="Author">Tác giả</MenuItem>
                  <MenuItem value="Editor">Biên tập viên</MenuItem>
                  <MenuItem value="Admin">Quản trị viên</MenuItem>
                </Select>
              </FormControl>
              
              <TextField
                label="Mật khẩu"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                error={!!formErrors.password}
                helperText={formErrors.password}
                fullWidth
              />
              
              <TextField
                label="Xác nhận mật khẩu"
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                error={!!formErrors.confirmPassword}
                helperText={formErrors.confirmPassword}
                fullWidth
              />
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setCreateDialogOpen(false)}>
              Hủy
            </Button>
            <Button onClick={handleSubmitCreate} variant="contained">
              Tạo người dùng
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </>
  );
};

export default UsersPage;