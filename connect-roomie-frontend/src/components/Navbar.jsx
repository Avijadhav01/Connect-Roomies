import { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Box,
  Badge,
  Menu,
  MenuItem,
  Divider,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import NotificationsIcon from "@mui/icons-material/Notifications";
import FavoriteIcon from "@mui/icons-material/Favorite";

import { useNavigate, useLocation } from "react-router-dom";

import { getOwnerRequests } from "../services/roomRequestService";

import {
  connectRequestNotifications,
  disconnectRequestNotifications,
} from "../services/notificationSocket";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const [requestCount, setRequestCount] = useState(0);
  const [anchorEl, setAnchorEl] = useState(null);

  // ================= AUTH =================

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, [location.pathname]);

  // ================= INITIAL COUNT =================

  const fetchRequestCount = async () => {
    try {
      const data = await getOwnerRequests();

      const pending = data.filter((r) => r.status === "PENDING");

      const seenIds = JSON.parse(
        localStorage.getItem("seenRequestIds") || "[]",
      );

      const unseen = pending.filter((r) => !seenIds.includes(r.id));

      setRequestCount(unseen.length);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (isLoggedIn) {
      fetchRequestCount();
    }
  }, [isLoggedIn]);

  // ================= REAL-TIME WEBSOCKET =================

  useEffect(() => {
    if (!isLoggedIn) return;

    const userId = localStorage.getItem("userId");

    if (!userId) return;

    connectRequestNotifications(userId, (notification) => {
      console.log("Room request notification:", notification);

      if (notification.type === "REQUEST_SENT") {
        setRequestCount((prev) => prev + 1);
      }

      if (
        notification.type === "REQUEST_ACCEPTED" ||
        notification.type === "REQUEST_REJECTED"
      ) {
        setRequestCount((prev) => Math.max(prev - 1, 0));
      }
    });

    return () => disconnectRequestNotifications();
  }, [isLoggedIn]);

  // ================= MENU =================

  const handleOpen = (event) => setAnchorEl(event.currentTarget);

  const handleClose = () => setAnchorEl(null);

  const handleNavigate = (path) => {
    if (location.pathname !== path) {
      navigate(path);
    }

    setMobileOpen(false);
  };

  const handleFavorites = () => navigate("/favorites");

  // ================= NAV ITEMS =================

  const navItems = isLoggedIn
    ? [
        { label: "Home", path: "/" },
        { label: "Search", path: "/search-rooms" },
        { label: "Profile", path: "/profile" },
      ]
    : [
        { label: "Login", path: "/login" },
        { label: "Sign Up", path: "/register" },
      ];

  return (
    <AppBar position="sticky" sx={{ zIndex: 1200 }}>
      <Toolbar>
        {/* LOGO */}

        <Typography
          variant="h6"
          onClick={() => handleNavigate("/")}
          sx={{
            flexGrow: 1,
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Connect Roomies
        </Typography>

        {/* DESKTOP */}

        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            gap: 1,
          }}
        >
          {navItems.map((item) => (
            <Button
              key={item.path}
              onClick={() => handleNavigate(item.path)}
              sx={{ color: "white" }}
            >
              {item.label}
            </Button>
          ))}

          {/* FAVORITES */}

          {isLoggedIn && (
            <IconButton color="inherit" onClick={handleFavorites}>
              <FavoriteIcon />
            </IconButton>
          )}

          {/* NOTIFICATIONS */}

          {isLoggedIn && (
            <>
              <IconButton color="inherit" onClick={handleOpen}>
                <Badge
                  badgeContent={requestCount}
                  color="error"
                  invisible={requestCount === 0}
                >
                  <NotificationsIcon />
                </Badge>
              </IconButton>

              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                PaperProps={{
                  sx: {
                    width: 260,
                  },
                }}
              >
                <Typography
                  sx={{
                    p: 2,
                    fontWeight: "bold",
                  }}
                >
                  Notifications
                </Typography>

                <Divider />

                <MenuItem
                  onClick={async () => {
                    handleClose();

                    try {
                      const data = await getOwnerRequests();

                      const pending = data.filter(
                        (r) => r.status === "PENDING",
                      );

                      localStorage.setItem(
                        "seenRequestIds",
                        JSON.stringify(pending.map((r) => r.id)),
                      );

                      setRequestCount(0);
                    } catch (err) {
                      console.error(err);
                    }

                    navigate("/requests");
                  }}
                >
                  {requestCount > 0
                    ? `View Requests (${requestCount})`
                    : "No Pending Requests"}
                </MenuItem>
              </Menu>
            </>
          )}
        </Box>

        {/* MOBILE */}

        <Box
          sx={{
            display: { xs: "flex", md: "none" },
            gap: 1,
          }}
        >
          {isLoggedIn && (
            <IconButton color="inherit" onClick={handleFavorites}>
              <FavoriteIcon />
            </IconButton>
          )}

          {isLoggedIn && (
            <IconButton color="inherit" onClick={handleOpen}>
              <Badge
                badgeContent={requestCount}
                color="error"
                invisible={requestCount === 0}
              >
                <NotificationsIcon />
              </Badge>
            </IconButton>
          )}
        </Box>

        {/* HAMBURGER */}

        <IconButton
          color="inherit"
          sx={{
            display: { xs: "block", md: "none" },
          }}
          onClick={() => setMobileOpen(true)}
        >
          <MenuIcon />
        </IconButton>
      </Toolbar>

      {/* DRAWER */}

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      >
        <Box sx={{ width: 250 }}>
          <List>
            {navItems.map((item) => (
              <ListItem key={item.path} disablePadding>
                <ListItemButton onClick={() => handleNavigate(item.path)}>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}

export default Navbar;
