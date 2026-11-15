
import api from "./api";

// Get active team members
const getTeam = async () => {
  const response = await api.get("/team/getTeam");
  return response.data;
};

export default getTeam;
