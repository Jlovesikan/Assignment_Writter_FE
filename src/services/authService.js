import api from "./api";

const getRegister =async(formData)=>{
    const response=await api.post("/user/register", formData);
    return response.data
};

export const getLogin = async (formData) => {
  const response = await api.post("/user/login", formData);
  return response.data;
};

export default getRegister;