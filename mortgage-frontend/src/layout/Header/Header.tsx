import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Menu,
  MenuItem,
  IconButton,
  Avatar,
  Divider,
} from "@mui/material";
import logo from "@/assets/logo.png";
import { useAuth } from "@/providers//AuthProvider";

const Header: React.FC = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const navigate = useNavigate();
  const { user, isAuthenticated, logout, editProfile, resetPassword } =
    useAuth();

  const handleLogoClick = () => {
    navigate("/");
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleUserManagement = () => {
    navigate("/users");
  };

  return (
    <AppBar
      position="fixed"
      color="primary"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        px: { sm: 2, md: 5, lg: 15 },
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        {/* Left: Logo */}
        <Box
          component="img"
          src={logo}
          alt="Logo"
          sx={{ height: 80, mr: 2, cursor: "pointer" }}
          onClick={handleLogoClick}
        />

        {/* Right: User Menu */}
        {isAuthenticated && user && (
          <Box>
            <IconButton onClick={handleMenuOpen} sx={{ p: 0 }}>
              <Avatar>{user.name[0]}</Avatar>
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={open}
              onClose={handleMenuClose}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "right",
              }}
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
            >
              <Box sx={{ px: 2, py: 1 }}>
                <Typography variant="subtitle1" fontWeight="bold">
                  {user.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {user.email}
                </Typography>
              </Box>
              <Divider />
              {user.isAdmin && (
                <MenuItem onClick={handleUserManagement}>
                  User Management
                </MenuItem>
              )}
              <MenuItem onClick={editProfile}>Edit Profile</MenuItem>
              <MenuItem onClick={resetPassword}>Reset Password</MenuItem>
              <Divider />
              <MenuItem onClick={logout} sx={{ color: "red" }}>
                Log Out
              </MenuItem>
            </Menu>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;
