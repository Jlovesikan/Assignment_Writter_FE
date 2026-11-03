import api from "./api";

const getCTA =async()=>{
    const response=await api.get("/cta");
    return response.data
};

export default getCTA;