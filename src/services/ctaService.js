
import api from "./api";

// Get CTA content
const getCTA = async () => {
  const response = await api.get("/cta");
  return response.data;
};

// Get CTA section settings
export const getCTASection = async () => {
  const response = await api.get("/ctaSection/fetch");
  return response.data;
};

export default getCTA;
