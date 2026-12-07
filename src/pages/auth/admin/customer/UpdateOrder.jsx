
import { useState } from "react";

import {
  Alert,
  Avatar,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import {
  Assignment,
  CalendarMonth,
  AttachFile,
  CloudUpload,
  Close,
  Delete,
  Description,
  Edit,
  PictureAsPdf,
  SwapHoriz,
  CheckCircle,
} from "@mui/icons-material";

import { updateOrder } from "../../../../services/orderService";

const PRIMARY = "#581C87";
const BUTTON = "#A855F7";
const BORDER = "#E9D5FF";
const MAX_FILES = 5;



const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2.5,
    bgcolor: "#FFFFFF",
    "& fieldset": {
      borderColor: BORDER,
    },
    "&:hover fieldset": {
      borderColor: "#C084FC",
    },
    "&.Mui-focused fieldset": {
      borderColor: BUTTON,
      borderWidth: "1.5px",
    },
  },
  "& .MuiInputLabel-root": {
    color: "#806B91",
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: PRIMARY,
  },
};

const toDateTimeLocal = (date) => {
  if (!date) return "";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "";

  return new Date(
    parsed.getTime() - parsed.getTimezoneOffset() * 60000
  )
    .toISOString()
    .slice(0, 16);
};

const getFileName = (file) => {
  if (typeof file === "string") {
    return file.split(/[\\/]/).pop();
  }

  return (
    file?.originalName ||
    file?.filename ||
    file?.fileName ||
    file?.name ||
    file?.filePath?.split(/[\\/]/).pop() ||
    file?.path?.split(/[\\/]/).pop() ||
    "Uploaded file"
  );
};

const getFilePath = (file) => {
  if (typeof file === "string") return file;

  return file?.filePath || file?.path || file?.url || "";
};

const isAllowedFile = (file) => {
  const extension = file.name.split(".").pop().toLowerCase();

  return ["pdf", "doc", "docx"].includes(extension);
};

// Parent component
export default function UpdateOrder({
  open,
  order,
  onClose,
  onSuccess,
}) {
  if (!order) return null;

  return (
    <UpdateOrderForm
      key={order._id}
      open={open}
      order={order}
      onClose={onClose}
      onSuccess={onSuccess}
    />
  );
}

// Actual update form
function UpdateOrderForm({
  open,
  order,
  onClose,
  onSuccess,
}) {
  const [form, setForm] = useState(() => ({
    title: order?.title || "",
    description: order?.description || "",
    subject: order?.subject || "",
    deadline: toDateTimeLocal(order?.deadline),
    wordCount: order?.wordCount ?? "",
    budget: order?.budget ?? "",
  }));

  const [existingFiles, setExistingFiles] = useState(() =>
    Array.isArray(order?.files) ? order.files : []
  );

  const [newFiles, setNewFiles] = useState([]);
  const [replacedFiles, setReplacedFiles] = useState({});

  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);

  const totalFileCount = existingFiles.length + newFiles.length;

  // Form field changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Replace existing file
  const handleReplaceFile = (event, index) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!isAllowedFile(file)) {
      setError("Only PDF, DOC and DOCX files are allowed.");
      event.target.value = "";
      return;
    }

    setReplacedFiles((prev) => ({
      ...prev,
      [index]: file,
    }));

    setError("");
    event.target.value = "";
  };

  // Add new files
  const handleAddFiles = (event) => {
    const selected = Array.from(event.target.files || []);

    if (!selected.length) return;

    const validFiles = selected.filter(isAllowedFile);

    if (validFiles.length !== selected.length) {
      setError("Only PDF, DOC and DOCX files are allowed.");
    } else {
      setError("");
    }

    const availableSlots = MAX_FILES - totalFileCount;

    if (availableSlots <= 0) {
      setError("Maximum 5 files are allowed.");
      event.target.value = "";
      return;
    }

    const filesToAdd = validFiles.slice(0, availableSlots);

    setNewFiles((prev) => [...prev, ...filesToAdd]);

    if (filesToAdd.length < validFiles.length) {
      setError("Maximum 5 files are allowed.");
    }

    event.target.value = "";
  };

  // Remove existing file
  const removeExistingFile = (index) => {
    setExistingFiles((prev) =>
      prev.filter((_, i) => i !== index)
    );

    setReplacedFiles((prev) => {
      const updated = {};

      Object.entries(prev).forEach(([key, value]) => {
        const oldIndex = Number(key);

        if (oldIndex < index) {
          updated[oldIndex] = value;
        } else if (oldIndex > index) {
          updated[oldIndex - 1] = value;
        }
      });

      return updated;
    });
  };

  // Remove new file
  const removeNewFile = (index) => {
    setNewFiles((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  // Submit update
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!order?._id) {
      setError("Order information not found.");
      return;
    }

    if (
      !form.title.trim() ||
      !form.description.trim() ||
      !form.subject.trim() ||
      !form.deadline ||
      !form.wordCount ||
      !form.budget
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (
      Number(form.wordCount) <= 0 ||
      Number(form.budget) <= 0
    ) {
      setError("Word count and budget must be greater than zero.");
      return;
    }

    if (totalFileCount > MAX_FILES) {
      setError("Maximum 5 files are allowed.");
      return;
    }

    const deadlineDate = new Date(form.deadline);

    if (
      Number.isNaN(deadlineDate.getTime()) ||
      deadlineDate <= new Date()
    ) {
      setError("Please select a future deadline.");
      return;
    }

    try {
      setUpdating(true);
      setError("");

      const formData = new FormData();

      formData.append("manageFiles", "true");
      formData.append("title", form.title.trim());
      formData.append("description", form.description.trim());
      formData.append("subject", form.subject.trim());
      formData.append("deadline", deadlineDate.toISOString());
      formData.append("wordCount", Number(form.wordCount));
      formData.append("budget", Number(form.budget));

      // Existing files and replacements
      existingFiles.forEach((file, index) => {
        const replacement = replacedFiles[index];
        const filePath = getFilePath(file);

        if (replacement) {
          formData.append("replacedFiles", replacement);
          formData.append("replaceFilePaths", filePath);
        } else if (filePath) {
          formData.append("existingFiles", filePath);
        }
      });

      // Newly added files
      newFiles.forEach((file) => {
        formData.append("files", file);
      });

      await updateOrder(order._id, formData);

      onSuccess?.();
    } catch (err) {
      console.error("Order update failed:", err);

      setError(
        err.response?.data?.message ||
          "Unable to update order. Please try again."
      );
    } finally {
      setUpdating(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={updating ? undefined : onClose}
      fullWidth
      maxWidth="md"
      slotProps={{
        paper: {
          sx: {
            borderRadius: 4,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            maxHeight: "92vh",
            boxShadow: "0 24px 70px rgba(53,20,83,0.22)",
          },
        },
      }}
    >
      {/* Header */}
      <DialogTitle
        sx={{
          background:
            "linear-gradient(120deg, #581C87, #7E22CE, #A855F7)",
          color: "#FFFFFF",
          px: { xs: 2.5, sm: 3.5 },
          py: 2.5,
          flexShrink: 0,
        }}
      >
         <Stack
                direction="row"
                spacing={1.5}
                sx={{ 
                  display:"flex",
                  alignItems:"center",
                  
                }}
          >
          <Avatar
            sx={{
              bgcolor: "rgba(255,255,255,0.18)",
              color: "#FFF",
            }}
          >
            <Edit />
          </Avatar>

          <Box sx={{ flexGrow: 1 }}>
            <Typography fontWeight={800} fontSize="1.2rem">
              Edit Assignment Order
            </Typography>

            <Typography
              sx={{
                fontSize: "0.8rem",
                color: "rgba(255,255,255,0.8)",
              }}
            >
              Update your order details and attachments
            </Typography>
          </Box>

          <IconButton
            onClick={onClose}
            disabled={updating}
            sx={{ color: "#FFF" }}
          >
            <Close />
          </IconButton>
        </Stack>
      </DialogTitle>

      {/* Form */}
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          display: "flex",
          flexDirection: "column",
          minHeight: 0,
          flex: 1,
        }}
      >
        {/* Content */}
        <DialogContent
          sx={{
            p: { xs: 2, sm: 3.5 },
            bgcolor: "#FDFBFF",
            flex: 1,
            minHeight: 0,
            overflowY: "auto",
          }}
        >
          <Typography
            sx={{
              color: "#806B91",
              fontSize: "0.88rem",
              mb: 3,
            }}
          >
            Make changes to your assignment information, requirements
            and uploaded documents.
          </Typography>

          {error && (
            <Alert
              severity="error"
              sx={{ mb: 2.5, borderRadius: 2.5 }}
            >
              {error}
            </Alert>
          )}

          <Stack spacing={3}>
            {/* Assignment Information */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2, sm: 2.5 },
                borderRadius: 3,
                border: `1px solid ${BORDER}`,
                bgcolor: "#FFFFFF",
              }}
            >
              <Stack
                direction="row"
                spacing={1}
                sx={{ 
                  mb: 2.5,
                  display:"flex",
                  alignItems:"center",
                }}
              >
                <Avatar
                  sx={{
                    width: 34,
                    height: 34,
                    bgcolor: "#F3E8FF",
                    color: BUTTON,
                  }}
                >
                  <Assignment fontSize="small" />
                </Avatar>

                <Typography fontWeight={800} color={PRIMARY}>
                  Assignment Information
                </Typography>
              </Stack>

              <Stack spacing={2}>
                <TextField
                  fullWidth
                  label="Assignment Title"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                  sx={fieldSx}
                />

                <TextField
                  fullWidth
                  label="Description"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  multiline
                  minRows={3}
                  required
                  sx={fieldSx}
                />

                <TextField
                  fullWidth
                  label="Subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  sx={fieldSx}
                />
              </Stack>
            </Paper>

            {/* Requirements */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2, sm: 2.5 },
                borderRadius: 3,
                border: `1px solid ${BORDER}`,
                bgcolor: "#FFFFFF",
              }}
            >
               <Stack
                direction="row"
                spacing={1}
                sx={{ 
                  mb: 2.5,
                  display:"flex",
                  alignItems:"center",
                }}
              >
                <Avatar
                  sx={{
                    width: 34,
                    height: 34,
                    bgcolor: "#F3E8FF",
                    color: BUTTON,
                  }}
                >
                  <CalendarMonth fontSize="small" />
                </Avatar>

                <Typography fontWeight={800} color={PRIMARY}>
                  Order Requirements
                </Typography>
              </Stack>

              <Stack spacing={2}>
                <TextField
                  fullWidth
                  label="Deadline"
                  name="deadline"
                  type="datetime-local"
                  value={form.deadline}
                  onChange={handleChange}
                  required
                  slotProps={{
                    inputLabel: { shrink: true },
                  }}
                  sx={fieldSx}
                />

                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={2}
                >
                  <TextField
                    fullWidth
                    label="Word Count"
                    name="wordCount"
                    type="number"
                    value={form.wordCount}
                    onChange={handleChange}
                    required
                    slotProps={{
                      htmlInput: { min: 1 },
                    }}
                    sx={fieldSx}
                  />

                  <TextField
                    fullWidth
                    label="Budget (LKR)"
                    name="budget"
                    type="number"
                    value={form.budget}
                    onChange={handleChange}
                    required
                    slotProps={{
                      htmlInput: { min: 1 },
                    }}
                    sx={fieldSx}
                  />
                </Stack>
              </Stack>
            </Paper>

            {/* File Attachments */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2, sm: 2.5 },
                borderRadius: 3,
                border: `1px solid ${BORDER}`,
                bgcolor: "#FFFFFF",
              }}
            >
               <Stack
                direction="row"
                spacing={1}
                sx={{ 
                  mb: 2.5,
                  display:"flex",
                  alignItems:"center",
                }}
              >
                 <Stack
                direction="row"
                spacing={1}
                sx={{ 
                  display:"flex",
                  alignItems:"center",
                }}
              >
                  <Avatar
                    sx={{
                      width: 34,
                      height: 34,
                      bgcolor: "#F3E8FF",
                      color: BUTTON,
                    }}
                  >
                    <AttachFile fontSize="small" />
                  </Avatar>

                  <Box>
                    <Typography fontWeight={800} color={PRIMARY}>
                      File Attachments
                    </Typography>

                    <Typography
                      variant="caption"
                      color="#9584A2"
                    >
                      Keep, replace, remove or add documents
                    </Typography>
                  </Box>
                </Stack>

                <Chip
                  label={`${totalFileCount}/${MAX_FILES} Files`}
                  size="small"
                  sx={{
                    bgcolor:
                      totalFileCount >= MAX_FILES
                        ? "#FEF2F2"
                        : "#F3E8FF",
                    color:
                      totalFileCount >= MAX_FILES
                        ? "#DC2626"
                        : PRIMARY,
                    fontWeight: 700,
                  }}
                />
              </Stack>

              {/* Previously Uploaded Files */}
              <Typography
                sx={{
                  fontSize: "0.83rem",
                  fontWeight: 700,
                  color: "#6B5A78",
                  mb: 1.2,
                }}
              >
                Previously Uploaded Files
              </Typography>

              {existingFiles.length > 0 ? (
                <Stack spacing={1} sx={{ mb: 2.5 }}>
                  {existingFiles.map((file, index) => {
                    const replacement = replacedFiles[index];
                    const originalName = getFileName(file);

                    const displayName = replacement
                      ? replacement.name
                      : originalName;

                    return (
                      <Box
                        key={`${getFilePath(file)}-${index}`}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1.2,
                          p: 1.3,
                          border: `1px solid ${
                            replacement ? "#C4B5FD" : BORDER
                          }`,
                          borderRadius: 2.5,
                          bgcolor: replacement
                            ? "#F5F3FF"
                            : "#FCF9FF",
                          flexWrap: "wrap",
                        }}
                      >
                        <Avatar
                          sx={{
                            width: 36,
                            height: 36,
                            bgcolor: "#FEE2E2",
                            color: "#DC2626",
                          }}
                        >
                          {displayName.toLowerCase().endsWith(".pdf") ? (
                            <PictureAsPdf fontSize="small" />
                          ) : (
                            <Description fontSize="small" />
                          )}
                        </Avatar>

                        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                          <Typography
                            noWrap
                            sx={{
                              color: PRIMARY,
                              fontWeight: 700,
                              fontSize: "0.85rem",
                            }}
                          >
                            {displayName}
                          </Typography>

                          <Typography
                            variant="caption"
                            color="#9584A2"
                          >
                            {replacement
                              ? `Replacing: ${originalName}`
                              : "Existing uploaded attachment"}
                          </Typography>
                        </Box>

                        <Button
                          component="label"
                          size="small"
                          startIcon={<SwapHoriz />}
                          disabled={updating}
                          sx={{
                            color: BUTTON,
                            bgcolor: "#F3E8FF",
                            borderRadius: 2,
                            textTransform: "none",
                            fontWeight: 700,
                            "&:hover": {
                              bgcolor: "#E9D5FF",
                            },
                          }}
                        >
                          {replacement ? "Change" : "Replace"}

                          <input
                            hidden
                            type="file"
                            accept=".pdf,.doc,.docx"
                            onChange={(event) =>
                              handleReplaceFile(event, index)
                            }
                          />
                        </Button>

                        <IconButton
                          size="small"
                          onClick={() => removeExistingFile(index)}
                          disabled={updating}
                          title="Remove file"
                          sx={{
                            color: "#DC2626",
                            bgcolor: "#FEF2F2",
                            "&:hover": {
                              bgcolor: "#FEE2E2",
                            },
                          }}
                        >
                          <Delete fontSize="small" />
                        </IconButton>
                      </Box>
                    );
                  })}
                </Stack>
              ) : (
                <Box
                  sx={{
                    mb: 2.5,
                    p: 2,
                    borderRadius: 2.5,
                    bgcolor: "#FCF9FF",
                    border: `1px dashed ${BORDER}`,
                    textAlign: "center",
                  }}
                >
                  <Typography color="#9584A2" fontSize="0.85rem">
                    No previously uploaded files found for this order.
                  </Typography>
                </Box>
              )}

              {/* Newly Added Files */}
              {newFiles.length > 0 && (
                <Box sx={{ mb: 2.5 }}>
                  <Typography
                    sx={{
                      fontSize: "0.83rem",
                      fontWeight: 700,
                      color: "#6B5A78",
                      mb: 1.2,
                    }}
                  >
                    Newly Added Files
                  </Typography>

                  <Stack spacing={1}>
                    {newFiles.map((file, index) => (
                      <Box
                        key={`${file.name}-${index}`}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1.2,
                          p: 1.3,
                          border: "1px solid #C4B5FD",
                          borderRadius: 2.5,
                          bgcolor: "#F5F3FF",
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

                        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                          <Typography
                            noWrap
                            sx={{
                              color: PRIMARY,
                              fontWeight: 700,
                              fontSize: "0.85rem",
                            }}
                          >
                            {file.name}
                          </Typography>

                          <Typography
                            variant="caption"
                            color="#9584A2"
                          >
                            {(file.size / 1024 / 1024).toFixed(2)} MB · New file
                          </Typography>
                        </Box>

                        <IconButton
                          size="small"
                          onClick={() => removeNewFile(index)}
                          disabled={updating}
                          sx={{
                            color: "#DC2626",
                            bgcolor: "#FEF2F2",
                          }}
                        >
                          <Delete fontSize="small" />
                        </IconButton>
                      </Box>
                    ))}
                  </Stack>
                </Box>
              )}

              {/* Add New Files */}
              <Button
                component="label"
                fullWidth
                disabled={updating || totalFileCount >= MAX_FILES}
                sx={{
                  minHeight: 105,
                  display: "flex",
                  flexDirection: "column",
                  gap: 0.8,
                  border: "2px dashed #C084FC",
                  borderRadius: 3,
                  bgcolor: "#FCF9FF",
                  color: PRIMARY,
                  textTransform: "none",
                  "&:hover": {
                    bgcolor: "#F3E8FF",
                    borderColor: BUTTON,
                  },
                }}
              >
                <CloudUpload
                  sx={{
                    fontSize: 28,
                    color: BUTTON,
                  }}
                />

                <Typography fontWeight={700} fontSize="0.9rem">
                  {totalFileCount >= MAX_FILES
                    ? "Maximum file limit reached"
                    : "Click to add more documents"}
                </Typography>

                <Typography variant="caption" color="#9584A2">
                  PDF, DOC or DOCX · Maximum {MAX_FILES} files
                </Typography>

                <input
                  hidden
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx"
                  onChange={handleAddFiles}
                />
              </Button>

              <Typography
                sx={{
                  mt: 1.3,
                  fontSize: "0.76rem",
                  color: "#9584A2",
                }}
              >
                Existing files remain unchanged unless you replace or
                remove them. Maximum 5 attachments.
              </Typography>
            </Paper>
          </Stack>
        </DialogContent>

        {/* Footer Buttons */}
        <Divider sx={{ borderColor: BORDER }} />

        <DialogActions
          sx={{
            px: { xs: 2, sm: 3.5 },
            py: 2,
            gap: 1.5,
            bgcolor: "#FFFFFF",
            display: "flex",
            justifyContent: "flex-end",
            flexShrink: 0,
          }}
        >
          <Button
            type="button"
            onClick={onClose}
            disabled={updating}
            variant="outlined"
            sx={{
              color: "#806B91",
              borderColor: "#D8C5E8",
              px: 3,
              borderRadius: 2.5,
              textTransform: "none",
              fontWeight: 700,
              "&:hover": {
                borderColor: BUTTON,
                bgcolor: "#F9F5FF",
              },
            }}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            variant="contained"
            disabled={updating}
            startIcon={updating ? null : <CheckCircle />}
            sx={{
              minWidth: 155,
              px: 2.5,
              py: 1.1,
              borderRadius: 2.5,
              textTransform: "none",
              fontWeight: 700,
              bgcolor: BUTTON,
              "&:hover": {
                bgcolor: "#9333EA",
              },
            }}
          >
            {updating ? (
              <CircularProgress size={21} color="inherit" />
            ) : (
              "Save Changes"
            )}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
