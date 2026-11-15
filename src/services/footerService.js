
import api from "./api";

export const getFooter = async () => {
  const response = await api.get("/Footer/getFooter");
  return response.data;
};
