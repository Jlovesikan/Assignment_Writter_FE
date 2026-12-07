
import api from "./api";

// Get Contact Section
export const getContactSection = async () => {
  try {
    const response = await api.get("/contactSection/fetch");
    return response.data;
  } catch (error) {
    console.error(
      "Get Contact Section Error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// Create Contact Message
export const createContact = async (contactData) => {
  try {
    const response = await api.post("/contact/new", contactData);
    return response.data;
  } catch (error) {
    console.error(
      "Contact Submission Error:",
      error.response?.data || error.message
    );
    throw error;
  }
};
