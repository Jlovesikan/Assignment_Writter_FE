
import api from "./api";

// Get Published Terms & Conditions
export const getTermsCondition = async () => {
  try {
    const response = await api.get("/terms-conditions");
    return response.data;
  } catch (error) {
    console.error(
      "Terms & Conditions Fetch Error:",
      error.response?.data || error.message
    );

    throw error;
  }
};
