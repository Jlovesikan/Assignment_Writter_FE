
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  Toolbar,
  Typography,
} from "@mui/material";

import { useState } from "react";
import MenuIcon from "@mui/icons-material/Menu";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  // Navigation links
  const navLinks = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Team", path: "/team" },
    { label: "Blog", path: "/blog" },
    { label: "Reviews", path: "/reviews" },
    { label: "Login", path: "/login" },
    { label: "Register", path: "/register" },
  ];

  // Desktop navigation styles
  const desktopLinkStyle = {
    color: "#581C87",
    fontSize: "0.95rem",
    fontWeight: 500,
    textTransform: "none",
    borderRadius: 0,
    px: 1.5,
    py: 1,
    position: "relative",

    "&:hover": {
      color: "#9333EA",
      bgcolor: "transparent",
    },

    "&::after": {
      content: '""',
      position: "absolute",
      bottom: 2,
      left: "50%",
      width: 0,
      height: "2px",
      bgcolor: "#9333EA",
      transform: "translateX(-50%)",
      transition: "width 0.3s ease",
    },

    "&.active::after": {
      width: "70%",
    },

    "&.active": {
      color: "#9333EA",
    },
  };

  // Mobile navigation styles
  const mobileLinkStyle = {
    color: "#581C87",
    fontSize: "1rem",
    fontWeight: 500,
    textTransform: "none",
    justifyContent: "flex-start",
    borderRadius: 0,
    px: 2,
    py: 1.5,
    borderBottom: "2px solid transparent",

    "&:hover": {
      color: "#9333EA",
      bgcolor: "transparent",
    },

    "&.active": {
      color: "#9333EA",
      borderBottom: "2px solid #9333EA",
    },
  };

  return (
    <>
    <AppBar
      position="sticky"
      sx={{
        bgcolor: "#E9D5FF",
        color: "#581C87",
        boxShadow: "none",
      }}
      >
       <Container maxWidth="lg">

    
        <Toolbar
          sx={{
           
            py: 1,
          }}
        >
          {/* Website Logo / Name */}
          <Typography
            variant="h6"
            sx={{
              color: "#581C87",
              flexGrow: 1,
              fontSize: {
                xs: "1rem",
                sm: "1.15rem",
                md: "1.25rem",
              },
              fontWeight: 600,
            }}
          >
            Assignment Writer
          </Typography>

          {/* Desktop Navigation */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              gap: 1,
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
          </Box>

          {/* Mobile Menu Icon */}
          <IconButton
            onClick={() => setMobileMenuOpen(true)}
            sx={{
              display: { xs: "flex", md: "none" },
              color: "#581C87",
            }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileMenuOpen}
        onClose={closeMobileMenu}
      >
        <Box
          sx={{
            width: 250,
            p: 3,
            display: "flex",
            flexDirection: "column",
            gap: 1,
            bgcolor: "#E9D5FF",
            minHeight: "100%",
          }}
        >
          <Typography
            sx={{
              color: "#581C87",
              fontSize: "1.15rem",
              fontWeight: 600,
              mb: 2,
            }}
          >
            Assignment Writer
          </Typography>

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
        </Box>
      </Drawer>

   
    </>
  );
};

export default Navbar;
