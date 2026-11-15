import api from "./api";

// Get About Section
export const getAbout = async () => {
  const response = await api.get("/about/getAbout");
  return response.data;
};