import api from "./api";

export const getServices = async () => {
  const response = await api.get("/service/fetchAll");
  return response.data;
};