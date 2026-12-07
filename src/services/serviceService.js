
import api from "./api";

// GET ALL SERVICE CARDS
export const getServices = async () => {
  const response = await api.get("/service/fetchAll");
  return response.data;
};

// GET SERVICE SECTION SETTINGS
export const getServiceSection = async () => {
  const response = await api.get("/serviceSection/fetch");
  return response.data;
};
