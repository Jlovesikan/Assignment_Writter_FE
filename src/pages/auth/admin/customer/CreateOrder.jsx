
import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";

import { Close, CloudUpload } from "@mui/icons-material";
import { createOrder } from "../../../../services/orderService";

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
      setFiles([]);
      event.target.value = "";
      return;
    }

    if (selected.some((file) => !valid.test(file.name))) {
      setError("PDF, DOC, DOCX files mattum upload pannunga.");
      setFiles([]);
      event.target.value = "";
      return;
    }

    setError("");
    setFiles(selected);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (new Date(form.deadline) <= new Date()) {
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
      onClose={() => {
        if (!loading) {
          setError("");
          onClose();
        }
      }}
      fullWidth
      maxWidth="md"
      scroll="paper"
      sx={{
        "& .MuiDialog-paper": {
          borderRadius: "16px",
          maxHeight: "90vh",
          height: "auto",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          backgroundImage: "none",
        },
      }}
    >
      {/* Popup Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          bgcolor: "#F3E8FF",
          px: { xs: 2, sm: 3 },
          py: 2,
          flexShrink: 0,
        }}
      >
        <Box>
          <Typography
            variant="h6"
            sx={{
              color: "#581C87",
              fontWeight: 700,
            }}
          >
            Create New Order
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Enter your assignment details
          </Typography>
        </Box>

        <IconButton
          aria-label="Close dialog"
          disabled={loading}
          onClick={() => {
            setError("");
            onClose();
          }}
        >
          <Close />
        </IconButton>
      </Box>

      {/* Order Form */}
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          display: "flex",
          flexDirection: "column",
          flex: "1 1 auto",
          minHeight: 0,
          overflow: "hidden",
        }}
      >
        {/* Scrollable Content */}
        <DialogContent
          dividers
          sx={{
            overflowY: "auto",
            flex: "1 1 auto",
            minHeight: 0,
            scrollbarGutter: "stable",
          }}
        >
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Box sx={{ display: "grid", gap: 2 }}>
            <TextField
              label="Order Title"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              fullWidth
            />

            <TextField
              label="Subject"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              required
              fullWidth
            />

            <TextField
              label="Description"
              name="description"
              value={form.description}
              onChange={handleChange}
              required
              fullWidth
              multiline
              minRows={3}
            />

            <TextField
              label="Deadline"
              name="deadline"
              type="datetime-local"
              value={form.deadline}
              onChange={handleChange}
              required
              fullWidth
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
                required
                fullWidth
                slotProps={{
                  htmlInput: { min: 1 },
                }}
              />

              <TextField
                label="Budget"
                name="budget"
                type="number"
                value={form.budget}
                onChange={handleChange}
                required
                fullWidth
                slotProps={{
                  htmlInput: {
                    min: 1,
                    step: "0.01",
                  },
                }}
              />
            </Box>

            <Button
              component="label"
              variant="outlined"
              startIcon={<CloudUpload />}
              sx={{
                py: 1.5,
                borderStyle: "dashed",
                borderColor: "#A855F7",
                color: "#7E22CE",
                textTransform: "none",
                borderRadius: 2,
              }}
            >
              Upload PDF / DOC / DOCX

              <input
                hidden
                type="file"
                multiple
                accept=".pdf,.doc,.docx"
                onChange={handleFiles}
              />
            </Button>

            {files.map((file, index) => (
              <Typography
                key={`${file.name}-${index}`}
                variant="body2"
                sx={{
                  color: "#581C87",
                  overflowWrap: "anywhere",
                }}
              >
                {index + 1}. {file.name}
              </Typography>
            ))}

            <Typography variant="caption" color="text.secondary">
              Maximum 5 files.
            </Typography>
          </Box>
        </DialogContent>

        {/* Fixed Footer Buttons */}
        <DialogActions
          sx={{
            p: 2.5,
            gap: 1,
            flexShrink: 0,
            bgcolor: "#FFFFFF",
            borderBottomLeftRadius: "16px",
            borderBottomRightRadius: "16px",
          }}
        >
          <Button
            onClick={onClose}
            disabled={loading}
            sx={{
              color: "#7E22CE",
              textTransform: "none",
            }}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            variant="contained"
            disabled={loading}
            sx={{
              bgcolor: "#A855F7",
              textTransform: "none",
              borderRadius: 2,
              "&:hover": {
                bgcolor: "#9333EA",
              },
            }}
          >
            {loading ? (
              <CircularProgress size={22} color="inherit" />
            ) : (
              "Submit Order"
            )}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default CreateOrder;
