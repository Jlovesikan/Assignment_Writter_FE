
import api from "./api";

// Get approved testimonials
const getTestimonials = async () => {
  try {
    const response = await api.get("/testimonialsApproved");
    return response.data;
  } catch (error) {
    console.error(
      "Get Testimonials Error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// Submit new student feedback
export const createTestimonial = async (testimonialData) => {
  try {
    const response = await api.post("/testimonials", testimonialData);
    return response.data;
  } catch (error) {
    console.error(
      "Create Testimonial Error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

export default getTestimonials;
