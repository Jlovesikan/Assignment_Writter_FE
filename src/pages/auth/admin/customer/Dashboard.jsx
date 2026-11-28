
import { useEffect, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Container,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Stack,
  Divider,
} from "@mui/material";

import {
  Assignment,
  HourglassTop,
  Autorenew,
  CheckCircle,
  Refresh,
  Add,
  Logout,
  ArrowForward,
  CalendarMonth,
  Payments,
  MenuBook,
  FilterList,
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";
import { getMyOrders } from "../../../../services/orderService";
import CreateOrder from "./CreateOrder";
import OrderDetailsDialog from "./OrderDetailsDialog";

const PRIMARY = "#581C87";
const SECONDARY = "#7E22CE";
const PURPLE = "#A855F7";
const PAGE_BG = "#FAF7FF";
const BORDER = "#E9D5FF";
const TEXT = "#4B3860";

const Dashboard = () => {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const [openOrderDialog, setOpenOrderDialog] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const [orderFilter, setOrderFilter] = useState("all");

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("user");
      }
    }

    const fetchOrders = async () => {
      try {
        const data = await getMyOrders();
        setOrders(data.orders || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load your orders. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [navigate]);

  // Order Statistics
  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order) => order.status === "pending"
  ).length;

  const completedOrders = orders.filter(
    (order) =>
      order.status === "completed" ||
      order.status === "delivered"
  ).length;

  const inProgressOrders = orders.filter(
    (order) => order.status === "in_progress"
  ).length;

  // Status Colors
  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
      case "delivered":
        return "success";
      case "in_progress":
        return "info";
      case "pending":
        return "warning";
      case "cancel":
        return "error";
      default:
        return "default";
    }
  };

  const formatStatus = (status = "") =>
    status.replaceAll("_", " ").replace(/\b\w/g, (char) =>
      char.toUpperCase()
    );

  // Overdue Check
  const isOverdue = (deadline, status) => {
    if (
      !deadline ||
      ["completed", "delivered", "cancel"].includes(status)
    ) {
      return false;
    }

    const deadlineDate = new Date(deadline);

    if (Number.isNaN(deadlineDate.getTime())) {
      return false;
    }

    const today = new Date();

    const deadlineDay = new Date(
      deadlineDate.getFullYear(),
      deadlineDate.getMonth(),
      deadlineDate.getDate()
    );

    const todayDay = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate()
    );

    return deadlineDay < todayDay;
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Refresh Orders
  const handleRefreshOrders = async () => {
    try {
      setRefreshing(true);

      const data = await getMyOrders();

      setOrders(data.orders || []);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to refresh orders. Please try again."
      );
    } finally {
      setRefreshing(false);
    }
  };

  // Filter Orders
  const filteredOrders = orders.filter((order) => {
    if (orderFilter === "all") return true;

    if (orderFilter === "completed") {
      return (
        order.status === "completed" ||
        order.status === "delivered"
      );
    }

    return order.status === orderFilter;
  });

  // Dashboard Statistics
  const statistics = [
    {
      title: "Total Orders",
      count: totalOrders,
      filter: "all",
      icon: Assignment,
      color: "#7E22CE",
      background: "linear-gradient(135deg, #F3E8FF, #E9D5FF)",
      description: "All your orders",
    },
    {
      title: "Pending Orders",
      count: pendingOrders,
      filter: "pending",
      icon: HourglassTop,
      color: "#B45309",
      background: "linear-gradient(135deg, #FFF7ED, #FED7AA)",
      description: "Waiting for progress",
    },
    {
      title: "In Progress",
      count: inProgressOrders,
      filter: "in_progress",
      icon: Autorenew,
      color: "#1D4ED8",
      background: "linear-gradient(135deg, #EFF6FF, #BFDBFE)",
      description: "Currently working",
    },
    {
      title: "Completed",
      count: completedOrders,
      filter: "completed",
      icon: CheckCircle,
      color: "#15803D",
      background: "linear-gradient(135deg, #F0FDF4, #BBF7D0)",
      description: "Successfully finished",
    },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: PAGE_BG,
        py: { xs: 3, md: 5 },
      }}
    >
      <Container maxWidth="lg">
        {/* Dashboard Header */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 4 },
            mb: 4,
            borderRadius: 4,
            background:
              "linear-gradient(120deg, #581C87 0%, #7E22CE 55%, #A855F7 100%)",
            color: "#FFFFFF",
            position: "relative",
            overflow: "hidden",
            boxShadow: "0 12px 35px rgba(88,28,135,0.16)",

            "&::after": {
              content: '""',
              position: "absolute",
              width: 220,
              height: 220,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.08)",
              top: -100,
              right: -50,
            },
          }}
        >
          <Box
            sx={{
              position: "relative",
              zIndex: 1,
              display: "flex",
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", md: "center" },
              flexDirection: { xs: "column", md: "row" },
              gap: 3,
            }}
          >
            <Box>
              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  color: "#E9D5FF",
                  mb: 1,
                }}
              >
                Student Workspace
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: 26, md: 32 },
                  mb: 1,
                  color: "#FFF",
                }}
              >
                Welcome back{user?.name ? `, ${user.name}` : ""}!
              </Typography>

              <Typography
                sx={{
                  color: "#F3E8FF",
                  fontSize: 14,
                }}
              >
                Manage your assignments and track your progress.
              </Typography>
            </Box>

            <Stack
              sx={{
                flexDirection: { xs: "column", sm: "row" },
                gap: 1.5,
                width: { xs: "100%", md: "auto" },
              }}
            >
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => setOpenOrderDialog(true)}
                sx={{
                  bgcolor: "#FFFFFF",
                  color: PRIMARY,
                  px: 2.5,
                  py: 1.2,
                  fontWeight: 700,
                  textTransform: "none",
                  borderRadius: 2.5,
                  boxShadow: "none",
                  "&:hover": {
                    bgcolor: "#F3E8FF",
                    transform: "translateY(-2px)",
                    boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
                  },
                  transition: "all 0.25s ease",
                }}
              >
                Create New Order
              </Button>

              <Button
                variant="outlined"
                startIcon={<Logout />}
                onClick={handleLogout}
                sx={{
                  color: "#FFFFFF",
                  borderColor: "rgba(255,255,255,0.5)",
                  px: 2,
                  py: 1.2,
                  fontWeight: 600,
                  textTransform: "none",
                  borderRadius: 2.5,
                  "&:hover": {
                    borderColor: "#FFFFFF",
                    bgcolor: "rgba(255,255,255,0.1)",
                  },
                }}
              >
                Logout
              </Button>
            </Stack>
          </Box>
        </Paper>

        {/* Error Message */}
        {error && (
          <Alert
            severity="error"
            sx={{ mb: 3, borderRadius: 2 }}
            onClose={() => setError("")}
          >
            {error}
          </Alert>
        )}

        {loading ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: 300,
            }}
          >
            <CircularProgress sx={{ color: PURPLE }} />
          </Box>
        ) : (
          <>
            {/* Statistics Section */}
            <Box sx={{ mb: 4 }}>
              <Box sx={{ mb: 2.5 }}>
                <Typography
                  variant="h5"
                  sx={{
                    color: PRIMARY,
                    fontWeight: 800,
                    mb: 0.5,
                  }}
                >
                  Overview
                </Typography>

                <Typography
                  sx={{ color: "#887795", fontSize: 14 }}
                >
                  Your assignment activity at a glance.
                </Typography>
              </Box>

              <Paper
                elevation={0}
                sx={{
                  borderRadius: 4,
                  border: `1px solid ${BORDER}`,
                  background: "#FFFFFF",
                  py: 2,
                  px: 5,
                  overflow: "hidden",
                  boxShadow: `
                    0 4px 12px rgba(88, 28, 135, 0.06),
                    0 12px 30px rgba(88, 28, 135, 0.12)
                  `,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    boxShadow:
                      "0 18px 40px rgba(88, 28, 135, 0.16)",
                  },
                }}
              >
                <Grid container spacing={2.5}>
                  {statistics.map((item) => {
                    const Icon = item.icon;
                    const active = orderFilter === item.filter;

                    return (
                      <Grid
                        key={item.title}
                        size={{ xs: 12, sm: 6, md: 3 }}
                      >
                        <Card
                          onClick={() => setOrderFilter(item.filter)}
                          sx={{
                            height: "100%",
                            borderRadius: 5,
                            background: item.background,
                            border: active
                              ? `2px solid ${item.color}`
                              : "1px solid rgba(168, 85, 247, 0.15)",
                            boxShadow: `
                              0 4px 10px rgba(88, 28, 135, 0.05),
                              0 10px 25px rgba(88, 28, 135, 0.10)
                            `,
                            cursor: "pointer",
                            transition: "all 0.3s ease",
                            "&:hover": {
                              transform: "translateY(-6px)",
                              boxShadow:
                                "0 16px 35px rgba(88, 28, 135, 0.18)",
                            },
                          }}
                        >
                          <CardContent
                            sx={{
                              p: 2.5,
                              "&:last-child": { pb: 2.5 },
                            }}
                          >
                            <Stack
                              sx={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                alignItems: "center",
                              }}
                            >
                              <Typography
                                sx={{
                                  fontSize: 14,
                                  fontWeight: 700,
                                  color: item.color,
                                }}
                              >
                                {item.title}
                              </Typography>

                              <Box
                                sx={{
                                  width: 46,
                                  height: 46,
                                  borderRadius: 2.5,
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  bgcolor: "rgba(255,255,255,0.75)",
                                  color: item.color,
                                }}
                              >
                                <Icon sx={{ fontSize: 26 }} />
                              </Box>
                            </Stack>

                            <Typography
                              variant="h3"
                              sx={{
                                mt: 2,
                                fontWeight: 800,
                                color: item.color,
                                fontSize: 36,
                              }}
                            >
                              {item.count}
                            </Typography>

                            <Typography
                              sx={{
                                mt: 0.5,
                                color: item.color,
                                opacity: 0.8,
                                fontSize: 12,
                                fontWeight: 500,
                              }}
                            >
                              {item.description}
                            </Typography>

                            {active && (
                              <Chip
                                label="Selected"
                                size="small"
                                sx={{
                                  mt: 1.5,
                                  bgcolor: "rgba(255,255,255,0.7)",
                                  color: item.color,
                                  fontWeight: 700,
                                  fontSize: 11,
                                }}
                              />
                            )}
                          </CardContent>
                        </Card>
                      </Grid>
                    );
                  })}
                </Grid>
              </Paper>
            </Box>

            {/* Recent Orders Section */}
            <Paper
              elevation={0}
              sx={{
                borderRadius: 4,
                border: `1px solid ${BORDER}`,
                background: "#FFFFFF",
                overflow: "hidden",
                boxShadow: `
                  0 4px 12px rgba(88, 28, 135, 0.06),
                  0 12px 30px rgba(88, 28, 135, 0.12)
                `,
                transition: "all 0.3s ease",
                "&:hover": {
                  boxShadow:
                    "0 18px 40px rgba(88, 28, 135, 0.16)",
                },
              }}
            >
              {/* Table Header */}
              <Box
                sx={{
                  p: { xs: 2.5, md: 3 },
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: { xs: "flex-start", sm: "center" },
                  flexDirection: { xs: "column", sm: "row" },
                  gap: 2,
                }}
              >
                <Box>
                  <Typography
                    variant="h5"
                    sx={{
                      color: PRIMARY,
                      fontWeight: 800,
                      fontSize: 21,
                    }}
                  >
                    Recent Orders
                  </Typography>

                  <Typography
                    sx={{
                      mt: 0.5,
                      color: "#887795",
                      fontSize: 13,
                    }}
                  >
                    Track and manage your latest assignments.
                  </Typography>
                </Box>

                <Stack
                  sx={{
                    flexDirection: "row",
                    gap: 1,
                  }}
                >
                  <Button
                    onClick={handleRefreshOrders}
                    disabled={refreshing}
                    startIcon={
                      refreshing ? (
                        <CircularProgress size={15} />
                      ) : (
                        <Refresh />
                      )
                    }
                    sx={{
                      color: SECONDARY,
                      bgcolor: "#F3E8FF",
                      borderRadius: 2,
                      px: 2,
                      textTransform: "none",
                      fontWeight: 600,
                      "&:hover": {
                        bgcolor: "#E9D5FF",
                      },
                    }}
                  >
                    {refreshing ? "Refreshing..." : "Refresh"}
                  </Button>

                  <Button
                    endIcon={<ArrowForward />}
                    onClick={() => navigate("/my-orders")}
                    sx={{
                      color: "#FFFFFF",
                      bgcolor: PURPLE,
                      borderRadius: 2,
                      px: 2,
                      textTransform: "none",
                      fontWeight: 600,
                      "&:hover": {
                        bgcolor: SECONDARY,
                      },
                    }}
                  >
                    View All
                  </Button>
                </Stack>
              </Box>

              <Divider sx={{ borderColor: "#F1E8F8" }} />

              {/* Active Filter */}
              <Box
                sx={{
                  px: 3,
                  py: 1.5,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  bgcolor: "#FCFAFF",
                }}
              >
                <FilterList
                  sx={{ color: SECONDARY, fontSize: 18 }}
                />

                <Typography
                  sx={{
                    color: "#887795",
                    fontSize: 12,
                  }}
                >
                  Showing:
                </Typography>

                <Chip
                  label={
                    orderFilter === "all"
                      ? "All Orders"
                      : formatStatus(orderFilter)
                  }
                  size="small"
                  sx={{
                    bgcolor: "#F3E8FF",
                    color: PRIMARY,
                    fontWeight: 700,
                    fontSize: 11,
                  }}
                />

                <Typography
                  sx={{
                    ml: "auto",
                    color: "#887795",
                    fontSize: 12,
                  }}
                >
                  {filteredOrders.length} orders
                </Typography>
              </Box>

              {/* Orders Table */}
              <TableContainer
                sx={{
                  width: "100%",
                  overflowX: "auto",
                }}
              >
                <Table sx={{ minWidth: 700 }}>
                  <TableHead>
                    <TableRow
                      sx={{
                        bgcolor: "#F8F3FF",
                        "& th": {
                          color: PRIMARY,
                          fontWeight: 800,
                          fontSize: 12,
                          py: 2,
                          whiteSpace: "nowrap",
                          borderBottom: `1px solid ${BORDER}`,
                        },
                      }}
                    >
                      <TableCell>ORDER TITLE</TableCell>
                      <TableCell>SUBJECT</TableCell>
                      <TableCell>DEADLINE</TableCell>
                      <TableCell>BUDGET</TableCell>
                      <TableCell>STATUS</TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {filteredOrders.slice(0, 5).map((order) => (
                      <TableRow
                        key={order._id}
                        hover
                        onClick={() => {
                          setSelectedOrderId(order._id);
                          setDetailsOpen(true);
                        }}
                        sx={{
                          cursor: "pointer",
                          transition: "background 0.2s ease",
                          "&:hover": {
                            bgcolor: "#FAF5FF",
                          },
                          "& td": {
                            py: 2,
                            borderBottom: "1px solid #F3EAF9",
                          },
                        }}
                      >
                        <TableCell>
                          <Stack
                            sx={{
                              flexDirection: "row",
                              alignItems: "center",
                              gap: 1.5,
                            }}
                          >
                            <Box
                              sx={{
                                width: 34,
                                height: 34,
                                borderRadius: 2,
                                bgcolor: "#F3E8FF",
                                color: SECONDARY,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <MenuBook sx={{ fontSize: 18 }} />
                            </Box>

                            <Typography
                              sx={{
                                color: PRIMARY,
                                fontWeight: 700,
                                fontSize: 13,
                              }}
                            >
                              {order.title}
                            </Typography>
                          </Stack>
                        </TableCell>

                        <TableCell>
                          <Typography
                            sx={{ color: TEXT, fontSize: 13 }}
                          >
                            {order.subject || "Not specified"}
                          </Typography>
                        </TableCell>

                        <TableCell>
                          <Stack
                            sx={{
                              flexDirection: "row",
                              alignItems: "center",
                              flexWrap: "wrap",
                              gap: 1,
                            }}
                          >
                            <CalendarMonth
                              sx={{
                                color: "#A78BB9",
                                fontSize: 17,
                              }}
                            />

                            <Typography
                              sx={{ color: TEXT, fontSize: 13 }}
                            >
                              {order.deadline
                                ? new Date(
                                    order.deadline
                                  ).toLocaleDateString()
                                : "Not set"}
                            </Typography>

                            {isOverdue(
                              order.deadline,
                              order.status
                            ) && (
                              <Chip
                                label="Overdue"
                                color="error"
                                size="small"
                                sx={{
                                  fontSize: 10,
                                  height: 21,
                                }}
                              />
                            )}
                          </Stack>
                        </TableCell>

                        <TableCell>
                          <Stack
                            sx={{
                              flexDirection: "row",
                              alignItems: "center",
                              gap: 0.5,
                            }}
                          >
                            <Payments
                              sx={{
                                color: "#A78BB9",
                                fontSize: 17,
                              }}
                            />

                            <Typography
                              sx={{
                                color: PRIMARY,
                                fontWeight: 700,
                                fontSize: 13,
                              }}
                            >
                              {Number(
                                order.budget || 0
                              ).toLocaleString()}
                            </Typography>
                          </Stack>
                        </TableCell>

                        <TableCell>
                          <Chip
                            label={formatStatus(order.status)}
                            color={getStatusColor(order.status)}
                            size="small"
                            sx={{
                              fontWeight: 700,
                              fontSize: 11,
                              borderRadius: 1.5,
                            }}
                          />
                        </TableCell>
                      </TableRow>
                    ))}

                    {/* Empty State */}
                    {filteredOrders.length === 0 && (
                      <TableRow>
                        <TableCell
                          colSpan={5}
                          align="center"
                          sx={{ py: 7, borderBottom: 0 }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "center",
                            }}
                          >
                            <Box
                              sx={{
                                width: 65,
                                height: 65,
                                borderRadius: "50%",
                                bgcolor: "#F3E8FF",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                mb: 2,
                              }}
                            >
                              <Assignment
                                sx={{
                                  color: SECONDARY,
                                  fontSize: 32,
                                }}
                              />
                            </Box>

                            <Typography
                              sx={{
                                color: PRIMARY,
                                fontWeight: 700,
                                fontSize: 16,
                              }}
                            >
                              {orders.length === 0
                                ? "No orders yet"
                                : "No orders found"}
                            </Typography>

                            <Typography
                              sx={{
                                color: "#887795",
                                fontSize: 13,
                                mt: 0.5,
                              }}
                            >
                              {orders.length === 0
                                ? "Create your first assignment order to get started."
                                : "There are no orders available for this status."}
                            </Typography>

                            {orders.length === 0 ? (
                              <Button
                                variant="contained"
                                startIcon={<Add />}
                                onClick={() =>
                                  setOpenOrderDialog(true)
                                }
                                sx={{
                                  mt: 2.5,
                                  bgcolor: PURPLE,
                                  borderRadius: 2,
                                  textTransform: "none",
                                  fontWeight: 700,
                                  "&:hover": {
                                    bgcolor: SECONDARY,
                                  },
                                }}
                              >
                                Create Your First Order
                              </Button>
                            ) : (
                              <Button
                                onClick={() => setOrderFilter("all")}
                                sx={{
                                  mt: 1.5,
                                  color: SECONDARY,
                                  textTransform: "none",
                                  fontWeight: 700,
                                }}
                              >
                                Show All Orders
                              </Button>
                            )}
                          </Box>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </>
        )}

        {/* Create Order Dialog */}
        <CreateOrder
          open={openOrderDialog}
          onClose={() => setOpenOrderDialog(false)}
          onSuccess={async () => {
            setOpenOrderDialog(false);
            setRefreshing(true);

            try {
              const data = await getMyOrders();
              setOrders(data.orders || []);
              setError("");
            } catch (err) {
              setError(
                err.response?.data?.message ||
                  "Unable to refresh orders."
              );
            } finally {
              setRefreshing(false);
            }
          }}
        />

        {/* Order Details Dialog */}
        <OrderDetailsDialog
          open={detailsOpen}
          orderId={selectedOrderId}
          onClose={() => {
            setDetailsOpen(false);
            setSelectedOrderId(null);
          }}
        />
      </Container>
    </Box>
  );
};

export default Dashboard;
