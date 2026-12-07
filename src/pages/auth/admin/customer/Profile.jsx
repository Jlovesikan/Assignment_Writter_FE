
import { useEffect, useRef, useState } from "react";

import {
  Alert,
  Avatar,
  Box,
  Button,
  Chip,
  CircularProgress,
  Divider,
  IconButton,
  InputAdornment,
  Paper,
  Snackbar,
  TextField,
  Typography,
} from "@mui/material";

import {
  AccountCircle,
  Badge,
  CameraAlt,
  CheckCircle,
  Close,
  Edit,
  Email,
  Lock,
  LockReset,
  Phone,
  Save,
  Security,
  Visibility,
  VisibilityOff,
  Person,
  AutoAwesome,
} from "@mui/icons-material";

import {
  changePassword,
  getProfile,
  updateProfile,
  uploadProfileImage,
} from "../../../../services/userService";

import api from "../../../../services/api";

const PRIMARY = "#581C87";
const PURPLE = "#9333EA";
const PAGE_BG = "#FAF7FF";
const LIGHT_PURPLE = "#F3E8FF";
const BORDER = "#E9D5FF";
const MUTED = "#806B91";

const API_ORIGIN = (api.defaults.baseURL || "").replace(/\/api\/?$/, "");

const getImageUrl = (image) => {
  if (!image) return "";

  if (/^https?:\/\//i.test(image)) {
    return image;
  }

  return `${API_ORIGIN}/${image.replace(/\\/g, "/").replace(/^\/+/, "")}`;
};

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
  const fileInputRef = useRef(null);

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [saving, setSaving] = useState(false);

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [changingPassword, setChangingPassword] = useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showMessage = (message, severity = "success") => {
    setSnackbar({
      open: true,
      message,
      severity,
    });
  };
// Fetch profile data
const refrechProfile = async () => {
  try {
    setError("");

    const data = await getProfile();

    if (!data.user) {
      throw new Error(data.message || "Unable to load profile details");
    }

    setProfile(data.user);
    setName(data.user.name || "");
    setContact(data.user.contact || "");
  } catch (error) {
    console.error("Profile fetch error:", error);

    setError(
      error.response?.data?.message ||
        error.message ||
        "Unable to load profile details"
    );
  } finally {
    setLoading(false);
  }
};

// Initial profile loading
useEffect(() => {
  const timer = setTimeout(() => {
    refrechProfile();
  }, 0);

  return () => clearTimeout(timer);
}, []);
  // Update Navbar and localStorage user data
  const updateStoredUser = (updatedUser) => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) return;

    try {
      const parsedUser = JSON.parse(storedUser);

      localStorage.setItem(
        "user",
        JSON.stringify({
          ...parsedUser,
          ...updatedUser,
        })
      );

      window.dispatchEvent(new Event("authChanged"));
    } catch (error) {
      console.error("Unable to update stored user:", error);
    }
  };

  // Select image
  const handleImageSelect = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showMessage("Please select a valid image", "error");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showMessage("Image size must be less than 5 MB", "error");
      event.target.value = "";
      return;
    }

    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setSelectedImage(file);
    setImagePreview(URL.createObjectURL(file));

    event.target.value = "";
  };

  // Upload selected profile image
  const handleUploadImage = async () => {
    if (!selectedImage) {
      showMessage("Please select an image first", "error");
      return;
    }

    try {
      setUploadingImage(true);

      const formData = new FormData();
      formData.append("profileImage", selectedImage);

      const data = await uploadProfileImage(formData);

      setProfile(data.user);
      updateStoredUser(data.user);

      setSelectedImage(null);

      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }

      setImagePreview("");

      showMessage(data.message || "Profile image uploaded successfully");
    } catch (error) {
      console.error("Profile image upload error:", error);

      showMessage(
        error.response?.data?.message ||
          "Unable to upload profile image",
        "error"
      );
    } finally {
      setUploadingImage(false);
    }
  };

  // Cancel selected image
  const handleCancelImage = () => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setSelectedImage(null);
    setImagePreview("");
  };

  // Update profile details
  const handleSubmit = async () => {
    if (!name.trim()) {
      showMessage("Please enter your name", "error");
      return;
    }

    try {
      setSaving(true);

      const data = await updateProfile({
        name: name.trim(),
        contact: contact.trim(),
      });

      setProfile(data.user);
      setName(data.user.name || "");
      setContact(data.user.contact || "");
      setIsEditing(false);

      updateStoredUser(data.user);

      showMessage(data.message || "Profile updated successfully");
    } catch (error) {
      console.error("Profile update error:", error);

      showMessage(
        error.response?.data?.message ||
          "Unable to update profile",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  const handleCancelEdit = () => {
    setName(profile?.name || "");
    setContact(profile?.contact || "");
    setIsEditing(false);
  };

  // Change password
  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      showMessage("Please fill all password fields", "error");
      return;
    }

    if (newPassword.length < 8) {
      showMessage(
        "New password must contain at least 8 characters",
        "error"
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      showMessage("New passwords do not match", "error");
      return;
    }

    try {
      setChangingPassword(true);

      const data = await changePassword({
        currentPassword,
        newPassword,
      });

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      setShowCurrentPassword(false);
      setShowNewPassword(false);
      setShowConfirmPassword(false);

      showMessage(data.message || "Password changed successfully");
    } catch (error) {
      console.error("Change password error:", error);

      showMessage(
        error.response?.data?.message ||
          "Unable to change password",
        "error"
      );
    } finally {
      setChangingPassword(false);
    }
  };

  const initial = profile?.name?.charAt(0)?.toUpperCase() || "U";
  const role = getRoleLabel(profile?.role);

  const currentImage =
    imagePreview || getImageUrl(profile?.profileImage);

  const fieldStyle = {
    "& .MuiOutlinedInput-root": {
      bgcolor: "#FFFFFF",
      borderRadius: 2.5,
      "& fieldset": {
        borderColor: "#D8C2EE",
      },
      "&:hover fieldset": {
        borderColor: "#A855F7",
      },
      "&.Mui-focused fieldset": {
        borderColor: PURPLE,
        borderWidth: "1.5px",
      },
    },
    "& .MuiInputLabel-root": {
      color: MUTED,
    },
    "& .MuiInputLabel-root.Mui-focused": {
      color: PURPLE,
    },
  };

  const passwordAdornment = (visible, toggle) => ({
    endAdornment: (
      <InputAdornment position="end">
        <IconButton
          onClick={toggle}
          edge="end"
          sx={{
            color: "#A855F7",
            "&:hover": {
              bgcolor: LIGHT_PURPLE,
            },
          }}
        >
          {visible ? <Visibility /> : <VisibilityOff />}
        </IconButton>
      </InputAdornment>
    ),
  });

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "70vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 2,
          bgcolor: PAGE_BG,
        }}
      >
        <CircularProgress sx={{ color: PURPLE }} />
        <Typography sx={{ color: MUTED, fontWeight: 500 }}>
          Loading your profile...
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box
        sx={{
          minHeight: "70vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: 3,
          bgcolor: PAGE_BG,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            maxWidth: 450,
            width: "100%",
            p: 4,
            textAlign: "center",
            borderRadius: 4,
            border: `1px solid ${BORDER}`,
          }}
        >
          <Typography sx={{ color: "#DC2626", fontWeight: 600, mb: 2 }}>
            {error}
          </Typography>

          <Button
          variant="contained"
          onClick={() => {
            setLoading(true);
            refrechProfile();
          }}
          sx={{
            bgcolor: PURPLE,
            textTransform: "none",
            borderRadius: 2,
            px: 3,
            "&:hover": {
              bgcolor: PRIMARY,
            },
          }}
        >
          Try Again
        </Button>
        </Paper>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: PAGE_BG,
        py: { xs: 3, md: 5 },
        px: { xs: 2, sm: 3, md: 4 },
      }}
    >
      <Box sx={{ maxWidth: 1180, mx: "auto" }}>
        {/* HERO */}
        <Box
          sx={{
            position: "relative",
            overflow: "hidden",
            borderRadius: { xs: 3, md: 4 },
            mb: 4,
            px: { xs: 3, sm: 4, md: 5 },
            py: { xs: 4, md: 5 },
            background:
              "linear-gradient(120deg, #581C87 0%, #7E22CE 48%, #9333EA 100%)",
            boxShadow: "0 12px 35px rgba(88, 28, 135, 0.18)",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              width: 260,
              height: 260,
              borderRadius: "50%",
              bgcolor: "rgba(255,255,255,0.07)",
              top: -130,
              right: 100,
            }}
          />

          <Box
            sx={{
              position: "relative",
              zIndex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 3,
            }}
          >
            <Box sx={{ maxWidth: 650 }}>
              <Chip
                icon={
                  <AutoAwesome
                    sx={{
                      color: "#FFFFFF !important",
                      fontSize: "16px !important",
                    }}
                  />
                }
                label="ACCOUNT SETTINGS"
                sx={{
                  bgcolor: "rgba(255,255,255,0.16)",
                  color: "#FFFFFF",
                  border: "1px solid rgba(255,255,255,0.25)",
                  fontWeight: 700,
                  letterSpacing: 1,
                  fontSize: "0.7rem",
                  mb: 2,
                }}
              />

              <Typography
                sx={{
                  color: "#FFFFFF",
                  fontSize: { xs: "1.8rem", sm: "2.3rem", md: "2.6rem" },
                  fontWeight: 800,
                  letterSpacing: "-0.8px",
                  lineHeight: 1.2,
                }}
              >
                Welcome to Your Profile!
              </Typography>

              <Typography
                sx={{
                  color: "rgba(255,255,255,0.85)",
                  fontSize: { xs: "0.88rem", sm: "0.98rem" },
                  mt: 1.5,
                  lineHeight: 1.8,
                  maxWidth: 550,
                }}
              >
                Manage your personal information, update your account
                details, and keep your account secure in one place.
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  mt: 2.5,
                  flexWrap: "wrap",
                }}
              >
                <Avatar
                  src={getImageUrl(profile?.profileImage)}
                  slotProps={{
                    img: {
                      onError: (event) => {
                        event.currentTarget.style.display = "none";
                      },
                    },
                  }}
                  sx={{
                    width: 34,
                    height: 34,
                    bgcolor: "#FFFFFF",
                    color: PRIMARY,
                    fontWeight: 800,
                  }}
                >
                  {initial}
                </Avatar>

                <Typography
                  sx={{
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "0.9rem",
                  }}
                >
                  {profile?.name || "User"}
                </Typography>

                <Chip
                  size="small"
                  icon={
                    <Badge
                      sx={{
                        color: `${PRIMARY} !important`,
                        fontSize: "15px !important",
                      }}
                    />
                  }
                  label={role}
                  sx={{
                    bgcolor: "#FFFFFF",
                    color: PRIMARY,
                    fontWeight: 700,
                    borderRadius: 2,
                  }}
                />
              </Box>
            </Box>

            <Box
              sx={{
                display: { xs: "none", sm: "flex" },
                width: { sm: 115, md: 145 },
                height: { sm: 115, md: 145 },
                borderRadius: "50%",
                flexShrink: 0,
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "rgba(255,255,255,0.13)",
                border: "1px solid rgba(255,255,255,0.25)",
                mr: { sm: 1, md: 3 },
              }}
            >
              <Person
                sx={{
                  color: "#FFFFFF",
                  fontSize: { sm: 75, md: 100 },
                  opacity: 0.95,
                }}
              />
            </Box>
          </Box>
        </Box>

        {/* MAIN LAYOUT */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "290px minmax(0, 1fr)",
            },
            gap: 3,
            alignItems: "start",
          }}
        >
          {/* PROFILE CARD */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, md: 3.5 },
              borderRadius: 4,
              bgcolor: "#FFFFFF",
              border: `1px solid ${BORDER}`,
              boxShadow: "0 8px 30px rgba(88, 28, 135, 0.06)",
              textAlign: "center",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 105,
                background:
                  "linear-gradient(120deg, #581C87 0%, #9333EA 55%, #C084FC 100%)",
              }}
            />

            <Box sx={{ position: "relative", pt: 3 }}>
              {/* AVATAR + CAMERA */}
              <Box
                sx={{
                  position: "relative",
                  width: 112,
                  height: 112,
                  mx: "auto",
                }}
              >
                <Avatar
                  src={currentImage}
                  slotProps={{
                    img: {
                      onError: (event) => {
                        event.currentTarget.style.display = "none";
                      },
                    },
                  }}
                  sx={{
                    width: 104,
                    height: 104,
                    bgcolor: "#FFFFFF",
                    color: PURPLE,
                    fontSize: "2.5rem",
                    fontWeight: 800,
                    border: "5px solid #FFFFFF",
                    boxShadow: "0 5px 18px rgba(88, 28, 135, 0.18)",
                  }}
                >
                  {initial}
                </Avatar>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/jpg,image/webp"
                  hidden
                  onChange={handleImageSelect}
                />

                <IconButton
                  aria-label="Change profile photo"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploadingImage}
                  sx={{
                    position: "absolute",
                    right: 0,
                    bottom: 3,
                    width: 37,
                    height: 37,
                    bgcolor: PURPLE,
                    color: "#FFFFFF",
                    border: "3px solid #FFFFFF",
                    boxShadow: "0 3px 10px rgba(88,28,135,0.25)",
                    "&:hover": {
                      bgcolor: PRIMARY,
                    },
                  }}
                >
                  <CameraAlt sx={{ fontSize: 19 }} />
                </IconButton>
              </Box>

              <Typography
                sx={{
                  mt: 2,
                  color: PRIMARY,
                  fontSize: "1.2rem",
                  fontWeight: 800,
                  wordBreak: "break-word",
                }}
              >
                {profile?.name || "User"}
              </Typography>

              <Typography
                sx={{
                  color: MUTED,
                  fontSize: "0.83rem",
                  mt: 0.6,
                  wordBreak: "break-word",
                }}
              >
                {profile?.email || "No email available"}
              </Typography>

              <Chip
                icon={<Badge sx={{ color: `${PURPLE} !important` }} />}
                label={role}
                sx={{
                  mt: 2,
                  bgcolor: LIGHT_PURPLE,
                  color: PRIMARY,
                  border: `1px solid ${BORDER}`,
                  fontWeight: 700,
                  borderRadius: 2,
                }}
              />

              {/* IMAGE UPLOAD CONTROLS */}
              {selectedImage && (
                <Box
                  sx={{
                    mt: 2.5,
                    p: 1.5,
                    borderRadius: 2.5,
                    bgcolor: "#FBF8FF",
                    border: `1px solid ${BORDER}`,
                  }}
                >
                  <Typography
                    sx={{
                      color: PRIMARY,
                      fontSize: "0.78rem",
                      fontWeight: 700,
                      mb: 1.2,
                      wordBreak: "break-word",
                    }}
                  >
                    {selectedImage.name}
                  </Typography>

                  <Box
                    sx={{
                      display: "flex",
                      gap: 1,
                      justifyContent: "center",
                    }}
                  >
                    <Button
                      size="small"
                      variant="contained"
                      onClick={handleUploadImage}
                      disabled={uploadingImage}
                      startIcon={
                        uploadingImage ? (
                          <CircularProgress size={15} color="inherit" />
                        ) : (
                          <Save />
                        )
                      }
                      sx={{
                        bgcolor: PURPLE,
                        textTransform: "none",
                        fontWeight: 700,
                        "&:hover": { bgcolor: PRIMARY },
                      }}
                    >
                      {uploadingImage ? "Uploading..." : "Upload Photo"}
                    </Button>

                    <Button
                      size="small"
                      variant="outlined"
                      onClick={handleCancelImage}
                      disabled={uploadingImage}
                      sx={{
                        color: MUTED,
                        borderColor: BORDER,
                        textTransform: "none",
                      }}
                    >
                      Cancel
                    </Button>
                  </Box>
                </Box>
              )}

              <Typography
                sx={{
                  color: MUTED,
                  fontSize: "0.72rem",
                  mt: 1.2,
                }}
              >
                JPG, PNG or WEBP. Maximum 5 MB.
              </Typography>

              <Divider sx={{ my: 3, borderColor: "#F0E5FA" }} />

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  textAlign: "left",
                  p: 1.5,
                  borderRadius: 2.5,
                  bgcolor: "#FBF8FF",
                }}
              >
                <Box
                  sx={{
                    width: 38,
                    height: 38,
                    borderRadius: 2,
                    bgcolor: LIGHT_PURPLE,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Security sx={{ color: PURPLE }} />
                </Box>

                <Box>
                  <Typography
                    sx={{
                      color: PRIMARY,
                      fontSize: "0.84rem",
                      fontWeight: 700,
                    }}
                  >
                    Account Status
                  </Typography>

                  <Typography
                    sx={{
                      color: "#16A34A",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      display: "flex",
                      alignItems: "center",
                      gap: 0.5,
                    }}
                  >
                    <CheckCircle sx={{ fontSize: 14 }} />
                    {profile?.status || "Active"}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Paper>

          {/* RIGHT CONTENT */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 3,
              minWidth: 0,
            }}
          >
            {/* PERSONAL INFORMATION */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2.5, sm: 3.5 },
                borderRadius: 4,
                bgcolor: "#FFFFFF",
                border: `1px solid ${BORDER}`,
                boxShadow: "0 8px 30px rgba(88, 28, 135, 0.05)",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 2,
                  flexWrap: "wrap",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                  }}
                >
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: 2.5,
                      bgcolor: LIGHT_PURPLE,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <AccountCircle sx={{ color: PURPLE, fontSize: 25 }} />
                  </Box>

                  <Box>
                    <Typography
                      sx={{
                        color: PRIMARY,
                        fontWeight: 800,
                        fontSize: "1.08rem",
                      }}
                    >
                      Personal Information
                    </Typography>

                    <Typography
                      sx={{
                        color: MUTED,
                        fontSize: "0.78rem",
                        mt: 0.2,
                      }}
                    >
                      Your basic account details
                    </Typography>
                  </Box>
                </Box>

                {!isEditing ? (
                  <Button
                    variant="outlined"
                    startIcon={<Edit />}
                    onClick={() => setIsEditing(true)}
                    sx={{
                      color: PRIMARY,
                      borderColor: "#C4A1ED",
                      textTransform: "none",
                      fontWeight: 700,
                      borderRadius: 2.5,
                      px: 2,
                      "&:hover": {
                        bgcolor: LIGHT_PURPLE,
                        borderColor: PURPLE,
                      },
                    }}
                  >
                    Edit Profile
                  </Button>
                ) : (
                  <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                    <Button
                      variant="outlined"
                      startIcon={<Close />}
                      onClick={handleCancelEdit}
                      disabled={saving}
                      sx={{
                        color: MUTED,
                        borderColor: "#D8C2EE",
                        textTransform: "none",
                        borderRadius: 2.5,
                      }}
                    >
                      Cancel
                    </Button>

                    <Button
                      variant="contained"
                      startIcon={
                        saving ? (
                          <CircularProgress size={17} color="inherit" />
                        ) : (
                          <Save />
                        )
                      }
                      onClick={handleSubmit}
                      disabled={saving}
                      sx={{
                        bgcolor: PURPLE,
                        color: "#FFFFFF",
                        textTransform: "none",
                        fontWeight: 700,
                        borderRadius: 2.5,
                        px: 2,
                        "&:hover": { bgcolor: PRIMARY },
                      }}
                    >
                      {saving ? "Saving..." : "Save Changes"}
                    </Button>
                  </Box>
                )}
              </Box>

              <Divider sx={{ my: 3, borderColor: "#F0E5FA" }} />

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, minmax(0, 1fr))",
                  },
                  gap: 2.5,
                }}
              >
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    bgcolor: "#FBF8FF",
                    border: "1px solid #EFE2FA",
                  }}
                >
                  <Typography
                    sx={{
                      color: MUTED,
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      mb: 1.2,
                      display: "flex",
                      alignItems: "center",
                      gap: 0.8,
                    }}
                  >
                    <AccountCircle sx={{ fontSize: 18, color: PURPLE }} />
                    Full Name
                  </Typography>

                  {isEditing ? (
                    <TextField
                      fullWidth
                      size="small"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Enter your name"
                      sx={fieldStyle}
                    />
                  ) : (
                    <Typography
                      sx={{
                        color: PRIMARY,
                        fontWeight: 700,
                        fontSize: "0.94rem",
                        wordBreak: "break-word",
                      }}
                    >
                      {profile?.name || "N/A"}
                    </Typography>
                  )}
                </Box>

                <Box
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    bgcolor: "#FBF8FF",
                    border: "1px solid #EFE2FA",
                  }}
                >
                  <Typography
                    sx={{
                      color: MUTED,
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      mb: 1.2,
                      display: "flex",
                      alignItems: "center",
                      gap: 0.8,
                    }}
                  >
                    <Email sx={{ fontSize: 18, color: PURPLE }} />
                    Email Address
                  </Typography>

                  <Typography
                    sx={{
                      color: PRIMARY,
                      fontWeight: 700,
                      fontSize: "0.94rem",
                      wordBreak: "break-word",
                    }}
                  >
                    {profile?.email || "N/A"}
                  </Typography>

                  <Typography sx={{ color: MUTED, fontSize: "0.7rem", mt: 0.7 }}>
                    Email cannot be changed here
                  </Typography>
                </Box>

                <Box
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    bgcolor: "#FBF8FF",
                    border: "1px solid #EFE2FA",
                  }}
                >
                  <Typography
                    sx={{
                      color: MUTED,
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      mb: 1.2,
                      display: "flex",
                      alignItems: "center",
                      gap: 0.8,
                    }}
                  >
                    <Phone sx={{ fontSize: 18, color: PURPLE }} />
                    Contact Number
                  </Typography>

                  {isEditing ? (
                    <TextField
                      fullWidth
                      size="small"
                      value={contact}
                      onChange={(event) => setContact(event.target.value)}
                      placeholder="Enter contact number"
                      sx={fieldStyle}
                    />
                  ) : (
                    <Typography
                      sx={{
                        color: PRIMARY,
                        fontWeight: 700,
                        fontSize: "0.94rem",
                      }}
                    >
                      {profile?.contact || "N/A"}
                    </Typography>
                  )}
                </Box>

                <Box
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    bgcolor: "#FBF8FF",
                    border: "1px solid #EFE2FA",
                  }}
                >
                  <Typography
                    sx={{
                      color: MUTED,
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      mb: 1.2,
                      display: "flex",
                      alignItems: "center",
                      gap: 0.8,
                    }}
                  >
                    <Badge sx={{ fontSize: 18, color: PURPLE }} />
                    Account Type
                  </Typography>

                  <Typography
                    sx={{
                      color: PRIMARY,
                      fontWeight: 700,
                      fontSize: "0.94rem",
                    }}
                  >
                    {role}
                  </Typography>
                </Box>
              </Box>
            </Paper>

            {/* CHANGE PASSWORD */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2.5, sm: 3.5 },
                borderRadius: 4,
                bgcolor: "#FFFFFF",
                border: `1px solid ${BORDER}`,
                boxShadow: "0 8px 30px rgba(88, 28, 135, 0.05)",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                }}
              >
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 2.5,
                    bgcolor: LIGHT_PURPLE,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <LockReset sx={{ color: PURPLE, fontSize: 25 }} />
                </Box>

                <Box>
                  <Typography
                    sx={{
                      color: PRIMARY,
                      fontWeight: 800,
                      fontSize: "1.08rem",
                    }}
                  >
                    Change Password
                  </Typography>

                  <Typography
                    sx={{
                      color: MUTED,
                      fontSize: "0.78rem",
                      mt: 0.2,
                    }}
                  >
                    Keep your account secure
                  </Typography>
                </Box>
              </Box>

              <Divider sx={{ my: 3, borderColor: "#F0E5FA" }} />

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 2.5,
                }}
              >
                <TextField
                  fullWidth
                  size="small"
                  label="Current Password"
                  type={showCurrentPassword ? "text" : "password"}
                  value={currentPassword}
                  onChange={(event) => setCurrentPassword(event.target.value)}
                  sx={fieldStyle}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock sx={{ color: "#A855F7", fontSize: 20 }} />
                        </InputAdornment>
                      ),
                      ...passwordAdornment(
                        showCurrentPassword,
                        () => setShowCurrentPassword((prev) => !prev)
                      ),
                    },
                  }}
                />

                <TextField
                  fullWidth
                  size="small"
                  label="New Password"
                  type={showNewPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                  sx={fieldStyle}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock sx={{ color: "#A855F7", fontSize: 20 }} />
                        </InputAdornment>
                      ),
                      ...passwordAdornment(
                        showNewPassword,
                        () => setShowNewPassword((prev) => !prev)
                      ),
                    },
                  }}
                />

                <TextField
                  fullWidth
                  size="small"
                  label="Confirm New Password"
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  sx={fieldStyle}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock sx={{ color: "#A855F7", fontSize: 20 }} />
                        </InputAdornment>
                      ),
                      ...passwordAdornment(
                        showConfirmPassword,
                        () => setShowConfirmPassword((prev) => !prev)
                      ),
                    },
                  }}
                />

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    bgcolor: "#FBF8FF",
                    border: "1px solid #EFE2FA",
                    borderRadius: 2.5,
                    p: 1.5,
                  }}
                >
                  <Security sx={{ color: PURPLE, fontSize: 19 }} />

                  <Typography sx={{ color: MUTED, fontSize: "0.78rem" }}>
                    Your new password must contain at least 8 characters.
                  </Typography>
                </Box>

                <Button
                  variant="contained"
                  startIcon={
                    changingPassword ? (
                      <CircularProgress size={17} color="inherit" />
                    ) : (
                      <LockReset />
                    )
                  }
                  onClick={handleChangePassword}
                  disabled={changingPassword}
                  sx={{
                    bgcolor: PURPLE,
                    color: "#FFFFFF",
                    textTransform: "none",
                    fontWeight: 700,
                    py: 1.3,
                    px: 3,
                    alignSelf: "flex-start",
                    borderRadius: 2.5,
                    boxShadow: "0 5px 14px rgba(147, 51, 234, 0.18)",
                    "&:hover": {
                      bgcolor: PRIMARY,
                      boxShadow: "0 7px 18px rgba(88, 28, 135, 0.22)",
                    },
                    "&:disabled": {
                      bgcolor: "#C4A1ED",
                      color: "#FFFFFF",
                    },
                  }}
                >
                  {changingPassword ? "Changing Password..." : "Update Password"}
                </Button>
              </Box>
            </Paper>
          </Box>
        </Box>
      </Box>

      {/* SNACKBAR */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() =>
          setSnackbar((prev) => ({ ...prev, open: false }))
        }
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        <Alert
          onClose={() =>
            setSnackbar((prev) => ({ ...prev, open: false }))
          }
          severity={snackbar.severity}
          variant="filled"
          sx={{
            width: "100%",
            borderRadius: 2,
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Profile;
