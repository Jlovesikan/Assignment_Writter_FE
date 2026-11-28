
import {
  Alert,
  Box,
  Button,
  Container,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getLogin } from "../../services/authService";

import { Visibility, VisibilityOff } from "@mui/icons-material";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const data = await getLogin(formData);

      if (data.token) {
        // Save authentication token
        localStorage.setItem("token", data.token);

        // Save logged-in user
        if (data.user) {
          localStorage.setItem("user", JSON.stringify(data.user));
        }

        // Notify Navbar immediately
        window.dispatchEvent(new Event("authChanged"));

        // Navigate to dashboard
        navigate("/dashboard");
      } else {
        setError(data.message || "Login failed. Please try again.");
      }
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Login failed. Please check your details."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container
      maxWidth="sm"
      sx={{
        py: 6,
      }}
    >
      <Paper
        elevation={4}
        sx={{
          p: { xs: 3, sm: 5 },
          borderRadius: 4,
          backgroundColor: "#FFFFFF",
        }}
      >
        {/* Header */}
        <Box
          sx={{
            textAlign: "center",
            mb: 4,
          }}
        >
          <Typography
            variant="h4"
            gutterBottom
            sx={{
              color: "#581C87",
              fontWeight: 700,
            }}
          >
            Welcome Back!
          </Typography>

          <Typography
            sx={{
              color: "text.secondary",
            }}
          >
            Login to your Woocurs Academy account
          </Typography>
        </Box>

        {/* Error Message */}
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {/* Login Form */}
        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Email Address"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            margin="normal"
            autoComplete="email"
            sx={{
              "& .MuiFormLabel-asterisk": {
                display: "none",
              },
            }}
          />

          <TextField
            fullWidth
            label="Password"
            name="password"
            type={showPassword ? "text" : "password"}
            value={formData.password}
            onChange={handleChange}
            required
            margin="normal"
            autoComplete="current-password"
            sx={{
              "& .MuiFormLabel-asterisk": {
                display: "none",
              },
            }}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                      edge="end"
                      aria-label="toggle password visibility"
                    >
                      {showPassword ? (
                        <VisibilityOff />
                      ) : (
                        <Visibility />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />

          {/* Login Button */}
          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={loading}
            sx={{
              mt: 3,
              py: 1.4,
              borderRadius: 2,
              backgroundColor: "#A855F7",
              fontWeight: 700,
              textTransform: "none",
              fontSize: "16px",

              "&:hover": {
                backgroundColor: "#9333EA",
              },
            }}
          >
            {loading ? "Logging in..." : "Login"}
          </Button>
        </Box>

        {/* Register Link */}
        <Typography
          sx={{
            textAlign: "center",
            mt: 3,
          }}
        >
          Don't have an account?{" "}
          <Box
            component={Link}
            to="/register"
            sx={{
              color: "#7E22CE",
              fontWeight: 600,
              textDecoration: "none",

              "&:hover": {
                textDecoration: "underline",
              },
            }}
          >
            Register
          </Box>
        </Typography>
      </Paper>
    </Container>
  );
};

export default Login;
