
import { useEffect, useState } from "react";

import {
  AppBar,
  Avatar,
  Box,
  Button,
  Chip,
  Container,
  Divider,
  Drawer,
  IconButton,
  ListItemIcon,
  Menu,
  MenuItem,
  Toolbar,
  Tooltip,
  Typography,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import PersonIcon from "@mui/icons-material/Person";
import DashboardIcon from "@mui/icons-material/Dashboard";
import LogoutIcon from "@mui/icons-material/Logout";

import { NavLink, useNavigate } from "react-router-dom";

const PRIMARY = "#581C87";
const BUTTON = "#9333EA";
const LIGHT_BG = "#E9D5FF";

const API_ORIGIN = "http://localhost:5000";

const getImageUrl = (image) => {
  if (!image) return "";

  // Already a complete URL
  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  // Convert Windows path separators
  const cleanPath = image.replace(/\\/g, "/").replace(/^\.?\//, "");

  return `${API_ORIGIN}/${cleanPath}`;
};

const Navbar = () => {
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [user, setUser] = useState(null);

  const menuOpen = Boolean(anchorEl);

  // Load logged-in user
  useEffect(() => {
    const loadUser = () => {
      try {
        const storedUser = localStorage.getItem("user");
        const token = localStorage.getItem("token");

        if (storedUser && token) {
          setUser(JSON.parse(storedUser));
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error("Unable to load user:", error);
        setUser(null);
      }
    };

    loadUser();

    window.addEventListener("authChanged", loadUser);
    window.addEventListener("storage", loadUser);

    return () => {
      window.removeEventListener("authChanged", loadUser);
      window.removeEventListener("storage", loadUser);
    };
  }, []);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const handleAvatarClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setAnchorEl(null);
    setMobileMenuOpen(false);

    window.dispatchEvent(new Event("authChanged"));

    navigate("/login");
  };

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Team", path: "/team" },
    { label: "Blog", path: "/blog" },
    { label: "Contact Us", path: "/contactUs" },
  ];

  // Desktop navigation styles
  const desktopLinkStyle = {
    color: PRIMARY,
    fontSize: "0.92rem",
    fontWeight: 600,
    textTransform: "none",
    borderRadius: 2,
    px: 1.5,
    py: 1,
    position: "relative",
    transition: "all 0.25s ease",

    "&:hover": {
      color: BUTTON,
      backgroundColor: "rgba(147, 51, 234, 0.07)",
    },

    "&::after": {
      content: '""',
      position: "absolute",
      bottom: 3,
      left: "50%",
      width: 0,
      height: "2px",
      backgroundColor: BUTTON,
      transform: "translateX(-50%)",
      transition: "width 0.25s ease",
    },

    "&.active": {
      color: BUTTON,
    },

    "&.active::after": {
      width: "55%",
    },
  };

  // Mobile navigation styles
  const mobileLinkStyle = {
    color: PRIMARY,
    fontSize: "0.98rem",
    fontWeight: 600,
    textTransform: "none",
    justifyContent: "flex-start",
    borderRadius: 2,
    px: 2,
    py: 1.5,

    "&:hover": {
      color: BUTTON,
      backgroundColor: "rgba(147, 51, 234, 0.08)",
    },

    "&.active": {
      color: BUTTON,
      backgroundColor: "rgba(147, 51, 234, 0.10)",
    },
  };

  const userName = user?.name || user?.fullName || "User";

  const userEmail = user?.email || "";

const userImage = getImageUrl(
  user?.profileImage || user?.avatar || user?.image || ""
);

  const userRole = (
    user?.role ||
    user?.userRole ||
    user?.accountType ||
    "student"
  ).toString();

  const displayRole =
    userRole.charAt(0).toUpperCase() +
    userRole.slice(1).toLowerCase();

  return (
    <>
      {/* Main Navbar */}
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: "rgba(233, 213, 255, 0.96)",
          color: PRIMARY,
          borderBottom: "1px solid rgba(88, 28, 135, 0.08)",
          backdropFilter: "blur(12px)",
        }}
      >
        <Container maxWidth="lg">
          <Toolbar
            disableGutters
            sx={{
              minHeight: { xs: 68, md: 78 },
              gap: 2,
            }}
          >
            {/* Logo */}
            <Box
              onClick={() => navigate("/")}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.2,
                flexGrow: 1,
                cursor: "pointer",
                minWidth: 0,
              }}
            >
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: 2.5,
                  background:
                    "linear-gradient(135deg, #A855F7, #6B21A8)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontWeight: 800,
                  fontSize: "1.3rem",
                  boxShadow:
                    "0 4px 12px rgba(88, 28, 135, 0.20)",
                  flexShrink: 0,
                }}
              >
                A
              </Box>

              <Box>
                <Typography
                  sx={{
                    fontSize: { xs: "1.1rem", sm: "1.3rem" },
                    fontWeight: 800,
                    color: PRIMARY,
                    letterSpacing: "-0.5px",
                    lineHeight: 1.2,
                    whiteSpace: "nowrap",
                  }}
                >
                  Assignment Writer
                </Typography>

                <Typography
                  sx={{
                    fontSize: "0.65rem",
                    color: "#806B91",
                    fontWeight: 600,
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                  }}
                >
                  Your Academic Partner
                </Typography>
              </Box>
            </Box>

            {/* Desktop Navigation */}
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                gap: 0.5,
              }}
            >
              {navLinks.map((item) => (
                <Button
                  key={item.path}
                  component={NavLink}
                  to={item.path}
                  end={item.path === "/"}
                  sx={desktopLinkStyle}
                >
                  {item.label}
                </Button>
              ))}

              {user && (
                <Button
                  component={NavLink}
                  to="/dashboard"
                  sx={desktopLinkStyle}
                >
                  Dashboard
                </Button>
              )}
            </Box>

            {/* Desktop Login / Register / Avatar */}
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                ml: 1.5,
                gap: 1,
              }}
            >
              {!user ? (
                <>
                  <Button
                    component={NavLink}
                    to="/login"
                    sx={{
                      color: PRIMARY,
                      fontWeight: 700,
                      textTransform: "none",
                      px: 2,
                      borderRadius: 2,
                    }}
                  >
                    Login
                  </Button>

                  <Button
                    component={NavLink}
                    to="/register"
                    variant="contained"
                    sx={{
                      bgcolor: BUTTON,
                      color: "#fff",
                      fontWeight: 700,
                      textTransform: "none",
                      px: 2.5,
                      py: 1,
                      borderRadius: 2,
                      boxShadow:
                        "0 4px 12px rgba(147, 51, 234, 0.20)",

                      "&:hover": {
                        bgcolor: PRIMARY,
                      },
                    }}
                  >
                    Register
                  </Button>
                </>
              ) : (
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <Chip
                    label={displayRole}
                    size="small"
                    sx={{
                      bgcolor: "#F3E8FF",
                      color: PRIMARY,
                      fontWeight: 700,
                      border: "1px solid #D8B4FE",
                      borderRadius: 2,
                    }}
                  />

                  <Tooltip title="Account menu">
                    <IconButton
                      onClick={handleAvatarClick}
                      sx={{
                        p: 0.5,
                        border: "2px solid #A855F7",
                        "&:hover": {
                          backgroundColor:
                            "rgba(147, 51, 234, 0.10)",
                        },
                      }}
                    >
                      <Avatar
                        src={userImage}
                        alt="User Avatar"
                        sx={{
                          width: 39,
                          height: 39,
                          bgcolor: BUTTON,
                          fontWeight: 700,
                        }}
                      >
                        {!userImage && <PersonIcon />}
                      </Avatar>
                    </IconButton>
                  </Tooltip>
                </Box>
              )}
            </Box>

            {/* Mobile Menu Button */}
            <IconButton
              onClick={() => setMobileMenuOpen(true)}
              sx={{
                display: { xs: "flex", md: "none" },
                color: PRIMARY,
                bgcolor: "rgba(147, 51, 234, 0.08)",
                borderRadius: 2,
                "&:hover": {
                  bgcolor: "rgba(147, 51, 234, 0.16)",
                },
              }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Desktop Avatar Dropdown */}
      <Menu
        anchorEl={anchorEl}
        open={menuOpen}
        onClose={handleMenuClose}
        slotProps={{
          paper: {
            sx: {
              mt: 1.5,
              minWidth: 230,
              borderRadius: 3,
              border: "1px solid #E9D5FF",
              boxShadow:
                "0 10px 35px rgba(88, 28, 135, 0.13)",
              overflow: "hidden",
            },
          },
        }}
      >
        <Box sx={{ px: 2, py: 1.8 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Avatar
              src={userImage}
              sx={{
                width: 38,
                height: 38,
                bgcolor: BUTTON,
              }}
            >
              {!userImage && <PersonIcon />}
            </Avatar>

            <Box>
              <Typography
                sx={{
                  fontWeight: 700,
                  color: PRIMARY,
                }}
              >
                {userName}
              </Typography>

              <Typography
                sx={{
                  fontSize: "0.75rem",
                  color: "#806B91",
                  wordBreak: "break-word",
                }}
              >
                {userEmail}
              </Typography>
            </Box>
          </Box>
        </Box>

        <Divider sx={{ borderColor: "#F0E4FA" }} />

        <MenuItem
          onClick={() => {
            handleMenuClose();
            navigate("/profile");
          }}
          sx={{ py: 1.3, color: PRIMARY }}
        >
          <ListItemIcon>
            <PersonIcon sx={{ color: BUTTON }} />
          </ListItemIcon>
          My Profile
        </MenuItem>

        <MenuItem
          onClick={() => {
            handleMenuClose();
            navigate("/dashboard");
          }}
          sx={{ py: 1.3, color: PRIMARY }}
        >
          <ListItemIcon>
            <DashboardIcon sx={{ color: BUTTON }} />
          </ListItemIcon>
          Dashboard
        </MenuItem>

        <Divider sx={{ borderColor: "#F0E4FA" }} />

        <MenuItem
          onClick={handleLogout}
          sx={{
            py: 1.3,
            color: "#DC2626",
            fontWeight: 600,
          }}
        >
          <ListItemIcon>
            <LogoutIcon sx={{ color: "#DC2626" }} />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileMenuOpen}
        onClose={closeMobileMenu}
        slotProps={{
          paper: {
            sx: {
              width: { xs: 290, sm: 320 },
              bgcolor: "#FBF8FF",
            },
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            minHeight: "100%",
            p: 2.5,
          }}
        >
          {/* Drawer Header */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 3,
            }}
          >
            <Typography
              sx={{
                color: PRIMARY,
                fontSize: "1.15rem",
                fontWeight: 800,
              }}
            >
              Assignment Writer
            </Typography>

            <IconButton
              onClick={closeMobileMenu}
              sx={{ color: PRIMARY }}
            >
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Mobile User Details */}
          {user && (
            <>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  p: 2,
                  mb: 2,
                  borderRadius: 3,
                  bgcolor: LIGHT_BG,
                }}
              >
                <Avatar
                  src={userImage}
                  sx={{
                    width: 46,
                    height: 46,
                    bgcolor: BUTTON,
                  }}
                >
                  {!userImage && <PersonIcon />}
                </Avatar>

                <Chip
                  label={displayRole}
                  size="small"
                  sx={{
                    bgcolor: "#FFFFFF",
                    color: PRIMARY,
                    fontWeight: 700,
                    border: "1px solid #D8B4FE",
                  }}
                />
              </Box>

              <Button
                component={NavLink}
                to="/profile"
                onClick={closeMobileMenu}
                startIcon={<PersonIcon />}
                sx={mobileLinkStyle}
              >
                My Profile
              </Button>

              <Button
                component={NavLink}
                to="/dashboard"
                onClick={closeMobileMenu}
                startIcon={<DashboardIcon />}
                sx={mobileLinkStyle}
              >
                Dashboard
              </Button>

              <Divider
                sx={{ my: 2, borderColor: "#E9D5FF" }}
              />
            </>
          )}

          {/* Mobile Navigation */}
          {navLinks.map((item) => (
            <Button
              key={item.path}
              component={NavLink}
              to={item.path}
              end={item.path === "/"}
              onClick={closeMobileMenu}
              sx={mobileLinkStyle}
            >
              {item.label}
            </Button>
          ))}

          {/* Mobile Login / Register */}
          {!user ? (
            <Box
              sx={{
                mt: 2,
                display: "flex",
                flexDirection: "column",
                gap: 1.5,
              }}
            >
              <Button
                component={NavLink}
                to="/login"
                onClick={closeMobileMenu}
                variant="outlined"
                sx={{
                  borderColor: BUTTON,
                  color: PRIMARY,
                  fontWeight: 700,
                  textTransform: "none",
                  py: 1.2,
                  borderRadius: 2,
                }}
              >
                Login
              </Button>

              <Button
                component={NavLink}
                to="/register"
                onClick={closeMobileMenu}
                variant="contained"
                sx={{
                  bgcolor: BUTTON,
                  fontWeight: 700,
                  textTransform: "none",
                  py: 1.2,
                  borderRadius: 2,
                  "&:hover": {
                    bgcolor: PRIMARY,
                  },
                }}
              >
                Register
              </Button>
            </Box>
          ) : (
            <Box sx={{ mt: "auto", pt: 3 }}>
              <Button
                fullWidth
                onClick={handleLogout}
                startIcon={<LogoutIcon />}
                sx={{
                  color: "#DC2626",
                  bgcolor: "#FEF2F2",
                  fontWeight: 700,
                  textTransform: "none",
                  py: 1.3,
                  borderRadius: 2,
                  "&:hover": {
                    bgcolor: "#FEE2E2",
                  },
                }}
              >
                Logout
              </Button>
            </Box>
          )}
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;
