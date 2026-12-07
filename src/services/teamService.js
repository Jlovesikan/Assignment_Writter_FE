
import api from "./api";

// Get active team members
export const getTeam = async () => {
  const response = await api.get("/team/getTeam");
  return response.data;
};






export const getTeamSection = async () => {
  const response = await api.get("/teamSection/fetch");
  return response.data;
};


