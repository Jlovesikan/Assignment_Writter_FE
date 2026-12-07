
import api from "./api";



export const getAboutSection = async () => {
  const response = await api.get("/aboutSection/fetch");
  return response.data;
};

// Get About  Settings
export const getAbout = async () => {
  const response = await api.get("/about/getAbout");
  return response.data;
};

