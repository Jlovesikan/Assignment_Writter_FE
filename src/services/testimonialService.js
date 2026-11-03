import api from "./api";

const getTestimonials = async () => {
  const response = await api.get("/testimonialsApproved");
  return response.data;
};

export default getTestimonials;