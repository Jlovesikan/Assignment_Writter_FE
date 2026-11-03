
import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { Link, useLocation, useNavigate } from "react-router-dom";
import api from "../../services/api";

const VerifyOTP = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email || "";
  const activationToken = location.state?.activationToken || "";

  console.log("OTP page token:", activationToken);

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!activationToken) {
      setError("Verification session missing. Please register again.");
      return;
    }

    if (!/^\d{6}$/.test(otp)) {
      setError("Please enter the 6-digit OTP.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/user/verify", {
        activationToken,
        otp: Number(otp),
      });

      const message = response.data.message || "";

      if (
        response.status === 200 &&
        message === "User Registration Is Success..."
      ) {
        setSuccess(message);

        setTimeout(() => {
          navigate("/login", { replace: true });
        }, 1000);
      } else {
        setError(message || "OTP verification failed.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "OTP verification failed or expired. Please register again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      component="section"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        py: 5,
        px: 2,
        bgcolor: "#FAF7FF",
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 5 },
            borderRadius: 3,
            border: "1px solid #E9D5FF",
            boxShadow: "0 12px 35px rgba(88, 28, 135, 0.08)",
          }}
        >
          <Box textAlign="center" mb={4}>
            <Typography
              component="h1"
              sx={{
                color: "#581C87",
                fontWeight: 800,
                fontSize: { xs: "1.8rem", sm: "2.2rem" },
                mb: 1,
              }}
            >
              Verify Your Email
            </Typography>

            <Typography color="text.secondary">
              Enter the 6-digit OTP sent to your email.
            </Typography>

            {email && (
              <Typography
                sx={{ mt: 1, color: "#7E22CE", fontWeight: 600 }}
              >
                {email}
              </Typography>
            )}
          </Box>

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

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              required
              label="Enter OTP"
              value={otp}
              onChange={(event) =>
                setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))
              }
              placeholder="6-digit code"
              inputProps={{
                inputMode: "numeric",
                maxLength: 6,
                pattern: "[0-9]{6}",
              }}
              sx={{ mb: 3 }}
            />

            <Button
              fullWidth
              type="submit"
              variant="contained"
              disabled={loading||!activationToken|| Boolean(success)}
              sx={{
                py: 1.4,
                bgcolor: "#A855F7",
                color: "#FFFFFF",
                fontWeight: 700,
                fontSize: "1rem",
                textTransform: "none",
                borderRadius: 2,
                boxShadow: "none",
                "&:hover": {
                  bgcolor: "#9333EA",
                  boxShadow: "none",
                },
              }}
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </Button>
          </Box>

          <Typography textAlign="center" sx={{ mt: 3 }}>
            <Link
              to="/register"
              style={{
                color: "#7E22CE",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Back to Register
            </Link>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default VerifyOTP;
