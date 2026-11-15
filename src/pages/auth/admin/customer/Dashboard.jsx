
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
} from "@mui/material";


import {
  Assignment,
  HourglassTop,
  Autorenew,
  CheckCircle,
  Refresh
} from "@mui/icons-material";


import { useNavigate } from "react-router-dom";
import { getMyOrders } from "../../../../services/orderService";
import CreateOrder from "./CreateOrder";
import OrderDetailsDialog from "./OrderDetailsDialog";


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

  const formatStatus = (status) =>
    status.replaceAll("_", " ").replace(/\b\w/g, (char) =>
      char.toUpperCase()
    );

  const isOverdue=(deadline,status)=>{
    if(!deadline){
      return false ;
    }

    if (
      status === "completed"||
      status === "delivered"||
      status === "cancel"
    ){
      return false ;
    }

    const deadlineDate=new Date(deadline);

    if(Number.isNaN(deadlineDate.getTime())){
      return false ;
    }
    
    const today=new Date();

    const deadlineDay=new Date(
      deadlineDate.getFullYear(),
      deadlineDate.getMonth(),
      deadlineDate.getDay()
    );

    const todayDay=new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDay()
    );

     return deadlineDay < todayDay;
  }  

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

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

  const filteredOrders=orders.filter((order)=>{
     if (orderFilter === "all") {
        return true;
      }

      if (orderFilter === "completed") {
        return (
          order.status === "completed" ||
          order.status === "delivered"
        );
      }

      return order.status === orderFilter;
  })
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#FAF7FF", py: 4 }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
            mb: 4,
          }}
        >
          <Box>
            <Typography
              variant="h4"
              sx={{ fontWeight: 700, color: "#581C87" }}
            >
              Dashboard
            </Typography>

            <Typography color="text.secondary" sx={{ mt: 1 }}>
              Welcome back{user?.name ? `, ${user.name}` : ""}!
            </Typography>
          </Box>

          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
            <Button
              variant="contained"
              onClick={() => setOpenOrderDialog(true)}
              sx={{
                bgcolor: "#A855F7",
                textTransform: "none",
                "&:hover": { bgcolor: "#9333EA" },
              }}
            >
              Create New Order
            </Button>

            <Button
              variant="outlined"
              onClick={handleLogout}
              sx={{
                color: "#7E22CE",
                borderColor: "#A855F7",
                textTransform: "none",
              }}
            >
              Logout
            </Button>
          </Box>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
            <CircularProgress sx={{ color: "#A855F7" }} />
          </Box>
        ) : (
          <>
            <Grid container spacing={3} sx={{ mb: 4 }}>
              {[
               
                {
                  title: "Total Orders",
                  count: totalOrders,
                  filter: "all",
                  textColor: "#7E22CE",
                  bgColor:
                    "linear-gradient(135deg, #F3E8FF 0%, #D8B4FE 100%)",
                  icon: Assignment,
                },
                {
                  title: "Pending",
                  count: pendingOrders,
                  filter: "pending",
                  textColor: "#B45309",
                  bgColor:
                    "linear-gradient(135deg, #FFF7ED 0%, #FED7AA 100%)",
                  icon: HourglassTop,
                },
                {
                  title: "In Progress",
                  count: inProgressOrders,
                  filter: "in_progress",
                  textColor: "#1D4ED8",
                  bgColor:
                    "linear-gradient(135deg, #EFF6FF 0%, #BFDBFE 100%)",
                  icon: Autorenew,
                },
                {
                  title: "Completed",
                  count: completedOrders,
                  filter: "completed",
                  textColor: "#15803D",
                  bgColor:
                    "linear-gradient(135deg, #F0FDF4 0%, #BBF7D0 100%)",
                  icon: CheckCircle,
                },

              ].map((item) => (
                <Grid
                  size={{
                    xs:12,
                    sm:6,
                    md:3,
                  }}
                  key={item.title}
                >
                  <Card
                    elevation={2}
                    onClick={()=>setOrderFilter(item.filter)}
                     sx={{
                      height: "100%",
                      borderRadius: 3,
                      background: item.bgColor,
                      border: orderFilter === item.filter
                        ? "2px solid #7E22CE"
                        : "1px solid transparent",
                      transition: "all 0.3s ease",
                      cursor: "pointer",

                      "&:hover": {
                        transform: "translateY(-5px)",
                        boxShadow: "0 10px 25px rgba(88, 28, 135, 0.12)",
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3,}}>
                      <Box
                      sx={{
                        display:"flex",
                        alignItems:"center",
                        justifyContent:"space-between"
                      }}
                      >

                         <Typography
                        variant="h6"
                        sx={{
                            color:item.textColor
                        }}
                      >
                        {item.title}
                      </Typography>

                      <Box
                        sx={{
                          width: 52,
                          height: 52,
                          borderRadius: 3,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          bgcolor: "rgba(255,255,255,0.65)",
                          color: item.textColor,
                        }}
                      >
                        <item.icon sx={{ fontSize: 30 }} />
                      </Box>

                      </Box>
                     

                      <Typography
                        variant="h4"
                        sx={{
                          mt: 1,
                          fontWeight: 700,
                          color: item.textColor,
                          textAlign:"center",
                        }}
                      >
                        {item.count}
                      </Typography>

                      
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            <Paper
              elevation={0}
              sx={{
                borderRadius: 3,
                border: "1px solid #E9D5FF",
                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  p: 3,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 2,
                }}
              >
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 700, color: "#581C87" }}
                >
                  Recent Orders
                </Typography>

               <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Button
                  onClick={handleRefreshOrders}
                  disabled={refreshing}
                  startIcon={
                    refreshing ? (
                      <CircularProgress size={16} />
                    ) : (
                      <Refresh />
                    )
                  }
                  sx={{
                    color: "#7E22CE",
                    textTransform: "none",
                  }}
                >
                  {refreshing ? "Refreshing..." : "Refresh"}
                </Button>

                <Button
                  onClick={() => navigate("/my-orders")}
                  sx={{
                    color: "#7E22CE",
                    textTransform: "none",
                  }}
                >
                  View All
                </Button>
              </Box>
              </Box>

              <TableContainer
               sx={{
                width: "100%",
                overflowX: "auto",
              }}
              >
                <Table
                   sx={{
                      minWidth: 650,
                    }}
                >
                  <TableHead sx={{ bgcolor: "#F3E8FF" }}>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 700 }}>
                        Order Title
                      </TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>
                        Subject
                      </TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>
                        Deadline
                      </TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>
                        Budget
                      </TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>
                        Status
                      </TableCell>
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
                            "&:hover": {
                              bgcolor: "#F3E8FF",
                            },
                          }}
                      >
                        <TableCell>{order.title}</TableCell>
                        <TableCell>{order.subject}</TableCell>
                        <TableCell>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1,
                              flexWrap: "wrap",
                            }}
                          >
                            <Typography variant="body2">
                              {order.deadline
                                ? new Date(order.deadline).toLocaleDateString()
                                : "Not set"}
                            </Typography>

                            {isOverdue(order.deadline, order.status) && (
                              <Chip
                                label="Overdue"
                                color="error"
                                size="small"
                              />
                            )}
                          </Box>
                        </TableCell>
                        <TableCell>
                          {Number(order.budget).toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={formatStatus(order.status)}
                            color={getStatusColor(order.status)}
                            size="small"
                          />
                        </TableCell>
                      </TableRow>
                    ))}

                    {filteredOrders.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={5} align="center" sx={{ py: 5 }}>
                              <Typography color="text.secondary">
                                {orders.length === 0
                                  ? "You haven't created any orders yet."
                                  : "No orders found for this status."}
                              </Typography>

                              {orders.length === 0 ? (
                                <Button
                                  sx={{ mt: 1, color: "#7E22CE" }}
                                  onClick={() => setOpenOrderDialog(true)}
                                >
                                  Create Your First Order
                                </Button>
                              ) : (
                                <Button
                                  sx={{ mt: 1, color: "#7E22CE" }}
                                  onClick={() => setOrderFilter("all")}
                                >
                                  Show All Orders
                                </Button>
                              )}
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </>
        )}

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
                  err.response?.data?.message || "Orders refresh panna mudiyala."
                );
              } finally {
                setRefreshing(false);
              }
            }}
          />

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
