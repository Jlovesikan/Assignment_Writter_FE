
import {
  Avatar,
  Box,
  Button,
  Divider,
  InputAdornment,
  Paper,
  TextField,
  Typography,
  IconButton,
  Snackbar,
  Alert,
  CircularProgress,
} from "@mui/material";

import { useEffect, useState } from "react";
import { Visibility, VisibilityOff } from "@mui/icons-material";

import {
  changePassword,
  getProfile,
  updateProfile,
} from "../../../../services/userService";

const PRIMARY = "#581C87";
const PAGE_BG = "#FAF7FF";

// Dynamic Account Type
const getRoleLabel = (role) => {
  const roleLabels = {
    student: "Student Account",
    customer: "Customer Account",
    writer: "Writer Account",
    admin: "Admin Account",
  };

  return roleLabels[role?.toLowerCase()] || "User Account";
};

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [saving, setSaving] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Passwords hidden by default
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [changingPassword, setChangingPassword] = useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  // Fetch Profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getProfile();

        setProfile(data.user);
        setName(data.user.name || "");
        setContact(data.user.contact || "");

      } catch (error) {
        console.error("Profile fetch error:", error);

        setError(
          error.response?.data?.message ||
          "Unable to load profile details"
        );

      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Profile Update
  const handleSubmit = async () => {
    try {
      setSaving(true);

      const data = await updateProfile({
        name,
        contact,
      });

      setProfile(data.user);
      setName(data.user.name || "");
      setContact(data.user.contact || "");

      setIsEditing(false);

      setSnackbar({
        open: true,
        message: data.message || "Profile Updated Successfully",
        severity: "success",
      });

    } catch (error) {
      console.error("Profile update error:", error);

      setSnackbar({
        open: true,
        message:
          error.response?.data?.message ||
          "Unable to update profile",
        severity: "error",
      });

    } finally {
      setSaving(false);
    }
  };

  // Change Password
  const handleChangePassword = async () => {
    try {
      if (!currentPassword || !newPassword || !confirmPassword) {
        setSnackbar({
          open: true,
          message: "Please fill all password fields",
          severity: "error",
        });
        return;
      }

      if (newPassword.length < 8) {
        setSnackbar({
          open: true,
          message: "New password must contain at least 8 characters",
          severity: "error",
        });
        return;
      }

      if (newPassword !== confirmPassword) {
        setSnackbar({
          open: true,
          message: "New passwords do not match",
          severity: "error",
        });
        return;
      }

      setChangingPassword(true);

      const data = await changePassword({
        currentPassword,
        newPassword,
      });

      setSnackbar({
        open: true,
        message: data.message || "Password Changed Successfully",
        severity: "success",
      });

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      // Hide passwords after successful update
      setShowCurrentPassword(false);
      setShowNewPassword(false);
      setShowConfirmPassword(false);

    } catch (error) {
      console.error("Change Password Error:", error);

      setSnackbar({
        open: true,
        message:
          error.response?.data?.message ||
          "Unable to change password",
        severity: "error",
      });

    } finally {
      setChangingPassword(false);
    }
  };

  // Loading
  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "60vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CircularProgress sx={{ color: PRIMARY }} />
      </Box>
    );
  }

  // Error
  if (error) {
    return (
      <Box sx={{ p: 4, textAlign: "center" }}>
        <Typography color="error">
          {error}
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: PAGE_BG,
        p: { xs: 2, md: 4 },
      }}
    >
      <Typography
        variant="h4"
        sx={{
          color: PRIMARY,
          mb: 2,
          fontWeight: "bold",
        }}
      >
        My Profile
      </Typography>

      <Typography
        sx={{
          color: "text.secondary",
          mb: 4,
        }}
      >
        Manage your account information and password.
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "280px 1fr",
          },
          gap: 3,
        }}
      >
        {/* Left Profile Card */}

        <Paper
          elevation={0}
          sx={{
            p: 3,
            borderRadius: 3,
            textAlign: "center",
            height: "fit-content",
            backgroundColor: "#FFFFFF",
            border: "1px solid #D8B4FE",
            boxShadow: "0 4px 12px rgba(88, 28, 135, 0.06)",
          }}
        >
          <Avatar
            sx={{
              width: 100,
              height: 100,
              mx: "auto",
              mb: 2,
              bgcolor: "#A855F7",
              color: "#FFFFFF",
              fontSize: 36,
              fontWeight: "bold",
              border: "4px solid #EDE0FF",
            }}
          >
            {profile?.name?.charAt(0).toUpperCase() || "U"}
          </Avatar>

          <Typography
            variant="h6"
            fontWeight="bold"
            sx={{ color: PRIMARY }}
          >
            {profile?.name || "User Name"}
          </Typography>

          <Typography
            variant="body2"
            sx={{ color: "#7950A8", mt: 0.5 }}
          >
            {profile?.email || "user@example.com"}
          </Typography>

          <Divider sx={{ my: 2, borderColor: "#E9D5FF" }} />

          <Box
            sx={{
              display: "inline-block",
              px: 2.5,
              py: 1,
              borderRadius: 2,
              backgroundColor: "#EDE0FF",
              border: "1px solid #D8B4FE",
            }}
          >
            <Typography
              sx={{
                color: PRIMARY,
                fontWeight: 500,
                fontSize: 14,
              }}
            >
              {getRoleLabel(profile?.role)}
            </Typography>
          </Box>
        </Paper>

        {/* Right Side */}

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}
        >
          {/* Personal Information Card */}

          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 3,
              bgcolor: "#FFFFFF",
              border: "1px solid #E2D2F5",
              boxShadow: "0 4px 15px rgba(88, 28, 135, 0.07)",
            }}
          >
            {/* Header */}

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 3,
                flexWrap: "wrap",
                gap: 2,
              }}
            >
              <Typography
                variant="h6"
                fontWeight="bold"
                color={PRIMARY}
              >
                Personal Information
              </Typography>

              {isEditing ? (
                <Box sx={{ display: "flex", gap: 1 }}>
                  <Button
                    variant="outlined"
                    onClick={() => {
                      setName(profile?.name || "");
                      setContact(profile?.contact || "");
                      setIsEditing(false);
                    }}
                    sx={{
                      color: PRIMARY,
                      borderColor: "#C4A1ED",
                      textTransform: "none",
                    }}
                  >
                    Cancel
                  </Button>

                  <Button
                    variant="contained"
                    onClick={handleSubmit}
                    disabled={saving}
                    sx={{
                      bgcolor: "#9333EA",
                      textTransform: "none",
                      "&:hover": {
                        bgcolor: "#7E22CE",
                      },
                    }}
                  >
                    {saving ? "Saving..." : "Save Changes"}
                  </Button>
                </Box>
              ) : (
                <Button
                  variant="outlined"
                  onClick={() => setIsEditing(true)}
                  sx={{
                    color: PRIMARY,
                    borderColor: "#C4A1ED",
                    textTransform: "none",
                    "&:hover": {
                      bgcolor: "#F3E8FF",
                      borderColor: PRIMARY,
                    },
                  }}
                >
                  Edit Profile
                </Button>
              )}
            </Box>

            <Divider
              sx={{
                mb: 3,
                borderColor: "#E9D5FF",
              }}
            />

            {/* Personal Details Grid */}

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "1fr 1fr",
                },
                gap: 2.5,
              }}
            >
              {/* Full Name */}

              <Box
                sx={{
                  p: 2.5,
                  borderRadius: 2.5,
                  bgcolor: "#EDE0FF",
                  border: "1px solid #D8B4FE",
                  transition: "0.2s",
                  "&:hover": {
                    bgcolor: "#E5D0FF",
                  },

                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    color: "#7950A8",
                    mb: 1,
                    fontWeight: 600,
                  }}
                >
                  Full Name
                </Typography>

                {isEditing ? (
                  <TextField
                    fullWidth
                    size="small"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  sx={{
                      "& .MuiOutlinedInput-root": {
                  bgcolor: "#FFFFFF",
                  
                  "& fieldset": {
                    borderColor: "#C4A1ED",
                  },

                  "&:hover fieldset": {
                    borderColor: "#A855F7",
                    borderWidth: "2px",
                  },

                  "&.Mui-focused fieldset": {
                    borderColor: "#9333EA",
                    borderWidth: "2px",
                  },
                },

                "& .MuiInputLabel-root": {
                  color: "#7950A8",
                },

                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#9333EA",
                },
              
                  }}
                  />
                ) : (
                  <Typography fontWeight="600" color={PRIMARY}>
                    {profile?.name || "N/A"}
                  </Typography>
                )}
              </Box>

              {/* Email Address */}

              <Box
                sx={{
                  p: 2.5,
                  borderRadius: 2.5,
                  bgcolor: "#EDE0FF",
                  border: "1px solid #D8B4FE",
                  transition: "0.2s",
                  "&:hover": {
                    bgcolor: "#E5D0FF",
                  },
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    color: "#7950A8",
                    mb: 1,
                    fontWeight: 600,
                  }}
                >
                  Email Address
                </Typography>

                <Typography
                  fontWeight="600"
                  color={PRIMARY}
                  sx={{ wordBreak: "break-word" }}
                >
                  {profile?.email || "N/A"}
                </Typography>
              </Box>

              {/* Contact Number */}

              <Box
                sx={{
                  p: 2.5,
                  borderRadius: 2.5,
                  bgcolor: "#EDE0FF",
                  border: "1px solid #D8B4FE",
                  transition: "0.2s",
                  "&:hover": {
                    bgcolor: "#E5D0FF",
                  },
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    color: "#7950A8",
                    mb: 1,
                    fontWeight: 600,
                  }}
                >
                  Contact Number
                </Typography>

                {isEditing ? (
                  <TextField
                    fullWidth
                    size="small"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    sx={{
                          "& .MuiOutlinedInput-root": {
                      bgcolor: "#FFFFFF",
                      
                      "& fieldset": {
                        borderColor: "#C4A1ED",
                      },

                      "&:hover fieldset": {
                        borderColor: "#A855F7",
                        borderWidth: "2px",
                      },

                      "&.Mui-focused fieldset": {
                        borderColor: "#9333EA",
                        borderWidth: "2px",
                      },
                    },

                    "& .MuiInputLabel-root": {
                      color: "#7950A8",
                    },

                    "& .MuiInputLabel-root.Mui-focused": {
                      color: "#9333EA",
                    },
                  
                  }}
                  />
                ) : (
                  <Typography fontWeight="600" color={PRIMARY}>
                    {profile?.contact || "N/A"}
                  </Typography>
                )}
              </Box>

              {/* Account Type */}

              <Box
                sx={{
                  p: 2.5,
                  borderRadius: 2.5,
                  bgcolor: "#EDE0FF",
                  border: "1px solid #D8B4FE",
                  transition: "0.2s",
                  "&:hover": {
                    bgcolor: "#E5D0FF",
                  },
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    color: "#7950A8",
                    mb: 1,
                    fontWeight: 600,
                  }}
                >
                  Account Type
                </Typography>

                <Typography fontWeight="600" color={PRIMARY}>
                  {getRoleLabel(profile?.role)}
                </Typography>
              </Box>
            </Box>
          </Paper>

          {/* Change Password Card */}

          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 3,
              bgcolor: "#FFFFFF",
              border: "1px solid #E2D2F5",
              boxShadow: "0 4px 15px rgba(88, 28, 135, 0.07)",
            }}
          >
            <Typography
              variant="h6"
              fontWeight="bold"
              color={PRIMARY}
              mb={1}
            >
              Change Password
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: "#7950A8",
                mb: 3,
              }}
            >
              Update your password to keep your account secure.
            </Typography>

            <Divider
              sx={{
                mb: 3,
                borderColor: "#E9D5FF",
              }}
            />

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2.5,

                "& .MuiOutlinedInput-root": {
                  bgcolor: "#FFFFFF",
                  borderRadius: 2,

                  "& fieldset": {
                    borderColor: "#C4A1ED",
                  },

                  "&:hover fieldset": {
                    borderColor: "#A855F7",
                    borderWidth: "2px",
                  },

                  "&.Mui-focused fieldset": {
                    borderColor: "#9333EA",
                    borderWidth: "2px",
                  },
                },

                "& .MuiInputLabel-root": {
                  color: "#7950A8",
                },

                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#9333EA",
                },
              }}
            >
              {/* Current Password */}

              <TextField
                fullWidth
                size="small"
                label="Current Password"
                type={showCurrentPassword ? "text" : "password"}
                value={currentPassword}
                onChange={(e) =>
                  setCurrentPassword(e.target.value)
                }
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() =>
                            setShowCurrentPassword((prev) => !prev)
                          }
                          edge="end"
                          sx={{ color: "#A855F7" }}
                        >
                          {showCurrentPassword ? (
                            <Visibility />
                          ) : (
                            <VisibilityOff />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
              />

              {/* New Password */}

              <TextField
                fullWidth
                size="small"
                label="New Password"
                type={showNewPassword ? "text" : "password"}
                value={newPassword}
                onChange={(e) =>
                  setNewPassword(e.target.value)
                }
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() =>
                            setShowNewPassword((prev) => !prev)
                          }
                          edge="end"
                          sx={{ color: "#A855F7" }}
                        >
                          {showNewPassword ? (
                            <Visibility />
                          ) : (
                            <VisibilityOff />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
              />

              {/* Confirm New Password */}

              <TextField
                fullWidth
                size="small"
                label="Confirm New Password"
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(e.target.value)
                }
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() =>
                            setShowConfirmPassword((prev) => !prev)
                          }
                          edge="end"
                          sx={{ color: "#A855F7" }}
                        >
                          {showConfirmPassword ? (
                            <Visibility />
                          ) : (
                            <VisibilityOff />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
              />

              <Button
                variant="contained"
                onClick={handleChangePassword}
                disabled={changingPassword}
                sx={{
                  bgcolor: "#A855F7",
                  color: "#FFFFFF",
                  textTransform: "none",
                  fontWeight: 600,
                  py: 1.2,
                  px: 3,
                  alignSelf: "flex-start",
                  borderRadius: 2,
                  "&:hover": {
                    bgcolor: "#9333EA",
                  },
                }}
              >
                {changingPassword
                  ? "Changing..."
                  : "Change Password"}
              </Button>
            </Box>
          </Paper>
        </Box>
      </Box>

      {/* Snackbar Notification */}

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() =>
          setSnackbar((prev) => ({
            ...prev,
            open: false,
          }))
        }
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        <Alert
          onClose={() =>
            setSnackbar((prev) => ({
              ...prev,
              open: false,
            }))
          }
          severity={snackbar.severity}
          variant="filled"
          sx={{
            width: "100%",
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Profile;
