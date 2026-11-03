
import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogContent,
  Divider,
  IconButton,
  Paper,
  Typography,
} from "@mui/material";

import {
  Close,
  AttachFile,
  CalendarMonth,
  Download,
  Subject,
  Payments,
  Description,
} from "@mui/icons-material";

import api from "../../../../services/api";
import { getOrderById } from "../../../../services/orderService";


const OrderDetailsDialog = ({ open, orderId, onClose }) => {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open || !orderId) return;

    let active = true;

    const fetchOrderDetails = async () => {
      try {
        setLoading(true);
        setError("");
        setOrder(null);

        const data = await getOrderById(orderId);

        if (active) {
          setOrder(data.order);
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ||
              "Order details load panna mudiyala."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchOrderDetails();

    return () => {
      active = false;
    };
  }, [open, orderId]);

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatStatus = (status) => {
    if (!status) return "Unknown";

    return status
      .replace(/_/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
      case "delivered":
      case "paid":
        return "success";
      case "in_progress":
        return "info";
      case "cancel":
        return "error";
      default:
        return "warning";
    }
  };

  const getFileUrl = (filePath) => {
    if (!filePath) return "";

    const serverUrl = api.defaults.baseURL.replace(/\/api\/?$/, "");
    const normalizedPath = filePath.replace(/\\/g, "/");
    const relativePath = normalizedPath.startsWith("/")
      ? normalizedPath
      : `/${normalizedPath}`;

    return `${serverUrl}${relativePath}`;
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
      scroll="paper"
      aria-labelledby="order-details-title"
      sx={{
        "& .MuiDialog-paper": {
          borderRadius: 3,
          maxHeight: "90vh",
          backgroundImage: "none",
        },
      }}
    >
      {/* Popup header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          px: { xs: 2, sm: 3 },
          py: 2,
          bgcolor: "#F3E8FF",
          flexShrink: 0,
        }}
      >
        <Box>
          <Typography
            id="order-details-title"
            variant="h6"
            sx={{ color: "#581C87", fontWeight: 800 }}
          >
            Order Details
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Complete assignment information
          </Typography>
        </Box>

        <IconButton
          aria-label="Close order details"
          onClick={onClose}
        >
          <Close />
        </IconButton>
      </Box>

      {/* Popup body */}
      <DialogContent
        dividers
        sx={{
          p: { xs: 2, sm: 3 },
          bgcolor: "#FAF7FF",
        }}
      >
        {loading && (
          <Box
            sx={{
              minHeight: 250,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <CircularProgress sx={{ color: "#A855F7" }} />
          </Box>
        )}

        {!loading && error && (
          <Alert severity="error">{error}</Alert>
        )}

        {!loading && !error && order && (
          <Box sx={{ display: "grid", gap: 2 }}>
            {/* Title and status */}
            <Paper
              variant="outlined"
              sx={{
                p: { xs: 2, sm: 3 },
                borderRadius: 2,
                borderColor: "#E9D5FF",
              }}
            >
              <Typography
                variant="overline"
                sx={{ color: "#7E22CE", fontWeight: 700 }}
              >
                ORDER INFORMATION
              </Typography>

              <Typography
                variant="h5"
                sx={{
                  color: "#581C87",
                  fontWeight: 800,
                  my: 1,
                  overflowWrap: "anywhere",
                }}
              >
                {order.title}
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  gap: 1,
                  flexWrap: "wrap",
                  mt: 2,
                }}
              >
                <Chip
                  label={formatStatus(order.status)}
                  color={getStatusColor(order.status)}
                  size="small"
                />

                <Chip
                  label={`Payment: ${formatStatus(order.paymentStatus)}`}
                  variant="outlined"
                  size="small"
                  sx={{ borderColor: "#D8B4FE", color: "#7E22CE" }}
                />
              </Box>

              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: "block", mt: 2, overflowWrap: "anywhere" }}
              >
                Order ID: {order._id}
              </Typography>
            </Paper>

            {/* Assignment details */}
            <Paper
              variant="outlined"
              sx={{
                p: { xs: 2, sm: 3 },
                borderRadius: 2,
                borderColor: "#E9D5FF",
              }}
            >
              <Typography
                variant="h6"
                sx={{ color: "#581C87", fontWeight: 700, mb: 2 }}
              >
                Assignment Details
              </Typography>

              <Divider sx={{ mb: 2 }} />

              <Box sx={{ display: "grid", gap: 2.5 }}>
                <Box sx={{ display: "flex", gap: 1.5 }}>
                  <Subject sx={{ color: "#A855F7" }} />

                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Subject
                    </Typography>
                    <Typography fontWeight={600}>
                      {order.subject}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: "flex", gap: 1.5 }}>
                  <Description sx={{ color: "#A855F7" }} />

                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="body2" color="text.secondary">
                      Description
                    </Typography>
                    <Typography sx={{ whiteSpace: "pre-wrap" }}>
                      {order.description}
                    </Typography>
                  </Box>
                </Box>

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
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Word Count
                    </Typography>
                    <Typography fontWeight={600}>
                      {Number(order.wordCount).toLocaleString()} words
                    </Typography>
                  </Box>

                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Budget
                    </Typography>
                    <Typography fontWeight={600}>
                      Rs. {Number(order.budget).toLocaleString()}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: "flex", gap: 1.5 }}>
                  <CalendarMonth sx={{ color: "#A855F7" }} />
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Deadline
                    </Typography>
                    <Typography fontWeight={600}>
                      {formatDate(order.deadline)}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: "flex", gap: 1.5 }}>
                  <Payments sx={{ color: "#A855F7" }} />
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Created At
                    </Typography>
                    <Typography fontWeight={600}>
                      {formatDate(order.createdAt)}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Paper>

            {/* Uploaded files */}
            <Paper
              variant="outlined"
              sx={{
                p: { xs: 2, sm: 3 },
                borderRadius: 2,
                borderColor: "#E9D5FF",
              }}
            >
              <Typography
                variant="h6"
                sx={{ color: "#581C87", fontWeight: 700, mb: 2 }}
              >
                Uploaded Files ({order.files?.length || 0})
              </Typography>

              <Divider sx={{ mb: 2 }} />

              {order.files?.length > 0 ? (
                <Box sx={{ display: "grid", gap: 1.5 }}>
                  
                {(order.files || [])
                .filter((file) => file && typeof file === "object")
                .map((file, index) => (
                    <Box
                    key={file._id || file.fileName || index}
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        p: 1.5,
                        border: "1px solid #E9D5FF",
                        borderRadius: 2,
                    }}
                    >
                    <AttachFile sx={{ color: "#A855F7" }} />

                    <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography sx={{ overflowWrap: "anywhere" }}>
                        {file.fileName || "Unnamed file"}
                        </Typography>
                    </Box>

                    {file.filePath && (
                        <Button
                        component="a"
                        href={getFileUrl(file.filePath)}
                        target="_blank"
                        rel="noopener noreferrer"
                        startIcon={<Download />}
                        size="small"
                        >
                        Open
                        </Button>
                    )}
                    </Box>
                ))}

                </Box>
                    ) : (
                        <Alert severity="info">
                        No files uploaded for this order.
                        </Alert>
                    )}
            </Paper>
          </Box>
        )}
      </DialogContent>

      {/* Popup footer */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          p: 2,
          flexShrink: 0,
        }}
      >
        <Button
          variant="contained"
          onClick={onClose}
          sx={{
            bgcolor: "#A855F7",
            textTransform: "none",
            "&:hover": { bgcolor: "#9333EA" },
          }}
        >
          Close
        </Button>
      </Box>
    </Dialog>
  );
};

export default OrderDetailsDialog;
