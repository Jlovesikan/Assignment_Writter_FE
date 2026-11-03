import api from "./api";

const getHeroService =async()=>{
    const response=await api.get("/heroSection/getHero");
    return response.data
};

export default getHeroService;