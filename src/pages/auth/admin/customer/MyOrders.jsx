
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Snackbar,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import {
  ArrowBack,
  Assignment,
  CheckCircle,
  AccessTime,
  Refresh,
  ReceiptLong,
  Visibility,
  Work,
  TrendingUp,
  CalendarMonth,
  Edit,
  Close,
} from "@mui/icons-material";

import {
  getMyOrders,
  cancelOrder,
} from "../../../../services/orderService";

import OrderDetailsDialog from "./OrderDetailsDialog";
import UpdateOrder from "./UpdateOrder";

const PRIMARY = "#581C87";
const BUTTON = "#A855F7";
const PAGE_BG = "#FAF7FF";
const BORDER = "#E9D5FF";

const statusConfig = {
  pending: {
    label: "Pending",
    color: "warning",
    bg: "#FFF7E6",
    text: "#B45309",
  },
  in_progress: {
    label: "In Progress",
    color: "info",
    bg: "#E0F2FE",
    text: "#0369A1",
  },
  completed: {
    label: "Completed",
    color: "success",
    bg: "#DCFCE7",
    text: "#15803D",
  },
  delivered: {
    label: "Delivered",
    color: "success",
    bg: "#DCFCE7",
    text: "#15803D",
  },
  cancel: {
    label: "Cancelled",
    color: "error",
    bg: "#FEE2E2",
    text: "#B91C1C",
  },
};

const formatDate = (date) => {
  if (!date) return "Not set";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "Not set";

  return parsedDate.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatBudget = (budget) => {
  if (budget === null || budget === undefined || budget === "") {
    return "Not set";
  }

  const amount = Number(budget);

  if (!Number.isFinite(amount)) return String(budget);

  return `LKR ${amount.toLocaleString("en-LK")}`;
};

const getStatus = (status) => {
  return (
    statusConfig[status] || {
      label: status || "Unknown",
      color: "default",
      bg: "#F3F4F6",
      text: "#4B5563",
    }
  );
};

export default function Myorders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const [filterStatus, setFilterStatus] = useState("all");

  // View details
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  // Update popup
  const [editOpen, setEditOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Cancel popup
  const [cancelOpen, setCancelOpen] = useState(false);
  const [cancellingOrder, setCancellingOrder] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  const [successMessage, setSuccessMessage] = useState("");

  // Fetch orders
  const fetchAllOrders = async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
      setError("");
    } else {
      setLoading(true);
    }

    try {
      const data = await getMyOrders();

      const orderList = Array.isArray(data)
        ? data
        : Array.isArray(data?.orders)
          ? data.orders
          : Array.isArray(data?.data?.orders)
            ? data.data.orders
            : [];

      setOrders(orderList);
      setError("");
    } catch (err) {
      console.error("Failed to fetch orders:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load your orders. Please try again."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    const fetchAllOrders = async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
      setError("");
    } else {
      setLoading(true);
    }

    try {
      const data = await getMyOrders();

      const orderList = Array.isArray(data)
        ? data
        : Array.isArray(data?.orders)
          ? data.orders
          : Array.isArray(data?.data?.orders)
            ? data.data.orders
            : [];

      setOrders(orderList);
      setError("");
    } catch (err) {
      console.error("Failed to fetch orders:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load your orders. Please try again."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };
    fetchAllOrders();
  }, []);

  // Filter orders
  const filteredOrders = useMemo(() => {
    if (filterStatus === "all") return orders;

    if (filterStatus === "completed") {
      return orders.filter(
        (order) =>
          order.status === "completed" ||
          order.status === "delivered"
      );
    }

    return orders.filter((order) => order.status === filterStatus);
  }, [orders, filterStatus]);

  const getCount = (status) => {
    if (status === "all") return orders.length;

    if (status === "completed") {
      return orders.filter(
        (order) =>
          order.status === "completed" ||
          order.status === "delivered"
      ).length;
    }

    return orders.filter((order) => order.status === status).length;
  };

  const summaryCards = [
    {
      title: "Total Orders",
      value: getCount("all"),
      icon: <Assignment />,
      color: "#7C3AED",
      bg: "#F3E8FF",
    },
    {
      title: "Pending",
      value: getCount("pending"),
      icon: <AccessTime />,
      color: "#D97706",
      bg: "#FEF3C7",
    },
    {
      title: "In Progress",
      value: getCount("in_progress"),
      icon: <Work />,
      color: "#0284C7",
      bg: "#E0F2FE",
    },
    {
      title: "Completed",
      value: getCount("completed"),
      icon: <CheckCircle />,
      color: "#16A34A",
      bg: "#DCFCE7",
    },
  ];

  // View details
  const openOrderDetails = (orderId) => {
    setSelectedOrderId(orderId);
    setDetailsOpen(true);
  };

  const closeOrderDetails = () => {
    setDetailsOpen(false);
    setSelectedOrderId(null);
  };

  // Open UpdateOrder popup
  const openEditDialog = (order) => {
    if (order.status !== "pending") return;

    setSelectedOrder(order);
    setEditOpen(true);
  };

  const closeEditDialog = () => {
    setEditOpen(false);
    setSelectedOrder(null);
  };

  // After successful update
  const handleUpdateSuccess = async () => {
    setEditOpen(false);
    setSelectedOrder(null);

    setSuccessMessage("Order and files updated successfully!");

    await fetchAllOrders(true);
  };

  // Cancel order
  const openCancelDialog = (order) => {
    if (order.status !== "pending") return;

    setCancellingOrder(order);
    setCancelOpen(true);
  };

  const closeCancelDialog = () => {
    if (cancelling) return;

    setCancelOpen(false);
    setCancellingOrder(null);
  };

  const handleCancelOrder = async () => {
    if (!cancellingOrder?._id) return;

    try {
      setCancelling(true);

      await cancelOrder(cancellingOrder._id);

      setCancelOpen(false);
      setCancellingOrder(null);

      setSuccessMessage("Order cancelled successfully!");

      await fetchAllOrders(true);
    } catch (err) {
      console.error("Order cancellation failed:", err);

      setSuccessMessage(
        err.response?.data?.message ||
          "Unable to cancel order. Please try again."
      );
    } finally {
      setCancelling(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: PAGE_BG,
        py: { xs: 3, md: 5 },
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2.5, md: 3.5 },
            mb: 4,
            borderRadius: 4,
            color: "#FFFFFF",
            background:
              "linear-gradient(120deg, #581C87 0%, #7E22CE 55%, #A855F7 100%)",
            boxShadow: "0 12px 30px rgba(88,28,135,0.18)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { xs: "flex-start", sm: "center" },
              justifyContent: "space-between",
              gap: 2,
              position: "relative",
              zIndex: 1,
            }}
          >
            <Box>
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
                    bgcolor: "rgba(255,255,255,0.18)",
                    color: "#FFF",
                    width: 42,
                    height: 42,
                  }}
                >
                  <ReceiptLong />
                </Avatar>

                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 800,
                    fontSize: { xs: "1.55rem", md: "2rem" },
                    color: "#FFF",
                  }}
                >
                  My Orders
                </Typography>
              </Stack>

              <Typography
                sx={{
                  mt: 1.2,
                  color: "rgba(255,255,255,0.85)",
                  fontSize: "0.95rem",
                }}
              >
                Manage and track all your assignment orders in one place.
              </Typography>
            </Box>

            <Stack
              direction="row"
              spacing={1.2}
              sx={{ width: { xs: "100%", sm: "auto" } }}
            >
              <Button
                variant="outlined"
                startIcon={<ArrowBack />}
                onClick={() => navigate("/dashboard")}
                sx={{
                  flex: { xs: 1, sm: "initial" },
                  color: "#FFF",
                  borderColor: "rgba(255,255,255,0.55)",
                  textTransform: "none",
                  borderRadius: 2.5,
                  px: 2,
                  "&:hover": {
                    bgcolor: "rgba(255,255,255,0.12)",
                    borderColor: "#FFF",
                  },
                }}
              >
                Dashboard
              </Button>

              <Button
                variant="contained"
                startIcon={
                  refreshing ? (
                    <CircularProgress size={16} color="inherit" />
                  ) : (
                    <Refresh />
                  )
                }
                onClick={() => fetchAllOrders(true)}
                disabled={loading || refreshing}
                sx={{
                  flex: { xs: 1, sm: "initial" },
                  bgcolor: "#FFF",
                  color: PRIMARY,
                  textTransform: "none",
                  borderRadius: 2.5,
                  px: 2,
                  boxShadow: "none",
                  "&:hover": {
                    bgcolor: "#F3E8FF",
                    boxShadow: "none",
                  },
                }}
              >
                {refreshing ? "Refreshing" : "Refresh"}
              </Button>
            </Stack>
          </Box>
        </Paper>

        {/* Summary Cards */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(2, minmax(0, 1fr))",
              md: "repeat(4, minmax(0, 1fr))",
            },
            gap: { xs: 1.5, md: 2.5 },
            mb: 4,
          }}
        >
          {summaryCards.map((item) => (
            <Card
              key={item.title}
              elevation={0}
              sx={{
                border: `1px solid ${BORDER}`,
                borderRadius: 3.5,
                background:
                  "linear-gradient(145deg, #FFFFFF 0%, #FCF9FF 100%)",
                boxShadow: "0 5px 18px rgba(88,28,135,0.05)",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-5px)",
                  boxShadow: "0 12px 28px rgba(88,28,135,0.12)",
                  borderColor: "#C084FC",
                },
              }}
            >
              <CardContent
                sx={{
                  p: { xs: 2, md: 2.5 },
                  "&:last-child": { pb: 2.5 },
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 1,
                  }}
                >
                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      sx={{
                        color: "#806B91",
                        fontSize: { xs: "0.78rem", md: "0.88rem" },
                        fontWeight: 600,
                      }}
                    >
                      {item.title}
                    </Typography>

                    <Typography
                      sx={{
                        mt: 1,
                        color: PRIMARY,
                        fontSize: { xs: "1.65rem", md: "2rem" },
                        fontWeight: 800,
                        lineHeight: 1.2,
                      }}
                    >
                      {item.value}
                    </Typography>
                  </Box>

                  <Avatar
                    sx={{
                      bgcolor: item.bg,
                      color: item.color,
                      width: { xs: 40, md: 48 },
                      height: { xs: 40, md: 48 },
                    }}
                  >
                    {item.icon}
                  </Avatar>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* Orders Section */}
        <Paper
          elevation={0}
          sx={{
            border: `1px solid ${BORDER}`,
            borderRadius: 4,
            overflow: "hidden",
            background: "#FFFFFF",
            boxShadow: "0 8px 28px rgba(88,28,135,0.06)",
          }}
        >
          <Box
            sx={{
              p: { xs: 2, md: 3 },
              display: "flex",
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", sm: "center" },
              flexDirection: { xs: "column", sm: "row" },
              gap: 2,
              borderBottom: `1px solid ${BORDER}`,
            }}
          >
            <Box>
                <Stack 
                direction="row" 
                sx={{
                    display:"flex",
                    alignItems:"center",
                  }} 
                spacing={1}
                >
                <Avatar
                  sx={{
                    bgcolor: "#F3E8FF",
                    color: BUTTON,
                    width: 36,
                    height: 36,
                  }}
                >
                  <TrendingUp fontSize="small" />
                </Avatar>

                <Typography
                  variant="h6"
                  sx={{ color: PRIMARY, fontWeight: 800 }}
                >
                  All Orders
                </Typography>
              </Stack>

              <Typography
                variant="body2"
                sx={{ mt: 0.8, color: "#8B7A99" }}
              >
                {filteredOrders.length} order(s) found
              </Typography>
            </Box>

            <FormControl
              size="small"
              sx={{
                minWidth: { xs: "100%", sm: 190 },
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2.5,
                  bgcolor: "#FCF9FF",
                  "& fieldset": { borderColor: BORDER },
                  "&:hover fieldset": { borderColor: "#C084FC" },
                  "&.Mui-focused fieldset": { borderColor: BUTTON },
                },
              }}
            >
              <InputLabel id="order-status-filter">
                Filter Status
              </InputLabel>

              <Select
                labelId="order-status-filter"
                value={filterStatus}
                label="Filter Status"
                onChange={(event) => setFilterStatus(event.target.value)}
              >
                <MenuItem value="all">All Orders</MenuItem>
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="in_progress">In Progress</MenuItem>
                <MenuItem value="completed">Completed</MenuItem>
                <MenuItem value="delivered">Delivered</MenuItem>
                <MenuItem value="cancel">Cancelled</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {error && (
            <Box sx={{ p: 2 }}>
              <Alert
                severity="error"
                action={
                  <Button
                    size="small"
                    color="inherit"
                    onClick={() => fetchAllOrders(true)}
                  >
                    Retry
                  </Button>
                }
                sx={{ borderRadius: 2 }}
              >
                {error}
              </Alert>
            </Box>
          )}

          {loading ? (
            <Box
              sx={{
                py: 9,
                display: "flex",
                justifyContent: "center",
              }}
            >
              <CircularProgress sx={{ color: BUTTON }} />
            </Box>
          ) : !error && filteredOrders.length === 0 ? (
            <Box
              sx={{
                py: { xs: 6, md: 9 },
                px: 2,
                textAlign: "center",
              }}
            >
              <Avatar
                sx={{
                  width: 75,
                  height: 75,
                  bgcolor: "#F3E8FF",
                  color: "#A855F7",
                  mx: "auto",
                  mb: 2,
                }}
              >
                <ReceiptLong sx={{ fontSize: 38 }} />
              </Avatar>

              <Typography
                variant="h6"
                sx={{ color: PRIMARY, fontWeight: 800 }}
              >
                {orders.length === 0 ? "No Orders Yet" : "No Orders Found"}
              </Typography>

              <Typography
                sx={{
                  mt: 1,
                  mb: 3,
                  color: "#8B7A99",
                  fontSize: "0.9rem",
                }}
              >
                {orders.length === 0
                  ? "Create your first assignment order to get started."
                  : "Try selecting a different status filter."}
              </Typography>

              {orders.length === 0 && (
                <Button
                  variant="contained"
                  onClick={() => navigate("/orders/create")}
                  sx={{
                    bgcolor: BUTTON,
                    px: 3,
                    py: 1.1,
                    borderRadius: 2.5,
                    textTransform: "none",
                    fontWeight: 700,
                    "&:hover": { bgcolor: "#9333EA" },
                  }}
                >
                  Create New Order
                </Button>
              )}
            </Box>
          ) : (
            <TableContainer sx={{ width: "100%", overflowX: "auto" }}>
              <Table sx={{ minWidth: 1050 }}>
                <TableHead>
                  <TableRow
                    sx={{
                      bgcolor: "#F8F2FF",
                      "& th": {
                        color: PRIMARY,
                        fontWeight: 800,
                        fontSize: "0.82rem",
                        whiteSpace: "nowrap",
                        py: 2,
                      },
                    }}
                  >
                    <TableCell>Order Details</TableCell>
                    <TableCell>Subject</TableCell>
                    <TableCell>Deadline</TableCell>
                    <TableCell>Budget</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell align="center">Action</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {filteredOrders.map((order) => {
                    const status = getStatus(order.status);
                    const isPending = order.status === "pending";

                    return (
                      <TableRow
                        key={order._id}
                        hover
                        onClick={() => openOrderDetails(order._id)}
                        sx={{
                          cursor: "pointer",
                          "&:hover": { bgcolor: "#FCF9FF" },
                          "& td": {
                            borderBottom: "1px solid #F3E8FF",
                            py: 2,
                          },
                        }}
                      >
                        <TableCell>
                          <Typography
                            sx={{
                              color: PRIMARY,
                              fontWeight: 700,
                              minWidth: 150,
                              fontSize: "0.9rem",
                            }}
                          >
                            {order.title || "Untitled Order"}
                          </Typography>

                            <Stack 
                          direction="row" 
                          sx={{
                              display:"flex",
                              alignItems:"center",
                              mt:0.6,
                            }} 
                          spacing={1}
                          >
                            <CalendarMonth
                              sx={{ fontSize: 13, color: "#A78BB9" }}
                            />
                            <Typography
                              variant="caption"
                              sx={{ color: "#9584A2" }}
                            >
                              {formatDate(order.createdAt)}
                            </Typography>
                          </Stack>
                        </TableCell>

                        <TableCell>
                          <Typography
                            sx={{ color: "#5B4768", fontSize: "0.88rem" }}
                          >
                            {order.subject || "N/A"}
                          </Typography>
                        </TableCell>

                        <TableCell sx={{ whiteSpace: "nowrap" }}>
                          <Typography
                            sx={{ color: "#5B4768", fontSize: "0.88rem" }}
                          >
                            {formatDate(order.deadline)}
                          </Typography>
                        </TableCell>

                        <TableCell sx={{ whiteSpace: "nowrap" }}>
                          <Typography
                            sx={{
                              color: PRIMARY,
                              fontWeight: 700,
                              fontSize: "0.88rem",
                            }}
                          >
                            {formatBudget(order.budget)}
                          </Typography>
                        </TableCell>

                        <TableCell>
                          <Chip
                            label={status.label}
                            color={status.color}
                            size="small"
                            sx={{
                              bgcolor: status.bg,
                              color: status.text,
                              fontWeight: 700,
                              borderRadius: 2,
                              minWidth: 90,
                            }}
                          />
                        </TableCell>

                        <TableCell align="center">
                          <Stack
                         
                            sx={{
                              display:"flex",
                            flexDirection:"row",
                            justifyContent:"center",
                            alignItems:"center",
                             gap:2
                            }}
                          >
                            <Button
                              size="small"
                              variant="outlined"
                              startIcon={<Visibility />}
                              onClick={(event) => {
                                event.stopPropagation();
                                openOrderDetails(order._id);
                              }}
                              sx={{
                                color: PRIMARY,
                                borderColor: "#D8B4FE",
                                borderRadius: 2,
                                textTransform: "none",
                                fontWeight: 600,
                                whiteSpace: "nowrap",
                                "&:hover": {
                                  bgcolor: "#F3E8FF",
                                  borderColor: BUTTON,
                                },
                              }}
                            >
                              View
                            </Button>

                            {isPending && (
                              <>
                                <IconButton
                                  size="small"
                                  title="Edit Order"
                                  onClick={(event) => {
                                    event.stopPropagation();
                                    openEditDialog(order);
     
                                  }}
                                  sx={{
                                    color: BUTTON,
                                    width:"70px",
                                    bgcolor: "#F3E8FF",
                                    borderRadius: 2,
                                    "&:hover": { bgcolor: "#E9D5FF" },
                                  }}
                                >
                                  <Edit fontSize="small" />
                                </IconButton>

                                <Button
                                  size="small"
                                  variant="outlined"
                                  onClick={(event) => {
                                    event.stopPropagation();
                                    openCancelDialog(order);
                                  }}
                                  sx={{
                                    color: "#DC2626",
                                    borderColor: "#FECACA",
                                    borderRadius: 2,
                                    textTransform: "none",
                                    fontWeight: 600,
                                    whiteSpace: "nowrap",
                                    "&:hover": {
                                      bgcolor: "#FEF2F2",
                                      borderColor: "#DC2626",
                                    },
                                  }}
                                >
                                  Cancel
                                </Button>
                              </>
                            )}
                          </Stack>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Paper>

        {/* View Details Popup */}
        <OrderDetailsDialog
          open={detailsOpen}
          orderId={selectedOrderId}
          onClose={closeOrderDetails}
        />

        {/* Separate Update Order Popup */}
        <UpdateOrder
          open={editOpen}
          order={selectedOrder}
          onClose={closeEditDialog}
          onSuccess={handleUpdateSuccess}
        />

        {/* Cancel Confirmation Popup */}
        <Dialog
          open={cancelOpen}
          onClose={closeCancelDialog}
          maxWidth="xs"
          fullWidth
          slotProps={{
            paper: {
              sx: {
                borderRadius: 3.5,
                p: 1,
              },
            },
          }}
        >
          <DialogTitle sx={{ pb: 1 }}>
            <Stack 
            direction="row" 
            sx={{
                display:"flex",
                alignItems:"center",
              }} 
            spacing={1}
            >
              <Avatar
                sx={{
                  bgcolor: "#FEE2E2",
                  color: "#DC2626",
                  width: 40,
                  height: 40,
                }}
              >
                <Close />
              </Avatar>

              <Typography
                sx={{
                  color: PRIMARY,
                  fontWeight: 800,
                  fontSize: "1.1rem",
                }}
              >
                Cancel Order?
              </Typography>
            </Stack>
          </DialogTitle>

          <DialogContent>
            <Typography sx={{ color: "#6B5A78", lineHeight: 1.7 }}>
              Are you sure you want to cancel this order?
            </Typography>

            {cancellingOrder && (
              <Paper
                elevation={0}
                sx={{
                  mt: 2,
                  p: 2,
                  borderRadius: 2.5,
                  bgcolor: "#FCF9FF",
                  border: `1px solid ${BORDER}`,
                }}
              >
                <Typography
                  sx={{
                    color: PRIMARY,
                    fontWeight: 700,
                    fontSize: "0.92rem",
                  }}
                >
                  {cancellingOrder.title}
                </Typography>

                <Typography
                  sx={{
                    mt: 0.5,
                    color: "#8B7A99",
                    fontSize: "0.82rem",
                  }}
                >
                  {cancellingOrder.subject}
                </Typography>
              </Paper>
            )}

            <Typography sx={{ mt: 2, color: "#DC2626", fontSize: "0.82rem" }}>
              This action will change the order status to Cancelled.
            </Typography>
          </DialogContent>

          <DialogActions sx={{ px: 2.5, pb: 2 }}>
            <Button
              onClick={closeCancelDialog}
              disabled={cancelling}
              sx={{ color: "#806B91", textTransform: "none" }}
            >
              Keep Order
            </Button>

            <Button
              variant="contained"
              onClick={handleCancelOrder}
              disabled={cancelling}
              sx={{
                bgcolor: "#DC2626",
                borderRadius: 2,
                px: 2.5,
                textTransform: "none",
                fontWeight: 700,
                boxShadow: "none",
                "&:hover": {
                  bgcolor: "#B91C1C",
                  boxShadow: "none",
                },
              }}
            >
              {cancelling ? (
                <CircularProgress size={20} color="inherit" />
              ) : (
                "Yes, Cancel Order"
              )}
            </Button>
          </DialogActions>
        </Dialog>

       {/* Notifications */}
      <Snackbar
        open={Boolean(successMessage)}
        autoHideDuration={4000}
        onClose={() => setSuccessMessage("")}
        anchorOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
        sx={{
          top: "50% !important",
          left: "50% !important",
          transform: "translate(-50%, -50%)",
        }}
      >
        <Alert
          onClose={() => setSuccessMessage("")}
          severity={
            successMessage.toLowerCase().includes("unable")
              ? "error"
              : "success"
          }
          variant="filled"
          sx={{
            borderRadius: 2,
            minWidth: 280,
            boxShadow: "0 8px 25px rgba(0,0,0,0.18)",
          }}
        >
          {successMessage}
        </Alert>
      </Snackbar>
       
      </Container>
    </Box>
  );
}
