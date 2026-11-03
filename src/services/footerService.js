import api from "./api";

const getFooter = async () => {
  const response = await api.get("/Footer/getFooter");
  return response.data;
};

export default getFooter;