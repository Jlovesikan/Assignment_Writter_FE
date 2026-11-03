import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
     Alert, 
     Box, 
     Button, 
     CircularProgress, 
     Container, 
     FormControl, 
     InputLabel, 
     MenuItem, 
     Paper, 
     Select, 
     Stack, 
     Typography,
    TableContainer, 
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    Chip} from "@mui/material";
import {
  ArrowBack,
  Refresh,
  ReceiptLong,
  Visibility,
} from "@mui/icons-material";

import { getMyOrders } from "../../../../services/orderService";
import OrderDetailsDialog from "./OrderDetailsDialog";


const PAGE_BG = "#FAF7FF";
const PRIMARY = "#581C87";
const BUTTON = "#A855F7";

const statusConfig = {
  pending: {
    label: "Pending",
    color: "warning",
  },
  in_progress: {
    label: "In Progress",
    color: "info",
  },
  completed: {
    label: "Completed",
    color: "success",
  },
  delivered: {
    label: "Delivered",
    color: "success",
  },
  cancel: {
    label: "Cancelled",
    color: "error",
  },
};

const formatDate = (date) => {
  if (!date) return "Not set";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Not set";
  }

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

  if (!Number.isFinite(amount)) {
    return String(budget);
  }

  return `LKR ${amount.toLocaleString("en-LK")}`;
};

const getStatus = (status) => {
  return (
    statusConfig[status] || {
      label: status || "Unknown",
      color: "default",
    }
  );
};


export default function Myorders(){


  const navigate=useNavigate();

  const[orders,setOrders]=useState([]);
  const[loading,setLoading]=useState(true);
  const[error,setError]=useState("");

  const[detailsOpen,setDetailsOpen]=useState(false);
  const[selectedOrderId,setSelectedOrderId]=useState(null);
  const [filterStatus,setFilterStatus]=useState("all");

 




useEffect(() => {
  let active = true;

  const loadOrders = async () => {
    try {
      const data = await getMyOrders();

      if (!active) return;

      const orderList = Array.isArray(data)
        ? data
        : Array.isArray(data?.orders)
          ? data.orders
          : [];

      setOrders(orderList);
      setError("");
    } catch (error) {
      if (!active) return;

      console.error("Failed to fetch orders:", error);

      setError(
        error.response?.data?.message ||
          "Unable to load your orders. Please try again."
      );
    } finally {
      if (active) {
        setLoading(false);
      }
    }
  };

  loadOrders();

  return () => {
    active = false;
  };
}, []);

const fetchAllOrders = async (isRefresh = false) => {
  if (isRefresh) {
    setLoading(true);
    setError("");
  }

  try {
    const data = await getMyOrders();

    const orderList = Array.isArray(data)
      ? data
      : Array.isArray(data?.orders)
        ? data.orders
        : [];

    setOrders(orderList);
    setError("");
  } catch (error) {
    console.error("Failed to fetch orders:", error);

    setError(
      error.response?.data?.message ||
        "Unable to load your orders. Please try again."
    );
  } finally {
    setLoading(false);
  }
};




  const filterOrders=useMemo(()=>{
    if(filterStatus==="all"){
        return orders;
    }

    return orders.filter(
        (order)=>order.status===filterStatus
    );
  },[orders,filterStatus]);
   
  const openOrderDetails=(orderId)=>{
    setSelectedOrderId(orderId);
    setDetailsOpen(true);
  };

  const closeOrderDetails=()=>{
    setDetailsOpen(false);
    setSelectedOrderId(null);
  }

  const getCount=(status)=>{
    if(status==="all"){
        return orders.length
    };

    return orders.filter(
        (order)=>order.status===status
    ).length
  };

  return(
    <Box
    sx={{
        bgcolor:PAGE_BG,
        minHeight:"100vh",
        py: { xs: 3, md: 5 },
    }}
    >
        <Container maxWidth="lg">
            <Stack
            spacing={2}
             sx={{
                direction:{ xs: "column", sm: "row" },
                justifyContent:"space-between",
                alignItems:{ xs: "stretch", sm: "center" },
                mb:4,
             }}
            >
                <Box>
                    <Typography
                    variant="h4"
                    sx={{
                        fontWeight: 800,
                        color: PRIMARY,
                        mb: 1,
                        textAlign:"center"
                    }}
                    >
                    My Orders
                    </Typography>

                    <Typography 
                    sx={{
                        color:"text.secondary"
                    }}
                    >
                    View and track all your assignment orders.
                    </Typography>
                </Box>

                <Stack direction="row" spacing={1}>
                    <Button
                        variant="outlined"
                        startIcon={<ArrowBack />}
                        onClick={() => navigate("/dashboard")}
                        sx={{
                        borderColor: BUTTON,
                        color: PRIMARY,
                        textTransform: "none",
                        }}
                    >
                        Dashboard
                    </Button>

                    <Button
                        variant="contained"
                        startIcon={<Refresh />}
                        onClick={fetchAllOrders}
                        disabled={loading}
                        sx={{
                        bgcolor: BUTTON,
                        textTransform: "none",
                        "&:hover": {
                            bgcolor: "#9333EA",
                        },
                        }}
                    >
                        Refresh
                    </Button>
                </Stack>

            </Stack>

             {/* Summary Cards */}
            <Box
            sx={{
                display:"grid",
                gridTemplateColumns:{
                    xs:"repeat(2,minmax(0,1fr))",
                    sm:"repeat(4,minmax(0,1fr))"
                },
                gap:2,
                mb:4,
            }}
            >
              {[
                {
                    label:"Total Orders",
                    value:getCount("all"),
                },
                
                {
                    label:"Pending",
                    value:getCount("pending"),
                },
                
                {
                    label:"In Progress",
                    value:getCount("in_progress"),
                },
                
                {
                    label:"Complete",
                    value:getCount("completed")+
                        getCount("delivered"),
                } 
              ].map((item)=>(
                 <Paper
                 key={item.label}
                 elevation={0}
                 sx={{
                    p:3,
                    borderRadius:3,
                    border:"1px solid #E9D5FF",
                    bgcolor:"#ffff" 
                 }}
                 >
                    <Typography
                     variant="body1"
                     sx={{
                        color:"text.secondary",
                        mb:1,
                        textAlign:"center"
                     }}
                    >
                        {item.label}
                    </Typography>

                    <Typography
                     variant="h4"
                     sx={{
                        color:PRIMARY,
                        fontWeight:800,
                        textAlign:"center",
                        mb:1,
                     }}
                    >
                        {item.value}
                    </Typography>

                 </Paper>
              ))};
            
            </Box> 

             {/* Orders Table */}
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
                    p: { xs: 2, md: 3 },
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 2,
                }}
                >
                     <Box>
                        <Typography
                            variant="h6"
                            sx={{
                            color: PRIMARY,
                            fontWeight: 700,
                            }}
                        >
                            All Orders
                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            {filterOrders.length} order(s) found
                        </Typography>
                    </Box>

                    <FormControl
                     size="small"
                     sx={{ 
                        minWidth: 170 ,
                    }}
                    >
                        <InputLabel id="order-status-filter">
                            Filter Status
                        </InputLabel>

                        <Select
                            labelId="order-status-filter"
                            value={filterStatus}
                            label="Filter Status"
                            onChange={(event) =>
                            setFilterStatus(event.target.value)
                            }
                        >
                            <MenuItem value="all">All Orders</MenuItem>
                            <MenuItem value="pending">Pending</MenuItem>
                            <MenuItem value="in_progress">
                            In Progress
                            </MenuItem>
                            <MenuItem value="completed">
                            Completed
                            </MenuItem>
                            <MenuItem value="delivered">
                            Delivered
                            </MenuItem>
                            <MenuItem value="cancel">
                            Cancelled
                            </MenuItem>

                        </Select>

                    </FormControl>

                </Box>

                {error && (
                    <Box
                    sx={{ 
                        px: 3, 
                        pb: 2,
                    }}
                    >
                        <Alert
                        severity="error"
                        action={
                            <Button
                            size="small"
                            onClick={fetchAllOrders}
                             sx={{
                                color:"inherit"
                             }}
                            >
                                Retry

                            </Button>
                        }
                        >
                            {error}

                        </Alert>
                    
                    </Box>
                )}

                {loading ?(
                    <Box
                    sx={{
                        py: 8,
                        display: "flex",
                        justifyContent: "center",
                    }}
                    >
                        <CircularProgress sx={{ color: BUTTON }} />
                    </Box>
                ):!error && filterOrders.length ===0?(
                    <Box
                    sx={{
                        py: 8,
                        px: 2,
                        textAlign: "center",
                    }}
                    >
                        <ReceiptLong
                            sx={{
                            fontSize: 56,
                            color: "#C084FC",
                            mb: 1,
                            }}
                        />

                            <Typography
                                variant="h6"
                                sx={{
                                color: PRIMARY,
                                fontWeight: 700,
                                }}
                            >
                                {orders.length === 0
                                ? "No Orders Yet"
                                : "No Orders Found"}
                            </Typography>

                            <Typography
                                color="text.secondary"
                                sx={{ mt: 1, mb: 3 }}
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
                                textTransform: "none",
                                "&:hover": {
                                bgcolor: "#9333EA",
                                },
                            }}
                            >
                            Create New Order
                            </Button>
                        )}
                </Box>
               ) : (
                <TableContainer>
                <Table>
                    <TableHead>
                    <TableRow
                        sx={{
                        bgcolor: "#F3E8FF",
                        "& th": {
                            color: PRIMARY,
                            fontWeight: 700,
                            whiteSpace: "nowrap",
                        },
                        }}
                    >
                        <TableCell>Order Title</TableCell>
                        <TableCell>Subject</TableCell>
                        <TableCell>Deadline</TableCell>
                        <TableCell>Budget</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell align="center">
                        Action
                        </TableCell>
                    </TableRow>
                    </TableHead>

                    <TableBody>
                    {filterOrders.map((order) => {
                        const status = getStatus(order.status);

                        return (
                        <TableRow
                            key={order._id}
                            hover
                            onClick={() =>
                            openOrderDetails(order._id)
                            }
                            sx={{
                            cursor: "pointer",
                            "&:hover": {
                                bgcolor: "#FAF5FF",
                            },
                            }}
                        >
                            <TableCell>
                            <Typography
                                sx={{
                                fontWeight: 600,
                                color: PRIMARY,
                                minWidth: 140,
                                }}
                            >
                                {order.title || "Untitled Order"}
                            </Typography>

                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                Created: {formatDate(order.createdAt)}
                            </Typography>
                            </TableCell>

                            <TableCell>
                            {order.subject || "N/A"}
                            </TableCell>

                            <TableCell sx={{ whiteSpace: "nowrap" }}>
                            {formatDate(order.deadline)}
                            </TableCell>

                            <TableCell sx={{ whiteSpace: "nowrap" }}>
                            {formatBudget(order.budget)}
                            </TableCell>

                            <TableCell>
                            <Chip
                                label={status.label}
                                color={status.color}
                                size="small"
                                sx={{ fontWeight: 600 }}
                            />
                            </TableCell>

                            <TableCell align="center">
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
                                textTransform: "none",
                                whiteSpace: "nowrap",
                                }}
                            >
                                View Details
                            </Button>
                            </TableCell>
                        </TableRow>
                        );
                    })}
                    </TableBody>
                </Table>
                </TableContainer>
          )}
              

             </Paper>

             <OrderDetailsDialog
                open={detailsOpen}
                orderId={selectedOrderId}
                onClose={closeOrderDetails}
            />
        </Container>

    </Box>
  );
} 