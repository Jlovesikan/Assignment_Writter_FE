
import api from "./api";

// Get logged-in user's orders
export const getMyOrders = async () => {
  const response = await api.get("/my-orders");
  return response.data;
};

// Create new order
export const createOrder = async (formData) => {
  const response = await api.post("/order/new", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

// Get single order
export const getOrderById = async (id) => {
  const response = await api.get(`/order/single/${id}`);
  return response.data;
};

// Get all orders (Admin)
export const getallOrders = async () => {
  const response = await api.get("/order/all_orders");
  return response.data;
};

// Update order (Pending orders only)
export const updateOrder = async (id, orderData) => {
  const response = await api.put(
    `/order/update/${id}`,
    orderData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

// Cancel order (Pending orders only)
export const cancelOrder = async (id) => {
  const response = await api.patch(`/order/cancel/${id}`);
  return response.data;
};
