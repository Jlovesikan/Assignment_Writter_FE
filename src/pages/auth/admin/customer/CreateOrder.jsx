
import { useState } from "react";
import {
  Alert,
  Avatar,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  IconButton,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import {
  Close,
  CloudUpload,
  Description,
  CalendarMonth,
  Delete,
} from "@mui/icons-material";

import { createOrder } from "../../../../services/orderService";

const PRIMARY = "#581C87";
const BUTTON = "#A855F7";
const HOVER = "#9333EA";
const BORDER = "#E9D5FF";
const PAGE_BG = "#FAF7FF";

const fieldStyles = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2.5,
    backgroundColor: "#FFFFFF",
    transition: "all 0.2s ease",
    "& fieldset": {
      borderColor: BORDER,
    },
    "&:hover fieldset": {
      borderColor: BUTTON,
    },
    "&.Mui-focused fieldset": {
      borderColor: BUTTON,
      borderWidth: "1.5px",
    },
  },
  "& .MuiInputLabel-root": {
    color: "#7C6A8D",
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: PRIMARY,
  },
  "& .MuiInputBase-input": {
    color: "#3B2450",
  },
};

const SectionTitle = ({ icon, title, subtitle }) => (
  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
    <Avatar
      sx={{
        width: 38,
        height: 38,
        bgcolor: "#F3E8FF",
        color: BUTTON,
      }}
    >
      {icon}
    </Avatar>

    <Box>
      <Typography
        sx={{
          fontSize: "0.95rem",
          fontWeight: 700,
          color: PRIMARY,
        }}
      >
        {title}
      </Typography>

      <Typography variant="caption" color="text.secondary">
        {subtitle}
      </Typography>
    </Box>
  </Box>
);

const CreateOrder = ({ open, onClose, onSuccess }) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    subject: "",
    deadline: "",
    wordCount: "",
    budget: "",
  });

  const [files, setFiles] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const resetForm = () => {
    setForm({
      title: "",
      description: "",
      subject: "",
      deadline: "",
      wordCount: "",
      budget: "",
    });
    setFiles([]);
    setError("");
  };

  const handleClose = () => {
    if (loading) return;
    setError("");
    onClose();
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFiles = (event) => {
    const selected = Array.from(event.target.files || []);
    const valid = /\.(pdf|doc|docx)$/i;

    if (selected.length > 5) {
      setError("Maximum 5 files upload pannalaam.");
      event.target.value = "";
      return;
    }

    if (selected.some((file) => !valid.test(file.name))) {
      setError("PDF, DOC, DOCX files mattum upload pannunga.");
      event.target.value = "";
      return;
    }

    setError("");
    setFiles(selected);
    event.target.value = "";
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!form.deadline || new Date(form.deadline) <= new Date()) {
      setError("Future deadline select pannunga.");
      return;
    }

    if (
      Number(form.wordCount) <= 0 ||
      Number(form.budget) <= 0
    ) {
      setError("Word count and budget zero-vukku mela irukkanum.");
      return;
    }

    const data = new FormData();

    Object.entries(form).forEach(([key, value]) => {
      data.append(
        key,
        key === "deadline"
          ? new Date(value).toISOString()
          : value
      );
    });

    files.forEach((file) => {
      data.append("files", file);
    });

    try {
      setLoading(true);

      await createOrder(data);

      resetForm();
      onSuccess();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Order create panna mudiyala bro."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="md"
      scroll="paper"
      slotProps={{
        paper: {
          sx: {
            borderRadius: { xs: 3, sm: 4 },
            maxHeight: "92vh",
            overflow: "hidden",
            backgroundImage: "none",
            boxShadow: "0 24px 70px rgba(58, 20, 85, 0.20)",
          },
        },
      }}
    >
      {/* Header */}
      <Box
        sx={{
          position: "relative",
          px: { xs: 2.5, sm: 4,},
          py: 4,
          color: "#FFFFFF",
          background:
            "linear-gradient(120deg, #581C87 0%, #7E22CE 55%, #A855F7 100%)",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            width: 170,
            height: 170,
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.13)",
            right: -45,
            top: -85,
          }}
        />

        <Box
          sx={{
            position: "absolute",
            width: 120,
            height: 120,
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.10)",
            right: 65,
            bottom: -85,
          }}
        />

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
            zIndex: 1,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Avatar
              variant="rounded"
              sx={{
                width: 48,
                height: 48,
                bgcolor: "rgba(255,255,255,0.18)",
                color: "#FFFFFF",
                border: "1px solid rgba(255,255,255,0.25)",
                borderRadius: 2.5,
              }}
            >
              <Description />
            </Avatar>

            <Box>
              <Typography
                sx={{
                  fontSize: { xs: "1.15rem", sm: "1.4rem" },
                  fontWeight: 800,
                  letterSpacing: "-0.4px",
                }}
              >
                Create New Order
              </Typography>

              <Typography
                sx={{
                  fontSize: "0.83rem",
                  color: "rgba(255,255,255,0.82)",
                  mt: 0.4,
                }}
              >
                Submit your assignment requirements
              </Typography>
            </Box>
          </Box>

          <IconButton
            onClick={handleClose}
            disabled={loading}
            sx={{
              color: "#FFFFFF",
              bgcolor: "rgba(255,255,255,0.13)",
              "&:hover": {
                bgcolor: "rgba(255,255,255,0.24)",
              },
            }}
          >
            <Close />
          </IconButton>
        </Box>
      </Box>

      {/* Form */}
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          display: "flex",
          flexDirection: "column",
          minHeight: 0,
          overflow: "hidden",
        }}
      >
        <DialogContent
          sx={{
            px: { xs: 2, sm: 4 },
            py: 3,
            bgcolor: PAGE_BG,
            overflowY: "auto",
            scrollbarWidth: "thin",
            "&::-webkit-scrollbar": {
              width: "6px",
            },
            "&::-webkit-scrollbar-thumb": {
              bgcolor: "#D8B4FE",
              borderRadius: 5,
            },
          }}
        >
          {error && (
            <Alert
              severity="error"
              onClose={() => setError("")}
              sx={{
                mb: 3,
                borderRadius: 2.5,
              }}
            >
              {error}
            </Alert>
          )}

          {/* Assignment Details */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 3 },
              borderRadius: 3,
              border: `1px solid ${BORDER}`,
              bgcolor: "#FFFFFF",
              mb: 2.5,
            }}
          >
            <SectionTitle
              icon={<Description />}
              title="Assignment Details"
              subtitle="Provide the basic information about your order"
            />

            <Box sx={{ display: "grid", gap: 2.5 }}>
              <TextField
                label="Order Title"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Enter your assignment title"
                required
                fullWidth
                sx={fieldStyles}
              />

              <TextField
                label="Subject"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="e.g. Mathematics, Computer Science"
                required
                fullWidth
                sx={fieldStyles}
              />

              <TextField
                label="Description"
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Describe your assignment requirements..."
                required
                fullWidth
                multiline
                minRows={4}
                sx={fieldStyles}
              />
            </Box>
          </Paper>

          {/* Order Requirements */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 3 },
              borderRadius: 3,
              border: `1px solid ${BORDER}`,
              bgcolor: "#FFFFFF",
              mb: 2.5,
            }}
          >
            <SectionTitle
              icon={<CalendarMonth />}
              title="Order Requirements"
              subtitle="Set your deadline, word count and budget"
            />

            <Box sx={{ display: "grid", gap: 2.5 }}>
              <TextField
                label="Deadline"
                name="deadline"
                type="datetime-local"
                value={form.deadline}
                onChange={handleChange}
                required
                fullWidth
                sx={fieldStyles}
                slotProps={{
                  inputLabel: { shrink: true },
                }}
              />

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "1fr 1fr",
                  },
                  gap: 2,
                }}
              >
                <TextField
                  label="Word Count"
                  name="wordCount"
                  type="number"
                  value={form.wordCount}
                  onChange={handleChange}
                  placeholder="e.g. 2000"
                  required
                  fullWidth
                  sx={fieldStyles}
                  slotProps={{
                    htmlInput: { min: 1 },
                  }}
                />

                <TextField
                  label="Budget (LKR)"
                  name="budget"
                  type="number"
                  value={form.budget}
                  onChange={handleChange}
                  placeholder="e.g. 5000"
                  required
                  fullWidth
                  sx={fieldStyles}
                  slotProps={{
                    htmlInput: {
                      min: 1,
                      step: "0.01",
                    },
                  }}
                />
              </Box>
            </Box>
          </Paper>

          {/* Attachments */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 3 },
              borderRadius: 3,
              border: `1px solid ${BORDER}`,
              bgcolor: "#FFFFFF",
            }}
          >
            <SectionTitle
              icon={<CloudUpload />}
              title="Attachments"
              subtitle="Upload assignment instructions or reference files"
            />

            <Button
              component="label"
              fullWidth
              variant="outlined"
              startIcon={<CloudUpload />}
              sx={{
                minHeight: 115,
                borderRadius: 3,
                border: "2px dashed #C084FC",
                bgcolor: "#FCF9FF",
                color: PRIMARY,
                display: "flex",
                flexDirection: "column",
                gap: 1,
                textTransform: "none",
                "& .MuiButton-startIcon": {
                  mr: 0,
                },
                "&:hover": {
                  bgcolor: "#F3E8FF",
                  border: "2px dashed #9333EA",
                },
              }}
            >
              <Typography fontWeight={700} fontSize="0.9rem">
                Click to upload files
              </Typography>

              <Typography
                variant="caption"
                color="text.secondary"
              >
                PDF, DOC, DOCX · Maximum 5 files
              </Typography>

              <input
                hidden
                type="file"
                multiple
                accept=".pdf,.doc,.docx"
                onChange={handleFiles}
              />
            </Button>

            {files.length > 0 && (
              <Box sx={{ mt: 2 }}>
                <Typography
                  variant="body2"
                  fontWeight={700}
                  color={PRIMARY}
                  sx={{ mb: 1.5 }}
                >
                  Selected Files ({files.length}/5)
                </Typography>

                <Box sx={{ display: "grid", gap: 1 }}>
                  {files.map((file, index) => (
                    <Box
                      key={`${file.name}-${index}`}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        p: 1.5,
                        borderRadius: 2,
                        bgcolor: "#FAF5FF",
                        border: `1px solid ${BORDER}`,
                      }}
                    >
                      <Avatar
                        sx={{
                          width: 36,
                          height: 36,
                          bgcolor: "#EDE9FE",
                          color: BUTTON,
                        }}
                      >
                        <Description fontSize="small" />
                      </Avatar>

                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography
                          variant="body2"
                          fontWeight={600}
                          color={PRIMARY}
                          sx={{ overflowWrap: "anywhere" }}
                        >
                          {file.name}
                        </Typography>

                        <Typography
                          variant="caption"
                          color="text.secondary"
                        >
                          {(file.size / 1024).toFixed(1)} KB
                        </Typography>
                      </Box>

                      <IconButton
                        size="small"
                        onClick={() => removeFile(index)}
                        disabled={loading}
                        sx={{
                          color: "#DC2626",
                          "&:hover": {
                            bgcolor: "#FEE2E2",
                          },
                        }}
                      >
                        <Delete fontSize="small" />
                      </IconButton>
                    </Box>
                  ))}
                </Box>
              </Box>
            )}

            {files.length === 0 && (
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                  display: "block",
                  textAlign: "center",
                  mt: 1.5,
                }}
              >
                No files selected yet
              </Typography>
            )}
          </Paper>
        </DialogContent>

        {/* Footer */}
        <DialogActions
          sx={{
            px: { xs: 2, sm: 4 },
            py: 2,
            borderTop: `1px solid ${BORDER}`,
            bgcolor: "#FFFFFF",
            gap: 1.5,
            flexShrink: 0,
          }}
        >
          <Button
            onClick={handleClose}
            disabled={loading}
            variant="outlined"
            sx={{
              px: 3,
              py: 1.1,
              borderRadius: 2.5,
              borderColor: BORDER,
              color: PRIMARY,
              fontWeight: 700,
              textTransform: "none",
              "&:hover": {
                borderColor: BUTTON,
                bgcolor: "#FAF5FF",
              },
            }}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            variant="contained"
            disabled={loading}
            startIcon={
              loading ? (
                <CircularProgress size={18} color="inherit" />
              ) : (
                <CloudUpload />
              )
            }
            sx={{
              px: 3,
              py: 1.1,
              minWidth: 145,
              borderRadius: 2.5,
              bgcolor: BUTTON,
              fontWeight: 700,
              textTransform: "none",
              boxShadow: "0 5px 14px rgba(168,85,247,0.25)",
              "&:hover": {
                bgcolor: HOVER,
                boxShadow: "0 7px 18px rgba(168,85,247,0.32)",
              },
            }}
          >
            {loading ? "Submitting..." : "Submit Order"}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default CreateOrder;
