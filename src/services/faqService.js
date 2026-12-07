
import api from "./api";

// Get all FAQs
const getFaqService = async () => {
  const response = await api.get("/Faq/getFaq");
  return response.data;
};

// Get FAQ section settings
export const getFaqSection = async () => {
  const response = await api.get("/faqSection/fetch");
  return response.data;
};

export default getFaqService;
