import { AppBar, Box, Button, Drawer, IconButton, Toolbar, Typography } from "@mui/material";
import { useState } from "react";
import MenuIcon from "@mui/icons-material/Menu";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [mobileMenuOpen,setMobileMenuOpen]=useState(false);
  
  const closeMobileMenu=()=>{
    setMobileMenuOpen(false);
  };
  return (
    <>
    <AppBar
      position="static"
      sx={{
        bgcolor: "#E9D5FF",
        color: "#581C87",
        boxShadow: "none",
      }}
    >
      <Toolbar
        sx={{
          px: {
            xs: 2,
            sm: 3,
            md: 5,
          },
          py: 1,
        }}
      >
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
          }}
        >
          Assignment Writer
        </Typography>

        <Box
          sx={{
            display: {xs:"none",md:"flex"},
            gap: {
              xs: 0.5,
              sm: 1,
            },
          }}
        >
       
          <Button
            component={Link}
            to="/"
            variant="contained"
            size="small"
            sx={{
              bgcolor: "#A855F7",
              color: "#fff",
              px: {
                xs: 1.2,
                sm: 2,
                md: 3,
              },
              py: 0.8,
              boxShadow: "none",
              borderRadius: 1,

              "&:hover": {
                bgcolor: "#9333EA",
              },
            }}
          >
            Home
          </Button>

          <Button
            component={Link}
            to="/login"
            variant="contained"
            size="small"
            sx={{
              bgcolor: "#A855F7",
              color: "#fff",
              px: {
                xs: 1.2,
                sm: 2,
                md: 3,
              },
              py: 0.8,
              boxShadow: "none",
              borderRadius: 1,

              "&:hover": {
                bgcolor: "#9333EA",
              },
            }}
          >
            Login
          </Button>

          <Button
            component={Link}
            to="/register"
            variant="contained"
            size="small"
            sx={{
              bgcolor: "#A855F7",
              color: "#fff",
              px: {
                xs: 1.2,
                sm: 2,
                md: 3,
              },
              py: 0.8,
              boxShadow: "none",
              borderRadius: 1,

              "&:hover": {
                bgcolor: "#9333EA",
              },
            }}
          >
            Register
          </Button>
        </Box>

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
    </AppBar>

    <Drawer
    anchor="right"
    open={mobileMenuOpen}
    onClose={closeMobileMenu}
  >
      <Box
        sx={{
          width: 240,
          p: 3,
          display: "flex",
          flexDirection: "column",
          gap: 1.5,
        }}
      >
        <Button
          component={Link}
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          sx={{
            color: "#581C87",
            justifyContent: "flex-start",
          }}
        >
          Home
        </Button>

        <Button
          component={Link}
          to="/login"
          onClick={() => setMobileMenuOpen(false)}
          sx={{
            color: "#581C87",
            justifyContent: "flex-start",
          }}
        >
          Login
        </Button>

        <Button
          component={Link}
          to="/register"
          onClick={() => setMobileMenuOpen(false)}
          sx={{
            color: "#581C87",
            justifyContent: "flex-start",
          }}
        >
          Register
        </Button>
      </Box>

    </Drawer>
    </>
  );
};

export default Navbar;