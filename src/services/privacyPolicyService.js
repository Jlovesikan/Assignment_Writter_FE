
import api from "./api";

// Get Published Privacy Policy
export const getPrivacyPolicy = async () => {
  try {
    const response = await api.get("/privacy-policy");
    return response.data;
  } catch (error) {
    console.error(
      "Privacy Policy Fetch Error:",
      error.response?.data || error.message
    );

    throw error;
  }
};
