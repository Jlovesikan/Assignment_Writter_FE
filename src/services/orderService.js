
import api from "./api";

export const getMyOrders = async () => {
  const response = await api.get("/my-orders");
  return response.data;
};

export const createOrder = async (formData) => {
  const response = await api.post("/order/new", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const getOrderById = async (id) => {
  const response = await api.get(`/order/single/${id}`);
  return response.data;
};

export const getallOrders=async()=>{
  const response=await api.get("/order/all_orders");
  return response.data;
};