import api from "./api";

const getFaqService =async()=>{
    const response=await api.get("/Faq/getFaq");
    return response.data
};

export default getFaqService;