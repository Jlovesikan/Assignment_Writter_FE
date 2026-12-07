
import { useEffect, useState } from "react";

import {
  Alert,
  Avatar,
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
  AccessTime,
  ReceiptLong,
  MenuBook,
  CheckCircle,
  InsertDriveFile,
} from "@mui/icons-material";

import api from "../../../../services/api";
import { getOrderById } from "../../../../services/orderService";

const PRIMARY = "#581C87";
const BUTTON = "#A855F7";
const PAGE_BG = "#FAF7FF";
const BORDER = "#E9D5FF";

// Reusable Information Card
const InfoCard = ({ icon, label, value, color = BUTTON }) => {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        borderRadius: 3,
        border: `1px solid ${BORDER}`,
        bgcolor: "#FFFFFF",
        minHeight: 100,
        boxSizing: "border-box",
        width: "100%",
        minWidth: 0,
        display: "flex",
        alignItems: "center",
        transition: "all 0.25s ease",
        "&:hover": {
          borderColor: "#C084FC",
          boxShadow: "0 6px 18px rgba(88,28,135,0.08)",
          transform: "translateY(-3px)",
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          width: "100%",
          minWidth: 0,
        }}
      >
        <Avatar
          sx={{
            width: 42,
            height: 42,
            bgcolor: "#F3E8FF",
            color,
            flexShrink: 0,
          }}
        >
          {icon}
        </Avatar>

        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Typography
            sx={{
              fontSize: "0.78rem",
              color: "#8B7A99",
              fontWeight: 600,
              mb: 0.4,
            }}
          >
            {label}
          </Typography>

          <Typography
            sx={{
              color: PRIMARY,
              fontWeight: 800,
              fontSize: "0.95rem",
              overflowWrap: "anywhere",
              lineHeight: 1.5,
            }}
          >
            {value}
          </Typography>
        </Box>
      </Box>
    </Paper>
  );
};

// Format Date
const formatDate = (date) => {
  if (!date) return "Not available";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Not available";
  }

  return parsedDate.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

// Format Status
const formatStatus = (status) => {
  if (!status) return "Unknown";

  return status
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
};

// Status Colors
const getStatusColor = (status) => {
  switch (status) {
    case "completed":
    case "delivered":
    case "paid":
      return {
        bg: "#DCFCE7",
        color: "#15803D",
      };

    case "in_progress":
      return {
        bg: "#E0F2FE",
        color: "#0369A1",
      };

    case "cancel":
      return {
        bg: "#FEE2E2",
        color: "#B91C1C",
      };

    default:
      return {
        bg: "#FEF3C7",
        color: "#B45309",
      };
  }
};

// File URL
const getFileUrl = (filePath) => {
  if (!filePath) return "";

  const serverUrl = api.defaults.baseURL.replace(/\/api\/?$/, "");
  const normalizedPath = filePath.replace(/\\/g, "/");

  const relativePath = normalizedPath.startsWith("/")
    ? normalizedPath
    : `/${normalizedPath}`;

  return `${serverUrl}${relativePath}`;
};

// Main Component
const OrderDetailsDialog = ({ open, orderId, onClose }) => {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch Order Details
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
          setOrder(data?.order || null);
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ||
              "Unable to load order details. Please try again."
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

  const orderStatus = getStatusColor(order?.status);
  const paymentStatus = getStatusColor(order?.paymentStatus);

  const files = Array.isArray(order?.files)
    ? order.files.filter(
        (file) => file && typeof file === "object"
      )
    : [];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
      scroll="paper"
      aria-labelledby="order-details-title"
      slotProps={{
        paper: {
          sx: {
            borderRadius: { xs: 3, sm: 4 },
            overflow: "hidden",
            maxHeight: "92vh",
            background: PAGE_BG,
            boxShadow: "0 24px 70px rgba(40,10,65,0.20)",
          },
        },
      }}
    >
      {/* Header */}
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          px: { xs: 2.5, sm: 3.5 },
          py: 2.5,
          color: "#FFFFFF",
          background:
            "linear-gradient(120deg, #581C87 0%, #7E22CE 55%, #A855F7 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          "&::after": {
            content: '""',
            position: "absolute",
            width: 160,
            height: 160,
            borderRadius: "50%",
            bgcolor: "rgba(255,255,255,0.08)",
            right: -50,
            top: -75,
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            position: "relative",
            zIndex: 1,
          }}
        >
          <Avatar
            sx={{
              width: 48,
              height: 48,
              bgcolor: "rgba(255,255,255,0.18)",
              color: "#FFFFFF",
            }}
          >
            <ReceiptLong />
          </Avatar>

          <Box>
            <Typography
              id="order-details-title"
              variant="h5"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "1.15rem", sm: "1.4rem" },
                color: "#FFFFFF",
              }}
            >
              Order Details
            </Typography>

            <Typography
              sx={{
                fontSize: "0.83rem",
                color: "rgba(255,255,255,0.82)",
                mt: 0.3,
              }}
            >
              Complete assignment information
            </Typography>
          </Box>
        </Box>

        <IconButton
          onClick={onClose}
          aria-label="Close order details"
          sx={{
            position: "relative",
            zIndex: 1,
            color: "#FFFFFF",
            bgcolor: "rgba(255,255,255,0.13)",
            "&:hover": {
              bgcolor: "rgba(255,255,255,0.25)",
            },
          }}
        >
          <Close />
        </IconButton>
      </Box>

      {/* Body */}
      <DialogContent
        sx={{
          p: { xs: 2, sm: 3 },
          bgcolor: PAGE_BG,
        }}
      >
        {loading && (
          <Box
            sx={{
              minHeight: 300,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 2,
            }}
          >
            <CircularProgress sx={{ color: BUTTON }} />

            <Typography
              sx={{
                color: "#8B7A99",
                fontSize: "0.9rem",
              }}
            >
              Loading order details...
            </Typography>
          </Box>
        )}

        {!loading && error && (
          <Alert
            severity="error"
            sx={{ borderRadius: 3 }}
          >
            {error}
          </Alert>
        )}

        {!loading && !error && order && (
          <Box
            sx={{
              display: "grid",
              gap: 2.5,
              minWidth: 0,
            }}
          >
            {/* Order Overview */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2, sm: 3 },
                borderRadius: 3,
                border: `1px solid ${BORDER}`,
                background:
                  "linear-gradient(145deg, #FFFFFF 0%, #FCF9FF 100%)",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 2,
                }}
              >
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography
                    sx={{
                      color: BUTTON,
                      fontWeight: 800,
                      fontSize: "0.72rem",
                      letterSpacing: 1.2,
                      mb: 1,
                    }}
                  >
                    ORDER OVERVIEW
                  </Typography>

                  <Typography
                    variant="h5"
                    sx={{
                      color: PRIMARY,
                      fontWeight: 800,
                      fontSize: {
                        xs: "1.25rem",
                        sm: "1.65rem",
                      },
                      overflowWrap: "anywhere",
                    }}
                  >
                    {order.title || "Untitled Order"}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#8B7A99",
                      fontSize: "0.8rem",
                      mt: 1,
                      overflowWrap: "anywhere",
                    }}
                  >
                    Order ID: {order._id}
                  </Typography>
                </Box>

                <Chip
                  icon={
                    <CheckCircle
                      sx={{ fontSize: "16px !important" }}
                    />
                  }
                  label={formatStatus(order.status)}
                  sx={{
                    bgcolor: orderStatus.bg,
                    color: orderStatus.color,
                    fontWeight: 800,
                    borderRadius: 2,
                    "& .MuiChip-icon": {
                      color: orderStatus.color,
                    },
                  }}
                />
              </Box>

              <Divider
                sx={{
                  my: 2.5,
                  borderColor: BORDER,
                }}
              />

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 1.5,
                }}
              >
                <Typography
                  sx={{
                    color: "#8B7A99",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                  }}
                >
                  Payment Status
                </Typography>

                <Chip
                  label={formatStatus(order.paymentStatus)}
                  size="small"
                  sx={{
                    bgcolor: paymentStatus.bg,
                    color: paymentStatus.color,
                    fontWeight: 700,
                  }}
                />
              </Box>
            </Paper>

            {/* Assignment Information */}
            <Box sx={{ minWidth: 0 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  mb: 1.8,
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
                  <MenuBook fontSize="small" />
                </Avatar>

                <Typography
                  variant="h6"
                  sx={{
                    color: PRIMARY,
                    fontWeight: 800,
                    fontSize: "1.05rem",
                  }}
                >
                  Assignment Information
                </Typography>
              </Box>

              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2, sm: 3, md: 4 },
                  borderRadius: 3,
                  border: `1px solid ${BORDER}`,
                  bgcolor: "#FFFFFF",
                  minWidth: 0,
                }}
              >
                {/* Subject */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 1.5,
                    mb: 2.5,
                  }}
                >
                  <Avatar
                    sx={{
                      width: 38,
                      height: 38,
                      bgcolor: "#F3E8FF",
                      color: BUTTON,
                      flexShrink: 0,
                    }}
                  >
                    <Subject fontSize="small" />
                  </Avatar>

                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      sx={{
                        color: "#8B7A99",
                        fontSize: "0.78rem",
                        fontWeight: 600,
                      }}
                    >
                      Subject
                    </Typography>

                    <Typography
                      sx={{
                        color: PRIMARY,
                        fontWeight: 700,
                        mt: 0.4,
                        overflowWrap: "anywhere",
                      }}
                    >
                      {order.subject || "Not specified"}
                    </Typography>
                  </Box>
                </Box>

                <Divider
                  sx={{
                    mb: 2.5,
                    borderColor: "#F3E8FF",
                  }}
                />

                {/* Description */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 1.5,
                    mb: 2.5,
                  }}
                >
                  <Avatar
                    sx={{
                      width: 38,
                      height: 38,
                      bgcolor: "#F3E8FF",
                      color: BUTTON,
                      flexShrink: 0,
                    }}
                  >
                    <Description fontSize="small" />
                  </Avatar>

                  <Box sx={{ minWidth: 0, flex: 1 }}>
                    <Typography
                      sx={{
                        color: "#8B7A99",
                        fontSize: "0.78rem",
                        fontWeight: 600,
                        mb: 0.5,
                      }}
                    >
                      Description
                    </Typography>

                    <Typography
                      sx={{
                        color: "#51415D",
                        fontSize: "0.9rem",
                        lineHeight: 1.8,
                        whiteSpace: "pre-wrap",
                        overflowWrap: "anywhere",
                      }}
                    >
                      {order.description ||
                        "No description provided."}
                    </Typography>
                  </Box>
                </Box>

                <Divider
                  sx={{
                    mb: 2.5,
                    borderColor: "#F3E8FF",
                  }}
                />

                {/* Information Cards */}
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "minmax(0, 1fr)",
                      sm: "repeat(2, minmax(0, 1fr))",
                    },
                    gridAutoRows: "minmax(100px, auto)",
                    gap: 2,
                    width: "100%",
                    minWidth: 0,
                    alignItems: "stretch",
                  }}
                >
                  <InfoCard
                    icon={<MenuBook />}
                    label="Word Count"
                    value={`${Number(
                      order.wordCount || 0
                    ).toLocaleString()} words`}
                  />

                  <InfoCard
                    icon={<Payments />}
                    label="Budget"
                    value={`LKR ${Number(
                      order.budget || 0
                    ).toLocaleString("en-LK")}`}
                  />

                  <InfoCard
                    icon={<CalendarMonth />}
                    label="Deadline"
                    value={formatDate(order.deadline)}
                  />

                  <InfoCard
                    icon={<AccessTime />}
                    label="Created At"
                    value={formatDate(order.createdAt)}
                  />
                </Box>
              </Paper>
            </Box>

            {/* Uploaded Files */}
            <Box sx={{ minWidth: 0 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 1,
                  mb: 1.8,
                  flexWrap: "wrap",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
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

                  <Typography
                    variant="h6"
                    sx={{
                      color: PRIMARY,
                      fontWeight: 800,
                      fontSize: "1.05rem",
                    }}
                  >
                    Uploaded Files
                  </Typography>
                </Box>

                <Chip
                  label={`${files.length} Files`}
                  size="small"
                  sx={{
                    bgcolor: "#F3E8FF",
                    color: PRIMARY,
                    fontWeight: 700,
                  }}
                />
              </Box>

              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2, sm: 3 },
                  borderRadius: 3,
                  border: `1px solid ${BORDER}`,
                  bgcolor: "#FFFFFF",
                }}
              >
                {files.length > 0 ? (
                  <Box
                    sx={{
                      display: "grid",
                      gap: 1.5,
                    }}
                  >
                    {files.map((file, index) => (
                      <Box
                        key={
                          file._id ||
                          file.fileName ||
                          index
                        }
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1.5,
                          p: 1.5,
                          borderRadius: 2.5,
                          border: `1px solid ${BORDER}`,
                          bgcolor: "#FCF9FF",
                          minWidth: 0,
                          transition: "all 0.2s ease",
                          "&:hover": {
                            borderColor: "#C084FC",
                            bgcolor: "#F8F2FF",
                          },
                        }}
                      >
                        <Avatar
                          sx={{
                            width: 42,
                            height: 42,
                            bgcolor: "#F3E8FF",
                            color: BUTTON,
                            flexShrink: 0,
                          }}
                        >
                          <InsertDriveFile />
                        </Avatar>

                        <Box
                          sx={{
                            flex: 1,
                            minWidth: 0,
                          }}
                        >
                          <Typography
                            sx={{
                              color: PRIMARY,
                              fontWeight: 700,
                              fontSize: "0.88rem",
                              overflowWrap: "anywhere",
                            }}
                          >
                            {file.fileName || "Unnamed file"}
                          </Typography>

                          <Typography
                            sx={{
                              color: "#9B8AA8",
                              fontSize: "0.75rem",
                              mt: 0.3,
                            }}
                          >
                            Assignment attachment
                          </Typography>
                        </Box>

                        {file.filePath && (
                          <Button
                            component="a"
                            href={getFileUrl(file.filePath)}
                            target="_blank"
                            rel="noopener noreferrer"
                            size="small"
                            startIcon={<Download />}
                            sx={{
                              color: PRIMARY,
                              bgcolor: "#F3E8FF",
                              borderRadius: 2,
                              textTransform: "none",
                              fontWeight: 700,
                              minWidth: "auto",
                              flexShrink: 0,
                              "&:hover": {
                                bgcolor: "#E9D5FF",
                              },
                            }}
                          >
                            Open
                          </Button>
                        )}
                      </Box>
                    ))}
                  </Box>
                ) : (
                  <Box
                    sx={{
                      py: 3,
                      textAlign: "center",
                    }}
                  >
                    <Avatar
                      sx={{
                        width: 55,
                        height: 55,
                        mx: "auto",
                        mb: 1.5,
                        bgcolor: "#F3E8FF",
                        color: "#A78BB9",
                      }}
                    >
                      <AttachFile />
                    </Avatar>

                    <Typography
                      sx={{
                        color: PRIMARY,
                        fontWeight: 700,
                      }}
                    >
                      No Files Uploaded
                    </Typography>

                    <Typography
                      sx={{
                        color: "#9584A2",
                        fontSize: "0.83rem",
                        mt: 0.5,
                      }}
                    >
                      No attachments are available for this order.
                    </Typography>
                  </Box>
                )}
              </Paper>
            </Box>
          </Box>
        )}
      </DialogContent>

      {/* Footer */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          p: { xs: 2, sm: 2.5 },
          borderTop: `1px solid ${BORDER}`,
          bgcolor: "#FFFFFF",
        }}
      >
        <Button
          variant="contained"
          onClick={onClose}
          sx={{
            minWidth: 110,
            py: 1,
            px: 3,
            borderRadius: 2.5,
            bgcolor: BUTTON,
            color: "#FFFFFF",
            textTransform: "none",
            fontWeight: 700,
            boxShadow: "0 5px 15px rgba(168,85,247,0.2)",
            "&:hover": {
              bgcolor: "#9333EA",
              boxShadow: "0 7px 18px rgba(168,85,247,0.28)",
            },
          }}
        >
          Close
        </Button>
      </Box>
    </Dialog>
  );
};

export default OrderDetailsDialog;
